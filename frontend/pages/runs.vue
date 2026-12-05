<template>
  <AppShell>
    <div class="page-head"><h2>{{ $t("runs.title") }}</h2></div>
    <div class="panel table-wrap">
      <table v-if="rows.length">
        <thead><tr>
          <th>{{ $t("submissions.reference") }}</th><th>{{ $t("runs.started") }}</th>
          <th>{{ $t("runs.by") }}</th><th>{{ $t("runs.checks") }}</th>
          <th>{{ $t("runs.failed") }}</th><th>{{ $t("common.status") }}</th>
        </tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.id" class="clickable" @click="toggle(r.id)">
            <td>{{ r.submission_reference }}</td>
            <td>{{ new Date(r.started_at).toLocaleString() }}</td>
            <td>{{ r.run_by_username }}</td>
            <td>{{ r.checks_total }}</td>
            <td>{{ r.checks_failed }}</td>
            <td><span class="badge" :class="r.overall_result">{{ r.overall_result === "pass" ? $t("common.pass") : $t("common.fail") }}</span></td>
          </tr>
        </tbody>
      </table>
      <p v-else class="empty">{{ $t("common.empty") }}</p>
    </div>
    <div v-if="detail" class="panel">
      <h3>{{ $t("runs.findings") }} — {{ detail.submission_reference }}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>{{ $t("runs.rule") }}</th><th>{{ $t("common.status") }}</th><th>{{ $t("runs.message") }}</th></tr></thead>
          <tbody>
            <tr v-for="f in detail.findings" :key="f.id">
              <td>{{ locale === "ar" && f.item_label_ar ? f.item_label_ar : f.item_label }} · {{ f.rule }}</td>
              <td><span class="badge" :class="f.severity === 'pass' ? 'pass' : f.severity === 'warning' ? 'warning' : 'fail'">{{ f.severity === "pass" ? $t("common.pass") : f.severity === "warning" ? $t("common.warning") : $t("common.fail") }}</span></td>
              <td>{{ locale === "ar" && f.message_ar ? f.message_ar : f.message }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
const { request } = useApi();
const { locale } = useI18n();
const rows = ref<any[]>([]);
const detail = ref<any>(null);
async function toggle(id: number) {
  if (detail.value?.id === id) { detail.value = null; return; }
  detail.value = await request(`/runs/${id}/`);
}
onMounted(async () => { rows.value = (await request("/runs/?page_size=100")).results; });
</script>

<style scoped>
.clickable { cursor: pointer; }
</style>
