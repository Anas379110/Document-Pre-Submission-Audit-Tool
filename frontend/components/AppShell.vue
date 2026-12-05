<template>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand-block">
        <h1>{{ $t("app.name") }}</h1>
        <p>{{ $t("app.tagline") }}</p>
      </div>
      <nav>
        <NuxtLink to="/" :class="{ active: route.path === '/' }">{{ $t("nav.dashboard") }}</NuxtLink>
        <NuxtLink to="/templates" :class="{ active: route.path === '/templates' }">{{ $t("nav.templates") }}</NuxtLink>
        <NuxtLink to="/submissions" :class="{ active: route.path === '/submissions' }">{{ $t("nav.submissions") }}</NuxtLink>
        <NuxtLink to="/runs" :class="{ active: route.path === '/runs' }">{{ $t("nav.runs") }}</NuxtLink>
        <NuxtLink to="/reports" :class="{ active: route.path === '/reports' }">{{ $t("nav.reports") }}</NuxtLink>
        <NuxtLink to="/audit" :class="{ active: route.path === '/audit' }">{{ $t("nav.audit") }}</NuxtLink>
      </nav>
      <div class="sidebar-foot">
        <button class="lang-switch" @click="toggleLocale">
          {{ otherLocaleLabel }}
        </button>
        <button class="lang-switch" @click="logout">{{ $t("nav.logout") }}</button>
      </div>
    </aside>
    <main class="main">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { locale, locales, setLocale } = useI18n();
const auth = useAuthStore();

const otherLocaleLabel = computed(() => {
  const other = locales.value.find((l) => l.code !== locale.value);
  return other ? other.name : "English";
});

function toggleLocale() {
  const other = locales.value.find((l) => l.code !== locale.value);
  if (other) setLocale(other.code);
}

function logout() {
  auth.clear();
  navigateTo("/login");
}
</script>
