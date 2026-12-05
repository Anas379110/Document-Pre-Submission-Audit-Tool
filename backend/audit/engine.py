"""Audit engine: runs the template rules over a submission's documents.

Stamp/signature detection is an image-analysis heuristic (Pillow only):
stamps are usually colored ink, so we measure the share of saturated
colored pixels; signatures are dark thin strokes, so we measure dark
stroke density in the bottom region of the page. OCR keyword checks use
Tesseract when the binary is available.
"""

import shutil
import subprocess
import tempfile
from datetime import date
from pathlib import Path

from django.utils import timezone

from .models import AuditRun, Finding, Submission, SubmissionDocument, TemplateItem

MAX_SIDE = 800


def _load_image(path):
    from PIL import Image

    img = Image.open(path)
    if img.mode not in ("RGB", "L"):
        img = img.convert("RGB")
    img.thumbnail((MAX_SIDE, MAX_SIDE))
    return img


def detect_stamp_ratio(path):
    """Share of saturated colored pixels (colored-ink heuristic)."""
    img = _load_image(path).convert("HSV")
    pixels = list(img.getdata())
    if not pixels:
        return 0.0
    colored = sum(1 for _h, s, v in pixels if s > 90 and 40 < v < 240)
    return colored / len(pixels)


def detect_signature_ratio(path):
    """Dark stroke density in the bottom 45% of the page."""
    img = _load_image(path).convert("L")
    w, h = img.size
    region = img.crop((0, int(h * 0.55), w, h))
    pixels = list(region.getdata())
    if not pixels:
        return 0.0
    dark = sum(1 for p in pixels if p < 90)
    return dark / len(pixels)


STAMP_THRESHOLD = 0.02
SIGNATURE_THRESHOLD = 0.001


def ocr_text(path):
    """Extract text with Tesseract when available; empty string otherwise."""
    if not shutil.which("tesseract"):
        return None
    try:
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
            tmp_path = tmp.name
        _load_image(path).save(tmp_path)
        out = subprocess.run(
            ["tesseract", tmp_path, "stdout", "-l", "eng+ara"],
            capture_output=True, text=True, timeout=60,
        )
        Path(tmp_path).unlink(missing_ok=True)
        return out.stdout or ""
    except Exception:
        return ""


def _is_image(name):
    return Path(name).suffix.lower() in {".png", ".jpg", ".jpeg", ".bmp", ".webp", ".tif", ".tiff"}


def _doc_for(submission, item):
    return submission.documents.filter(item=item).first()


def run_audit(submission: Submission, user=None) -> AuditRun:
    run = AuditRun.objects.create(submission=submission, run_by=user, result=AuditRun.Result.PASS)
    findings = []
    today = date.today()

    for item in submission.template.items.all():
        doc = _doc_for(submission, item)

        # Required presence
        if item.required and doc is None:
            findings.append(Finding(
                run=run, item=item, rule="required", status=Finding.Status.FAIL,
                message=f"Missing required document: {item.label}",
                message_ar=f"مستند مطلوب غير مرفق: {item.label_ar or item.label}",
            ))
            continue
        findings.append(Finding(
            run=run, item=item, rule="required", status=Finding.Status.PASS,
            message=f"Document present: {item.label}",
            message_ar=f"المستند مرفق: {item.label_ar or item.label}",
        ))
        if doc is None:
            continue

        # Extension rule
        if item.accepted_extensions:
            allowed = {e.strip().lower() for e in item.accepted_extensions.split(",") if e.strip()}
            ext = Path(doc.original_name or doc.file.name).suffix.lower()
            ok = ext in allowed
            findings.append(Finding(
                run=run, item=item, rule="extension",
                status=Finding.Status.PASS if ok else Finding.Status.FAIL,
                message=(f"File type {ext} accepted" if ok
                         else f"File type {ext} not accepted (allowed: {', '.join(sorted(allowed))})"),
                message_ar=(f"نوع الملف {ext} مقبول" if ok
                            else f"نوع الملف {ext} غير مقبول (المسموح: {', '.join(sorted(allowed))})"),
            ))

        # Date rules use the document's recorded date
        if item.date_rule != TemplateItem.DateRule.NONE:
            if doc.doc_date is None:
                findings.append(Finding(
                    run=run, item=item, rule="date", status=Finding.Status.FAIL,
                    message=f"No document date recorded for: {item.label}",
                    message_ar=f"لم يُسجَّل تاريخ المستند: {item.label_ar or item.label}",
                ))
            else:
                ok, msg, msg_ar = True, "", ""
                if item.date_rule == TemplateItem.DateRule.NOT_FUTURE and doc.doc_date > today:
                    ok, msg, msg_ar = False, f"Document date {doc.doc_date} is in the future", f"تاريخ المستند {doc.doc_date} في المستقبل"
                elif item.date_rule == TemplateItem.DateRule.NOT_EXPIRED and doc.doc_date < today:
                    ok, msg, msg_ar = False, f"Document expired on {doc.doc_date}", f"انتهت صلاحية المستند بتاريخ {doc.doc_date}"
                elif item.date_rule == TemplateItem.DateRule.WITHIN_DAYS:
                    limit = item.date_max_age_days or 30
                    if (today - doc.doc_date).days > limit or doc.doc_date > today:
                        ok, msg, msg_ar = False, f"Document date {doc.doc_date} outside the last {limit} days", f"تاريخ المستند {doc.doc_date} خارج آخر {limit} يومًا"
                findings.append(Finding(
                    run=run, item=item, rule="date",
                    status=Finding.Status.PASS if ok else Finding.Status.FAIL,
                    message=msg or f"Document date {doc.doc_date} valid",
                    message_ar=msg_ar or f"تاريخ المستند {doc.doc_date} صالح",
                ))

        # Image analysis for stamp/signature items
        path = doc.file.path if doc.file else None
        if path and _is_image(doc.original_name or doc.file.name):
            if item.item_type == TemplateItem.ItemType.STAMP:
                ratio = detect_stamp_ratio(path)
                ok = ratio >= STAMP_THRESHOLD
                findings.append(Finding(
                    run=run, item=item, rule="stamp",
                    status=Finding.Status.PASS if ok else Finding.Status.FAIL,
                    message=(f"Stamp detected (colored-ink ratio {ratio:.3f})" if ok
                             else f"No stamp detected (colored-ink ratio {ratio:.3f}, image heuristic)"),
                    message_ar=(f"تم كشف الختم (نسبة الحبر الملوّن {ratio:.3f})" if ok
                                else f"لم يُكشف ختم (نسبة الحبر الملوّن {ratio:.3f}، تحليل صوري تقديري)"),
                    details={"colored_ratio": round(ratio, 4), "method": "image-heuristic"},
                ))
            if item.item_type == TemplateItem.ItemType.SIGNATURE:
                ratio = detect_signature_ratio(path)
                ok = ratio >= SIGNATURE_THRESHOLD
                findings.append(Finding(
                    run=run, item=item, rule="signature",
                    status=Finding.Status.PASS if ok else Finding.Status.FAIL,
                    message=(f"Signature strokes detected (density {ratio:.4f})" if ok
                             else f"No signature detected (density {ratio:.4f}, image heuristic)"),
                    message_ar=(f"تم كشف التوقيع (كثافة الخطوط {ratio:.4f})" if ok
                                else f"لم يُكشف توقيع (كثافة الخطوط {ratio:.4f}، تحليل صوري تقديري)"),
                    details={"stroke_density": round(ratio, 5), "method": "image-heuristic"},
                ))

            # Keyword check through OCR
            keywords = [k.strip() for k in item.keywords.split(",") if k.strip()]
            if keywords:
                if not doc.extracted_text:
                    text = ocr_text(path)
                    if text is None:
                        findings.append(Finding(
                            run=run, item=item, rule="keywords", status=Finding.Status.WARNING,
                            message="OCR engine unavailable; keyword check skipped",
                            message_ar="محرك OCR غير متوفر؛ تم تخطي فحص الكلمات المفتاحية",
                        ))
                        keywords = []
                    else:
                        doc.extracted_text = text
                        doc.save(update_fields=["extracted_text"])
                if keywords:
                    hay = (doc.extracted_text or "").lower()
                    missing = [k for k in keywords if k.lower() not in hay]
                    findings.append(Finding(
                        run=run, item=item, rule="keywords",
                        status=Finding.Status.PASS if not missing else Finding.Status.FAIL,
                        message=("All keywords found" if not missing
                                 else f"Keywords not found: {', '.join(missing)}"),
                        message_ar=("كل الكلمات المفتاحية موجودة" if not missing
                                    else f"كلمات غير موجودة: {', '.join(missing)}"),
                        details={"missing": missing},
                    ))

    Finding.objects.bulk_create(findings)
    total = findings.__len__()
    passed = sum(1 for f in findings if f.status == Finding.Status.PASS)
    failed = sum(1 for f in findings if f.status == Finding.Status.FAIL)
    warnings = sum(1 for f in findings if f.status == Finding.Status.WARNING)
    run.result = AuditRun.Result.FAIL if failed else AuditRun.Result.PASS
    run.checks_total = total
    run.checks_passed = passed
    run.checks_failed = failed
    run.warnings = warnings
    run.finished_at = timezone.now()
    run.save()

    submission.overall_result = Submission.Result.FAIL if failed else Submission.Result.PASS
    submission.status = Submission.Status.AUDITED
    submission.save(update_fields=["overall_result", "status", "updated_at"])
    return run
