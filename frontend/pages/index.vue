<template>
  <AppShell>
    <div class="page-head"><h2>{{ $t("dashboard.title") }}</h2></div>
    <div v-if="d">
      <div class="cards">
        <div class="stat-card"><h3>{{ $t("dashboard.templates") }}</h3><p class="amount">{{ d.templates }}</p></div>
        <div class="stat-card"><h3>{{ $t("dashboard.submissions_month") }}</h3><p class="amount">{{ d.submissions_this_month }}</p></div>
        <div class="stat-card"><h3>{{ $t("dashboard.pending") }}</h3><p class="amount">{{ d.pending }}</p></div>
        <div class="stat-card"><h3>{{ $t("dashboard.passing") }}</h3><p class="amount">{{ d.passing }}</p></div>
        <div class="stat-card"><h3>{{ $t("dashboard.failing") }}</h3><p class="amount">{{ d.failing }}</p></div>
        <div class="stat-card"><h3>{{ $t("dashboard.runs_total") }}</h3><p class="amount">{{ d.runs_total }}</p></div>
      </div>
      <div class="panel">
        <h3>{{ $t("dashboard.recent_failures") }}</h3>
        <div class="table-wrap" v-if="d.recent_failures.length">
          <table>
            <thead><tr><th>{{ $t("dashboard.reference") }}</th><th>{{ $t("dashboard.applicant") }}</th></tr></thead>
            <tbody>
              <tr v-for="(r, i) in d.recent_failures" :key="i">
                <td>{{ r.reference }}</td><td>{{ r.applicant_name }}</td>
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
const { request } = useApi();
const d = ref<any>(null);
onMounted(async () => { d.value = await request("/dashboard/"); });
</script>
