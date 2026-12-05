"""Idempotent seed: one checklist template with rules and two sample
submissions - one complete (passes) and one missing documents (fails)."""
import io
from datetime import timedelta

from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.utils import timezone

from audit.engine import run_audit
from audit.models import ChecklistTemplate, Submission, SubmissionDocument, TemplateItem


def _image(kind):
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
    return buf.getvalue()


class Command(BaseCommand):
    help = "Seed checklist template and sample submissions (idempotent)."

    def handle(self, *args, **options):
        if ChecklistTemplate.objects.exists():
            self.stdout.write("Seed data already present; skipping.")
            return

        template = ChecklistTemplate.objects.create(
            name="Employment File", name_ar="ملف توظيف",
            description="Standard pre-hire document package.",
        )
        form = TemplateItem.objects.create(
            template=template, label="Application form", label_ar="نموذج الطلب",
            item_type=TemplateItem.ItemType.FORM, order=1,
        )
        stamped = TemplateItem.objects.create(
            template=template, label="Stamped ID copy", label_ar="صورة الهوية مختومة",
            item_type=TemplateItem.ItemType.STAMP, order=2,
        )
        signed = TemplateItem.objects.create(
            template=template, label="Signed declaration", label_ar="إقرار موقّع",
            item_type=TemplateItem.ItemType.SIGNATURE, order=3,
        )
        cert = TemplateItem.objects.create(
            template=template, label="Recent certificate", label_ar="شهادة حديثة",
            item_type=TemplateItem.ItemType.DATE,
            date_rule=TemplateItem.DateRule.WITHIN_DAYS, date_max_age_days=365, order=4,
        )

        today = timezone.localdate()

        complete = Submission.objects.create(template=template, applicant_name="Layla Haddad")
        for item, kind, name, doc_date in [
            (form, "blank", "form.png", None),
            (stamped, "stamp", "id-copy.png", None),
            (signed, "signature", "declaration.png", None),
            (cert, "blank", "certificate.png", today - timedelta(days=60)),
        ]:
            SubmissionDocument.objects.create(
                submission=complete, item=item, file=ContentFile(_image(kind), name=name),
                original_name=name, doc_date=doc_date,
            )
        run_audit(complete)

        incomplete = Submission.objects.create(template=template, applicant_name="Omar Kallas")
        SubmissionDocument.objects.create(
            submission=incomplete, item=form, file=ContentFile(_image("blank"), name="form.png"), original_name="form.png",
        )
        run_audit(incomplete)

        draft = Submission.objects.create(template=template, applicant_name="Rana Saleh")

        self.stdout.write(self.style.SUCCESS(
            f"Seeded template '{template.name}' with 4 items and 3 submissions "
            f"(1 passing, 1 failing, 1 draft)."
        ))
