import csv

from django.db.models import Count, Q
from django.http import HttpResponse, JsonResponse
from django.utils import timezone
from rest_framework import filters, mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

from .engine import run_audit
from .models import AuditRun, ChecklistTemplate, Submission, SubmissionDocument, TemplateItem
from .serializers import (
    AuditRunSerializer, ChecklistTemplateSerializer, SubmissionDocumentSerializer,
    SubmissionSerializer, TemplateItemSerializer,
)


class ChecklistTemplateViewSet(viewsets.ModelViewSet):
    queryset = ChecklistTemplate.objects.prefetch_related("items")
    serializer_class = ChecklistTemplateSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "name_ar", "description"]


class TemplateItemViewSet(viewsets.ModelViewSet):
    queryset = TemplateItem.objects.select_related("template")
    serializer_class = TemplateItemSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["order", "id"]

    def get_queryset(self):
        qs = super().get_queryset()
        template_id = self.request.query_params.get("template")
        return qs.filter(template_id=template_id) if template_id else qs


class SubmissionViewSet(viewsets.ModelViewSet):
    queryset = Submission.objects.select_related("template", "created_by").prefetch_related("documents__item")
    serializer_class = SubmissionSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["reference", "applicant_name", "template__name"]
    ordering_fields = ["created_at", "reference"]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    @action(detail=True, methods=["post"], parser_classes=[MultiPartParser, FormParser])
    def upload(self, request, pk=None):
        submission = self.get_object()
        item_id = request.data.get("item")
        file = request.FILES.get("file")
        if not item_id or not file:
            return Response({"detail": "item and file are required"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            item = submission.template.items.get(pk=item_id)
        except TemplateItem.DoesNotExist:
            return Response({"detail": "item does not belong to this template"}, status=status.HTTP_400_BAD_REQUEST)
        doc, _created = SubmissionDocument.objects.update_or_create(
            submission=submission, item=item,
            defaults={
                "file": file,
                "original_name": file.name,
                "doc_date": request.data.get("doc_date") or None,
                "extracted_text": "",
                "analysis": {},
            },
        )
        return Response(SubmissionDocumentSerializer(doc).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"], url_path="run-audit")
    def run_audit(self, request, pk=None):
        submission = self.get_object()
        run = run_audit(submission, user=request.user)
        return Response(AuditRunSerializer(run).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    def submit(self, request, pk=None):
        submission = self.get_object()
        if submission.overall_result != Submission.Result.PASS:
            return Response(
                {"detail": "submission can only be sent after a passing audit"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        submission.status = Submission.Status.SUBMITTED
        submission.save(update_fields=["status", "updated_at"])
        return Response(SubmissionSerializer(submission).data)


class AuditRunViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    queryset = AuditRun.objects.select_related("submission", "run_by").prefetch_related("findings__item")
    serializer_class = AuditRunSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["started_at", "id"]

    def get_queryset(self):
        qs = super().get_queryset()
        submission_id = self.request.query_params.get("submission")
        return qs.filter(submission_id=submission_id) if submission_id else qs


def dashboard(_request):
    today = timezone.localdate()
    submissions = Submission.objects.all()
    runs = AuditRun.objects.all()
    return JsonResponse({
        "templates": ChecklistTemplate.objects.filter(is_active=True).count(),
        "submissions_total": submissions.count(),
        "submissions_this_month": submissions.filter(created_at__date__year=today.year, created_at__date__month=today.month).count(),
        "pending": submissions.filter(overall_result=Submission.Result.PENDING).count(),
        "passing": submissions.filter(overall_result=Submission.Result.PASS).count(),
        "failing": submissions.filter(overall_result=Submission.Result.FAIL).count(),
        "runs_total": runs.count(),
        "recent_failures": list(
            submissions.filter(overall_result=Submission.Result.FAIL)
            .values("reference", "applicant_name")[:10]
        ),
    })


def reports_summary(_request):
    by_template = list(
        Submission.objects.values("template__name", "template__name_ar")
        .annotate(total=Count("id"),
                  passed=Count("id", filter=Q(overall_result=Submission.Result.PASS)),
                  failed=Count("id", filter=Q(overall_result=Submission.Result.FAIL)),
                  pending=Count("id", filter=Q(overall_result=Submission.Result.PENDING)))
        .order_by("template__name")
    )
    top_failures = list(
        AuditRun.objects.filter(findings__status="fail")
        .values("findings__rule")
        .annotate(count=Count("findings__id"))
        .order_by("-count")[:10]
    )
    if _request.GET.get("export") == "csv":
        resp = HttpResponse(content_type="text/csv")
        resp["Content-Disposition"] = 'attachment; filename="audit-report.csv"'
        writer = csv.writer(resp)
        writer.writerow(["template", "total", "pass", "fail", "pending"])
        for row in by_template:
            writer.writerow([row["template__name"], row["total"], row["passed"], row["failed"], row["pending"]])
        return resp
    return JsonResponse({"by_template": by_template, "top_failing_rules": top_failures})
