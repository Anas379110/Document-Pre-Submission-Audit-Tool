<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("reports.title") }}</h2>
      <button class="btn" @click="exportCsv">{{ $t("reports.export_csv") }}</button>
    </div>
    <div v-if="d">
      <div class="panel">
        <h3>{{ $t("reports.by_template") }}</h3>
        <div class="table-wrap" v-if="d.by_template.length">
          <table>
            <thead><tr>
              <th>{{ $t("common.name") }}</th><th>{{ $t("reports.total") }}</th>
              <th>{{ $t("reports.pass") }}</th><th>{{ $t("reports.fail") }}</th><th>{{ $t("reports.pending") }}</th>
            </tr></thead>
            <tbody>
              <tr v-for="(r, i) in d.by_template" :key="i">
                <td>{{ r.template }}</td><td>{{ r.total }}</td><td>{{ r.pass }}</td><td>{{ r.fail }}</td><td>{{ r.pending }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="empty">{{ $t("common.empty") }}</p>
      </div>
      <div class="panel">
        <h3>{{ $t("reports.top_rules") }}</h3>
        <div class="table-wrap" v-if="d.top_failing_rules.length">
          <table>
            <thead><tr><th>{{ $t("reports.rule") }}</th><th>{{ $t("common.name") }}</th><th>{{ $t("reports.count") }}</th></tr></thead>
            <tbody>
              <tr v-for="(r, i) in d.top_failing_rules" :key="i">
                <td>{{ r.rule }}</td><td>{{ locale === "ar" && r.label_ar ? r.label_ar : r.label }}</td><td>{{ r.count }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="empty">{{ $t("common.empty") }}</p>
      </div>
    </div>
    <p v-else class="empty">{{ $t("common.loading") }}</p>
  </AppShell>
</template>

<script setup lang="ts">
const { request, download } = useApi();
const { locale } = useI18n();
const d = ref<any>(null);
async function exportCsv() { await download("/reports/summary/?export=csv", "summary.csv"); }
onMounted(async () => { d.value = await request("/reports/summary/"); });
</script>
