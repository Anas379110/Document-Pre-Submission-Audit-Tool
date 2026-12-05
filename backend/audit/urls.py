from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    AuditRunViewSet, ChecklistTemplateViewSet, SubmissionViewSet, TemplateItemViewSet,
    dashboard, reports_summary,
)

router = DefaultRouter()
router.register("templates", ChecklistTemplateViewSet, basename="template")
router.register("template-items", TemplateItemViewSet, basename="template-item")
router.register("submissions", SubmissionViewSet, basename="submission")
router.register("runs", AuditRunViewSet, basename="run")

urlpatterns = [
    path("dashboard/", dashboard),
    path("reports/summary/", reports_summary),
] + router.urls
