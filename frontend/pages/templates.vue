<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("templates.title") }}</h2>
      <button class="btn" @click="open = true">{{ $t("templates.new_template") }}</button>
    </div>
    <div v-for="t in rows" :key="t.id" class="panel">
      <div class="page-head">
        <h3>{{ locale === "ar" && t.name_ar ? t.name_ar : t.name }} <span class="badge">{{ t.items_count }}</span></h3>
        <button class="btn small" @click="openItem(t)">{{ $t("templates.add_item") }}</button>
      </div>
      <p v-if="t.description" class="muted">{{ t.description }}</p>
      <div class="table-wrap" v-if="t.items.length">
        <table>
          <thead><tr>
            <th>{{ $t("common.name") }}</th><th>{{ $t("templates.item_type") }}</th>
            <th>{{ $t("templates.required") }}</th><th>{{ $t("templates.date_rule") }}</th>
            <th>{{ $t("templates.keywords") }}</th>
          </tr></thead>
          <tbody>
            <tr v-for="i in t.items" :key="i.id">
              <td>{{ locale === "ar" && i.label_ar ? i.label_ar : i.label }}</td>
              <td><span class="badge">{{ $t("templates.type_" + i.item_type) }}</span></td>
              <td>{{ i.required ? $t("common.yes") : $t("common.no") }}</td>
              <td>{{ i.date_rule === "none" ? "—" : $t("templates.rule_" + i.date_rule) + (i.date_rule === "within_days" ? " (" + i.date_max_age_days + ")" : "") }}</td>
              <td>{{ i.keywords || "—" }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <p v-if="!rows.length" class="empty">{{ $t("common.empty") }}</p>

    <div v-if="open" class="modal-backdrop" @click.self="open = false">
      <div class="modal">
        <h3>{{ $t("templates.new_template") }}</h3>
        <label>{{ $t("templates.name_en") }}<input v-model="form.name" /></label>
        <label>{{ $t("templates.name_ar") }}<input v-model="form.name_ar" /></label>
        <label>{{ $t("templates.description") }}<textarea v-model="form.description" rows="2"></textarea></label>
        <div class="modal-actions">
          <button class="btn" :disabled="saving" @click="create">{{ saving ? $t("common.saving") : $t("common.save") }}</button>
          <button class="btn secondary" @click="open = false">{{ $t("common.cancel") }}</button>
        </div>
        <p v-if="err" class="error">{{ err }}</p>
      </div>
    </div>

    <div v-if="itemOpen" class="modal-backdrop" @click.self="itemOpen = false">
      <div class="modal">
        <h3>{{ $t("templates.add_item") }} — {{ current?.name }}</h3>
        <label>{{ $t("templates.label_en") }}<input v-model="itemForm.label" /></label>
        <label>{{ $t("templates.label_ar") }}<input v-model="itemForm.label_ar" /></label>
        <label>{{ $t("templates.item_type") }}
          <select v-model="itemForm.item_type">
            <option v-for="t in itemTypes" :key="t" :value="t">{{ $t("templates.type_" + t) }}</option>
          </select>
        </label>
        <label>{{ $t("templates.date_rule") }}
          <select v-model="itemForm.date_rule">
            <option v-for="r in dateRules" :key="r" :value="r">{{ $t("templates.rule_" + r) }}</option>
          </select>
        </label>
        <label v-if="itemForm.date_rule === 'within_days'">{{ $t("templates.max_age_days") }}<input v-model.number="itemForm.date_max_age_days" type="number" min="1" /></label>
        <label>{{ $t("templates.keywords") }}<input v-model="itemForm.keywords" /></label>
        <label>{{ $t("templates.extensions") }}<input v-model="itemForm.accepted_extensions" /></label>
        <label>{{ $t("templates.order") }}<input v-model.number="itemForm.order" type="number" min="0" /></label>
        <label class="row"><input v-model="itemForm.required" type="checkbox" /> {{ $t("templates.required") }}</label>
        <div class="modal-actions">
          <button class="btn" :disabled="saving" @click="createItem">{{ saving ? $t("common.saving") : $t("common.save") }}</button>
          <button class="btn secondary" @click="itemOpen = false">{{ $t("common.cancel") }}</button>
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
const open = ref(false); const itemOpen = ref(false); const saving = ref(false); const err = ref("");
const current = ref<any>(null);
const form = ref<any>({ name: "", name_ar: "", description: "" });
const itemForm = ref<any>({});
const itemTypes = ["form", "attachment", "stamp", "signature", "date"];
const dateRules = ["none", "not_future", "within_days", "not_expired"];

async function load() { rows.value = (await request("/templates/?page_size=100")).results; }
async function create() {
  saving.value = true; err.value = "";
  try { await request("/templates/", { method: "POST", body: JSON.stringify(form.value) }); open.value = false; form.value = { name: "", name_ar: "", description: "" }; await load(); }
  catch (e: any) { err.value = e.message || "error"; } finally { saving.value = false; }
}
function openItem(t: any) {
  current.value = t;
  itemForm.value = { template: t.id, label: "", label_ar: "", item_type: "attachment", required: true, date_rule: "none", date_max_age_days: null, keywords: "", accepted_extensions: "", order: (t.items?.length || 0) + 1 };
  itemOpen.value = true;
}
async function createItem() {
  saving.value = true; err.value = "";
  try { await request("/template-items/", { method: "POST", body: JSON.stringify(itemForm.value) }); itemOpen.value = false; await load(); }
  catch (e: any) { err.value = e.message || "error"; } finally { saving.value = false; }
}
onMounted(load);
</script>

<style scoped>
.muted { color: #64748b; margin: 0 0 8px; }
</style>
