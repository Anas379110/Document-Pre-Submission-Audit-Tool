<template>
  <AppShell>
    <div class="page-head"><h2>{{ $t("audit.title") }}</h2></div>
    <div class="panel">
      <p v-if="!rows.length" class="empty">{{ $t("audit.empty") }}</p>
      <div v-else class="table-wrap">
        <table>
          <thead><tr><th>{{ $t("audit.time") }}</th><th>{{ $t("common.user") }}</th><th>{{ $t("common.action") }}</th><th>{{ $t("common.model") }}</th><th>{{ $t("audit.summary") }}</th></tr></thead>
          <tbody>
            <tr v-for="row in rows" :key="row.id">
              <td>{{ formatTime(row.created_at) }}</td>
              <td>{{ row.username || "—" }}</td>
              <td><span class="badge">{{ $t("common." + row.action) }}</span></td>
              <td>{{ row.model }} #{{ row.object_id }}</td>
              <td>{{ row.summary }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
const { request } = useApi();
const rows = ref<any[]>([]);
function formatTime(iso: string) {
  return new Date(iso).toLocaleString();
}
onMounted(async () => {
  const d = await request("/audit-log/?page_size=100");
  rows.value = d.results ?? d;
});
</script>
