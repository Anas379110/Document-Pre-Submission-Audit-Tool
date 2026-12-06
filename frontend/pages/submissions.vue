<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("submissions.title") }}</h2>
      <button v-if="!current" class="btn" @click="open = true">{{ $t("submissions.new_submission") }}</button>
    </div>

    <template v-if="!current">
      <div class="panel table-wrap">
        <table v-if="rows.length">
          <thead><tr>
            <th>{{ $t("submissions.reference") }}</th><th>{{ $t("submissions.applicant") }}</th>
            <th>{{ $t("submissions.template") }}</th><th>{{ $t("common.status") }}</th><th>{{ $t("submissions.result") }}</th>
          </tr></thead>
          <tbody>
            <tr v-for="s in rows" :key="s.id" class="clickable" @click="openDetail(s.id)">
              <td>{{ s.reference }}</td><td>{{ s.applicant_name }}</td><td>{{ s.template_name }}</td>
              <td><span class="badge">{{ $t("common." + s.status) }}</span></td>
              <td><span class="badge" :class="s.overall_result">{{ s.overall_result === "pending" ? $t("common.pending") : s.overall_result === "pass" ? $t("common.pass") : $t("common.fail") }}</span></td>
            </tr>
          </tbody>
        </table>
        <p v-else class="empty">{{ $t("common.empty") }}</p>
      </div>
    </template>

    <template v-else>
      <button class="btn secondary" @click="current = null">&larr; {{ $t("submissions.back") }}</button>
      <div class="panel">
        <h3>{{ current.reference }} — {{ current.applicant_name }}</h3>
        <p class="muted">{{ current.template_name }}</p>
        <div class="actions">
          <button class="btn" :disabled="running" @click="runAudit">{{ running ? $t("submissions.running") : $t("submissions.run_audit") }}</button>
          <button class="btn" :disabled="current.overall_result !== 'pass'" :title="current.overall_result !== 'pass' ? $t('submissions.blocked_submit') : ''" @click="markSubmitted">{{ $t("submissions.submit_final") }}</button>
        </div>
      </div>

      <div class="panel">
        <h3>{{ $t("submissions.documents") }}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>{{ $t("common.name") }}</th><th>{{ $t("templates.required") }}</th>
              <th>{{ $t("common.status") }}</th><th>{{ $t("submissions.doc_date") }}</th><th>{{ $t("common.action") }}</th>
            </tr></thead>
            <tbody>
              <tr v-for="doc in current.documents" :key="doc.item_id">
                <td>{{ locale === "ar" && doc.item_label_ar ? doc.item_label_ar : doc.item_label }}</td>
                <td>{{ doc.required ? $t("common.yes") : $t("common.no") }}</td>
                <td><span class="badge" :class="doc.has_file ? 'pass' : 'fail'">{{ doc.has_file ? $t("submissions.uploaded") : $t("submissions.missing") }}</span></td>
                <td>{{ doc.doc_date || "—" }}</td>
                <td>
                  <input type="file" :ref="el => fileInputs[doc.item_id] = el" style="display:none" @change="e => onFile(doc.item_id, e)" />
                  <button class="btn small" @click="(fileInputs[doc.item_id] as HTMLInputElement)?.click()">{{ doc.has_file ? $t("submissions.replace") : $t("submissions.upload") }}</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-if="err" class="error">{{ err }}</p>
      </div>

      <div class="panel">
        <h3>{{ $t("submissions.latest_run") }}</h3>
        <template v-if="current.latest_run">
          <p>
            <span class="badge" :class="current.latest_run.overall_result">{{ current.latest_run.overall_result === "pass" ? $t("common.pass") : $t("common.fail") }}</span>
            {{ $t("runs.checks") }}: {{ current.latest_run.checks_total }} ·
            {{ $t("runs.failed") }}: {{ current.latest_run.checks_failed }} ·
            {{ $t("runs.warnings") }}: {{ current.latest_run.warnings }}
          </p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>{{ $t("runs.rule") }}</th><th>{{ $t("common.status") }}</th><th>{{ $t("runs.message") }}</th></tr></thead>
              <tbody>
                <tr v-for="f in current.latest_run.findings" :key="f.id">
                  <td>{{ locale === "ar" && f.item_label_ar ? f.item_label_ar : f.item_label }} · {{ f.rule }}</td>
                  <td><span class="badge" :class="f.severity === 'pass' ? 'pass' : f.severity === 'warning' ? 'warning' : 'fail'">{{ f.severity === "pass" ? $t("common.pass") : f.severity === "warning" ? $t("common.warning") : $t("common.fail") }}</span></td>
                  <td>{{ locale === "ar" && f.message_ar ? f.message_ar : f.message }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
        <p v-else class="empty">{{ $t("submissions.no_run") }}</p>
      </div>
    </template>

    <div v-if="open" class="modal-backdrop" @click.self="open = false">
      <div class="modal">
        <h3>{{ $t("submissions.new_submission") }}</h3>
        <label>{{ $t("submissions.template") }}
          <select v-model="form.template_id">
            <option v-for="t in templates" :key="t.id" :value="t.id">{{ t.name }}</option>
          </select>
        </label>
        <label>{{ $t("submissions.applicant") }}<input v-model="form.applicant_name" /></label>
        <label>{{ $t("submissions.notes") }}<textarea v-model="form.notes" rows="2"></textarea></label>
        <div class="modal-actions">
          <button class="btn" :disabled="saving" @click="create">{{ saving ? $t("common.saving") : $t("common.save") }}</button>
          <button class="btn secondary" @click="open = false">{{ $t("common.cancel") }}</button>
        </div>
        <p v-if="err" class="error">{{ err }}</p>
      </div>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
const { request } = useApi();
const { locale } = useI18n();
const rows = ref<any[]>([]);
const templates = ref<any[]>([]);
const current = ref<any>(null);
const open = ref(false); const saving = ref(false); const running = ref(false); const err = ref("");
const form = ref<any>({ template_id: null, applicant_name: "", notes: "" });
const fileInputs = ref<Record<number, any>>({});

async function load() { rows.value = (await request("/submissions/?page_size=100")).results; }
async function create() {
  saving.value = true; err.value = "";
  try { await request("/submissions/", { method: "POST", body: JSON.stringify(form.value) }); open.value = false; form.value = { template_id: templates.value[0]?.id, applicant_name: "", notes: "" }; await load(); }
  catch (e: any) { err.value = e.message || "error"; } finally { saving.value = false; }
}
async function openDetail(id: number) {
  err.value = "";
  try { current.value = await request(`/submissions/${id}/`); } catch (e: any) { err.value = e.message || "error"; }
}
async function onFile(itemId: number, e: Event) {
  const input = e.target as HTMLInputElement;
  if (!input.files?.length || !current.value) return;
  const fd = new FormData();
  fd.append("item", String(itemId));
  fd.append("file", input.files[0]);
  err.value = "";
  try {
    await request(`/submissions/${current.value.id}/upload`, { method: "POST", body: fd });
    await openDetail(current.value.id);
  } catch (e2: any) { err.value = e2.message || "error"; }
  input.value = "";
}
async function runAudit() {
  if (!current.value) return;
  running.value = true; err.value = "";
  try { await request(`/submissions/${current.value.id}/run-audit/`, { method: "POST", body: "{}" }); await openDetail(current.value.id); await load(); }
  catch (e: any) { err.value = e.message || "error"; } finally { running.value = false; }
}
async function markSubmitted() {
  if (!current.value) return;
  err.value = "";
  try { await request(`/submissions/${current.value.id}/submit/`, { method: "POST", body: "{}" }); await openDetail(current.value.id); await load(); }
  catch (e: any) { err.value = e.message || "error"; }
}
onMounted(async () => {
  await load();
  templates.value = (await request("/templates/?page_size=100")).results;
  form.value.template_id = templates.value[0]?.id;
});
</script>

<style scoped>
.clickable { cursor: pointer; }
.actions { display: flex; gap: 8px; margin-top: 8px; }
.muted { color: #64748b; }
</style>
