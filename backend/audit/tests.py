import io
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from django.utils import timezone
from rest_framework.test import APIClient

from .engine import detect_signature_ratio, detect_stamp_ratio, run_audit
from .models import AuditRun, ChecklistTemplate, Finding, Submission, SubmissionDocument, TemplateItem

MEDIA_ROOT = override_settings(MEDIA_ROOT="/tmp/doc-audit-test-media")


def make_image(kind="blank"):
    from PIL import Image, ImageDraw

    img = Image.new("RGB", (300, 300), "white")
    draw = ImageDraw.Draw(img)
    if kind == "stamp":
        draw.ellipse((100, 100, 200, 200), fill=(30, 60, 200))
    elif kind == "signature":
        for i in range(30):
            draw.line((20 + i * 8, 240, 40 + i * 8, 270), fill=(10, 10, 10), width=2)
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)
    return buf.read()


def upload(name, data):
    return SimpleUploadedFile(name, data, content_type="image/png")


@MEDIA_ROOT
class AuditEngineTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user("auditor", password="pw-12345")
        self.template = ChecklistTemplate.objects.create(name="Employment File", name_ar="ملف توظيف")
        self.form = TemplateItem.objects.create(template=self.template, label="Application form", order=1)
        self.stamped = TemplateItem.objects.create(
            template=self.template, label="Stamped ID copy", item_type=TemplateItem.ItemType.STAMP, order=2)
        self.signed = TemplateItem.objects.create(
            template=self.template, label="Signed declaration", item_type=TemplateItem.ItemType.SIGNATURE, order=3)
        self.dated = TemplateItem.objects.create(
            template=self.template, label="Recent certificate", item_type=TemplateItem.ItemType.DATE,
            date_rule=TemplateItem.DateRule.WITHIN_DAYS, date_max_age_days=365, order=4)
        self.submission = Submission.objects.create(template=self.template, applicant_name="Test Applicant")

    def attach(self, item, kind="blank", doc_date=None, name="doc.png"):
        return SubmissionDocument.objects.create(
            submission=self.submission, item=item,
            file=upload(name, make_image(kind)), original_name=name, doc_date=doc_date)

    def findings_for(self, run, rule, item):
        return run.findings.filter(rule=rule, item=item).first()

    def test_missing_required_document_fails(self):
        run = run_audit(self.submission, self.user)
        self.assertEqual(run.result, AuditRun.Result.FAIL)
        missing = run.findings.filter(rule="required", status=Finding.Status.FAIL)
        self.assertEqual(missing.count(), 4)
        self.submission.refresh_from_db()
        self.assertEqual(self.submission.overall_result, Submission.Result.FAIL)

    def test_full_pass(self):
        today = timezone.localdate()
        self.attach(self.form)
        self.attach(self.stamped, "stamp")
        self.attach(self.signed, "signature")
        self.attach(self.dated, "blank", doc_date=today - timedelta(days=30))
        run = run_audit(self.submission, self.user)
        self.assertEqual(run.result, AuditRun.Result.PASS, list(run.findings.values_list("rule", "status", "message")))
        self.assertEqual(run.checks_failed, 0)
        self.submission.refresh_from_db()
        self.assertEqual(self.submission.overall_result, Submission.Result.PASS)
        self.assertEqual(self.submission.status, Submission.Status.AUDITED)

    def test_expired_document_fails(self):
        self.attach(self.dated, "blank", doc_date=timezone.localdate() - timedelta(days=400))
        run = run_audit(self.submission, self.user)
        f = self.findings_for(run, "date", self.dated)
        self.assertEqual(f.status, Finding.Status.FAIL)

    def test_future_date_fails_not_future_rule(self):
        item = TemplateItem.objects.create(
            template=self.template, label="Dated letter", item_type=TemplateItem.ItemType.DATE,
            date_rule=TemplateItem.DateRule.NOT_FUTURE, order=5)
        self.attach(item, "blank", doc_date=timezone.localdate() + timedelta(days=3))
        run = run_audit(self.submission, self.user)
        f = self.findings_for(run, "date", item)
        self.assertEqual(f.status, Finding.Status.FAIL)

    def test_not_expired_rule(self):
        item = TemplateItem.objects.create(
            template=self.template, label="Passport", item_type=TemplateItem.ItemType.DATE,
            date_rule=TemplateItem.DateRule.NOT_EXPIRED, order=6)
        self.attach(item, "blank", doc_date=timezone.localdate() + timedelta(days=90))
        run = run_audit(self.submission, self.user)
        self.assertEqual(self.findings_for(run, "date", item).status, Finding.Status.PASS)

    def test_extension_rule(self):
        item = TemplateItem.objects.create(
            template=self.template, label="PDF only", accepted_extensions=".pdf", order=7)
        self.attach(item, "blank", name="scan.png")
        run = run_audit(self.submission, self.user)
        self.assertEqual(self.findings_for(run, "extension", item).status, Finding.Status.FAIL)

    def test_blank_image_has_no_stamp(self):
        import tempfile
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
            f.write(make_image("blank"))
            path = f.name
        self.assertLess(detect_stamp_ratio(path), 0.02)
        self.assertLess(detect_signature_ratio(path), 0.001)

    def test_stamp_and_signature_detected(self):
        import tempfile
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
            f.write(make_image("stamp"))
            stamp_path = f.name
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
            f.write(make_image("signature"))
            sig_path = f.name
        self.assertGreaterEqual(detect_stamp_ratio(stamp_path), 0.02)
        self.assertGreaterEqual(detect_signature_ratio(sig_path), 0.001)

    def test_reference_auto_assigned(self):
        self.assertTrue(self.submission.reference.startswith("SUB-"))


@MEDIA_ROOT
class ApiTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user("api", password="pw-12345", is_staff=True)
        self.client = APIClient()
        self.template = ChecklistTemplate.objects.create(name="Visa File")
        self.item = TemplateItem.objects.create(template=self.template, label="Passport copy")

    def token(self):
        resp = self.client.post("/api/v1/auth/token/", {"username": "api", "password": "pw-12345"})
        self.assertEqual(resp.status_code, 200)
        return resp.data["access"]

    def test_anonymous_401(self):
        self.assertEqual(self.client.get("/api/v1/templates/").status_code, 401)
        self.assertEqual(self.client.get("/api/v1/submissions/").status_code, 401)
        self.assertEqual(self.client.get("/api/v1/runs/").status_code, 401)

    def test_health_open(self):
        self.assertEqual(self.client.get("/api/v1/health/").status_code, 200)

    def test_submission_flow(self):
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token()}")
        resp = self.client.post("/api/v1/submissions/", {"template": self.template.id, "applicant_name": "Ahmad"})
        self.assertEqual(resp.status_code, 201, resp.data)
        sub_id = resp.data["id"]
        self.assertTrue(resp.data["reference"].startswith("SUB-"))

        resp = self.client.post(
            f"/api/v1/submissions/{sub_id}/upload/",
            {"item": self.item.id, "file": upload("passport.png", make_image("blank"))},
            format="multipart",
        )
        self.assertEqual(resp.status_code, 201, resp.data)

        resp = self.client.post(f"/api/v1/submissions/{sub_id}/run-audit/")
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertEqual(resp.data["result"], "pass")

        resp = self.client.post(f"/api/v1/submissions/{sub_id}/submit/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["status"], "submitted")

    def test_submit_blocked_before_passing_audit(self):
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token()}")
        resp = self.client.post("/api/v1/submissions/", {"template": self.template.id, "applicant_name": "No Docs"})
        sub_id = resp.data["id"]
        resp = self.client.post(f"/api/v1/submissions/{sub_id}/submit/")
        self.assertEqual(resp.status_code, 400)

    def test_dashboard_and_report(self):
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token()}")
        Submission.objects.create(template=self.template, applicant_name="X")
        resp = self.client.get("/api/v1/dashboard/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["submissions_total"], 1)
        resp = self.client.get("/api/v1/reports/summary/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["by_template"][0]["total"], 1)
        resp = self.client.get("/api/v1/reports/summary/?export=csv")
        self.assertEqual(resp.status_code, 200)
        self.assertIn("text/csv", resp["Content-Type"])

    def test_upload_wrong_item_rejected(self):
        other = ChecklistTemplate.objects.create(name="Other")
        other_item = TemplateItem.objects.create(template=other, label="X")
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token()}")
        resp = self.client.post("/api/v1/submissions/", {"template": self.template.id, "applicant_name": "Y"})
        sub_id = resp.data["id"]
        resp = self.client.post(
            f"/api/v1/submissions/{sub_id}/upload/",
            {"item": other_item.id, "file": upload("x.png", make_image("blank"))},
            format="multipart",
        )
        self.assertEqual(resp.status_code, 400)
