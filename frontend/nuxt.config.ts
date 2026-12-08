export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  devtools: { enabled: false },

  modules: ["@pinia/nuxt", "@nuxtjs/i18n"],

  i18n: {
    locales: [
      { code: "ar", iso: "ar-SY", name: "العربية", dir: "rtl", file: "ar.json" },
      { code: "en", iso: "en-US", name: "English", dir: "ltr", file: "en.json" },
    ],
    langDir: "locales/",
    defaultLocale: "ar",
    strategy: "no_prefix",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "docaudit_i18n",
      redirectOn: "root",
    },
  },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: "Document Audit — تدقيق المستندات قبل الإرسال",
      meta: [
        { name: "theme-color", content: "#16324F" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Document Audit" },
        { property: "og:title", content: "Document Audit — تدقيق المستندات قبل الإرسال" },
        { property: "og:description", content: "أداة تدقيق حزم المستندات قبل الإرسال: مرفقات مطلوبة وتواريخ وأختام وتوقيعات، بقائمة فحص نجاح/فشل — بالعربية والإنجليزية." },
        { property: "og:url", content: "https://document-pre-submission-audit-tool.vercel.app/" },
        { property: "og:image", content: "https://document-pre-submission-audit-tool.vercel.app/og.png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://document-pre-submission-audit-tool.vercel.app/og.png" },
        { name: "description", content: "أداة تدقيق حزم المستندات قبل الإرسال: مرفقات مطلوبة وتواريخ وأختام وتوقيعات، بقائمة فحص نجاح/فشل — بالعربية والإنجليزية." },
      ],
    },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1",
    },
  },
})
