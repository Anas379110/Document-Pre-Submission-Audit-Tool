from django.contrib import admin

from .models import AuditRun, ChecklistTemplate, Finding, Submission, SubmissionDocument, TemplateItem


class TemplateItemInline(admin.TabularInline):
    model = TemplateItem
    extra = 0


@admin.register(ChecklistTemplate)
class ChecklistTemplateAdmin(admin.ModelAdmin):
    inlines = [TemplateItemInline]
    list_display = ["name", "is_active"]


admin.site.register([Submission, SubmissionDocument, AuditRun, Finding])
