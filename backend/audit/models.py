from django.conf import settings
from django.db import models


class ChecklistTemplate(models.Model):
    """A named document package definition, e.g. an employment file."""

    name = models.CharField(max_length=200)
    name_ar = models.CharField(max_length=200, blank=True)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class TemplateItem(models.Model):
    """One required piece of a template and the rules it must satisfy."""

    class ItemType(models.TextChoices):
        FORM = "form", "Form"
        ATTACHMENT = "attachment", "Attachment"
        STAMP = "stamp", "Stamped document"
        SIGNATURE = "signature", "Signed document"
        DATE = "date", "Dated document"

    class DateRule(models.TextChoices):
        NONE = "none", "No date rule"
        NOT_FUTURE = "not_future", "Document date must not be in the future"
        WITHIN_DAYS = "within_days", "Document date within the last N days"
        NOT_EXPIRED = "not_expired", "Expiry date must be today or later"

    template = models.ForeignKey(ChecklistTemplate, related_name="items", on_delete=models.CASCADE)
    label = models.CharField(max_length=200)
    label_ar = models.CharField(max_length=200, blank=True)
    item_type = models.CharField(max_length=20, choices=ItemType.choices, default=ItemType.ATTACHMENT)
    required = models.BooleanField(default=True)
    date_rule = models.CharField(max_length=20, choices=DateRule.choices, default=DateRule.NONE)
    date_max_age_days = models.PositiveIntegerField(null=True, blank=True)
    keywords = models.CharField(
        max_length=300, blank=True,
        help_text="Comma-separated words to look for in the document text (OCR).",
    )
    accepted_extensions = models.CharField(
        max_length=120, blank=True, help_text="Comma-separated, e.g. .pdf,.jpg,.png"
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.template} / {self.label}"


class Submission(models.Model):
    """One applicant's document package built from a template."""

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        AUDITED = "audited", "Audited"
        SUBMITTED = "submitted", "Submitted"

    class Result(models.TextChoices):
        PENDING = "pending", "Pending"
        PASS = "pass", "Pass"
        FAIL = "fail", "Fail"

    template = models.ForeignKey(ChecklistTemplate, related_name="submissions", on_delete=models.PROTECT)
    reference = models.CharField(max_length=20, unique=True)
    applicant_name = models.CharField(max_length=200)
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAFT)
    overall_result = models.CharField(max_length=10, choices=Result.choices, default=Result.PENDING)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at", "-id"]

    def save(self, *args, **kwargs):
        if not self.reference:
            last = Submission.objects.order_by("-id").first()
            n = (last.id + 1) if last else 1
            self.reference = f"SUB-{n:05d}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.reference} {self.applicant_name}"


class SubmissionDocument(models.Model):
    """A file attached to a submission for one template item."""

    submission = models.ForeignKey(Submission, related_name="documents", on_delete=models.CASCADE)
    item = models.ForeignKey(TemplateItem, related_name="documents", on_delete=models.CASCADE)
    file = models.FileField(upload_to="documents/%Y/%m/")
    original_name = models.CharField(max_length=255, blank=True)
    doc_date = models.DateField(
        null=True, blank=True,
        help_text="Document issue/expiry date used by the item's date rule.",
    )
    extracted_text = models.TextField(blank=True)
    analysis = models.JSONField(default=dict, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["item__order", "id"]
        unique_together = [("submission", "item")]

    def __str__(self):
        return f"{self.submission.reference} / {self.item.label}"


class AuditRun(models.Model):
    """One execution of the audit engine over a submission."""

    class Result(models.TextChoices):
        PASS = "pass", "Pass"
        FAIL = "fail", "Fail"

    submission = models.ForeignKey(Submission, related_name="runs", on_delete=models.CASCADE)
    run_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL
    )
    started_at = models.DateTimeField(auto_now_add=True)
    finished_at = models.DateTimeField(null=True, blank=True)
    result = models.CharField(max_length=10, choices=Result.choices)
    checks_total = models.PositiveIntegerField(default=0)
    checks_passed = models.PositiveIntegerField(default=0)
    checks_failed = models.PositiveIntegerField(default=0)
    warnings = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-started_at", "-id"]

    def __str__(self):
        return f"Run {self.id} {self.submission.reference} {self.result}"


class Finding(models.Model):
    """A single checklist line produced by an audit run."""

    class Status(models.TextChoices):
        PASS = "pass", "Pass"
        FAIL = "fail", "Fail"
        WARNING = "warning", "Warning"

    run = models.ForeignKey(AuditRun, related_name="findings", on_delete=models.CASCADE)
    item = models.ForeignKey(TemplateItem, null=True, blank=True, on_delete=models.SET_NULL)
    rule = models.CharField(max_length=40)
    status = models.CharField(max_length=10, choices=Status.choices)
    message = models.CharField(max_length=300)
    message_ar = models.CharField(max_length=300, blank=True)
    details = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ["item__order", "id"]

    def __str__(self):
        return f"{self.rule} {self.status}"
