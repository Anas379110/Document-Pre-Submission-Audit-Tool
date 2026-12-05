from rest_framework import serializers

from .models import (
    AuditRun, ChecklistTemplate, Finding, Submission, SubmissionDocument, TemplateItem,
)


class TemplateItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = TemplateItem
        fields = ["id", "template", "label", "label_ar", "item_type", "required",
                  "date_rule", "date_max_age_days", "keywords", "accepted_extensions", "order"]


class ChecklistTemplateSerializer(serializers.ModelSerializer):
    items = TemplateItemSerializer(many=True, read_only=True)
    items_count = serializers.IntegerField(source="items.count", read_only=True)

    class Meta:
        model = ChecklistTemplate
        fields = ["id", "name", "name_ar", "description", "is_active", "items", "items_count", "created_at"]


class SubmissionDocumentSerializer(serializers.ModelSerializer):
    item_label = serializers.CharField(source="item.label", read_only=True)
    item_label_ar = serializers.CharField(source="item.label_ar", read_only=True)

    class Meta:
        model = SubmissionDocument
        fields = ["id", "submission", "item", "item_label", "item_label_ar", "file",
                  "original_name", "doc_date", "uploaded_at"]
        read_only_fields = ["original_name", "uploaded_at"]


class SubmissionSerializer(serializers.ModelSerializer):
    template_name = serializers.CharField(source="template.name", read_only=True)
    template_name_ar = serializers.CharField(source="template.name_ar", read_only=True)
    documents = SubmissionDocumentSerializer(many=True, read_only=True)
    created_by_username = serializers.CharField(source="created_by.username", read_only=True, default=None)

    class Meta:
        model = Submission
        fields = ["id", "template", "template_name", "template_name_ar", "reference",
                  "applicant_name", "notes", "status", "overall_result", "documents",
                  "created_by", "created_by_username", "created_at", "updated_at"]
        read_only_fields = ["reference", "overall_result", "created_by", "created_at", "updated_at"]


class FindingSerializer(serializers.ModelSerializer):
    item_label = serializers.CharField(source="item.label", read_only=True, default=None)
    item_label_ar = serializers.CharField(source="item.label_ar", read_only=True, default=None)

    class Meta:
        model = Finding
        fields = ["id", "run", "item", "item_label", "item_label_ar", "rule", "status",
                  "message", "message_ar", "details"]


class AuditRunSerializer(serializers.ModelSerializer):
    findings = FindingSerializer(many=True, read_only=True)
    submission_reference = serializers.CharField(source="submission.reference", read_only=True)
    run_by_username = serializers.CharField(source="run_by.username", read_only=True, default=None)

    class Meta:
        model = AuditRun
        fields = ["id", "submission", "submission_reference", "run_by", "run_by_username",
                  "started_at", "finished_at", "result", "checks_total", "checks_passed",
                  "checks_failed", "warnings", "findings"]
