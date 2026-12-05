import { u as useApi, _ as _sfc_main$1 } from "./useApi-DOdpKuf1.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { a as useI18n } from "../server.mjs";
import "./nuxt-link-BmDjroeB.js";
import "/tmp/doc-audit/frontend/node_modules/defu/dist/defu.mjs";
import "./auth-DYZEGQz0.js";
import "/tmp/doc-audit/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/tmp/doc-audit/frontend/node_modules/hookable/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/unctx/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/tmp/doc-audit/frontend/node_modules/klona/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/destr/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/ohash/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "reports",
  __ssrInlineRender: true,
  setup(__props) {
    const { download } = useApi();
    const { locale } = useI18n();
    const d = ref(null);
    async function exportCsv() {
      await download("/reports/summary/?export=csv", "summary.csv");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("reports.title"))}</h2><button class="btn"${_scopeId}>${ssrInterpolate(_ctx.$t("reports.export_csv"))}</button></div>`);
            if (unref(d)) {
              _push2(`<div${_scopeId}><div class="panel"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("reports.by_template"))}</h3>`);
              if (unref(d).by_template.length) {
                _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.name"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.total"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.pass"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.fail"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.pending"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
                ssrRenderList(unref(d).by_template, (r, i) => {
                  _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(r.template)}</td><td${_scopeId}>${ssrInterpolate(r.total)}</td><td${_scopeId}>${ssrInterpolate(r.pass)}</td><td${_scopeId}>${ssrInterpolate(r.fail)}</td><td${_scopeId}>${ssrInterpolate(r.pending)}</td></tr>`);
                });
                _push2(`<!--]--></tbody></table></div>`);
              } else {
                _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.empty"))}</p>`);
              }
              _push2(`</div><div class="panel"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("reports.top_rules"))}</h3>`);
              if (unref(d).top_failing_rules.length) {
                _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.rule"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.name"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.count"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
                ssrRenderList(unref(d).top_failing_rules, (r, i) => {
                  _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(r.rule)}</td><td${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && r.label_ar ? r.label_ar : r.label)}</td><td${_scopeId}>${ssrInterpolate(r.count)}</td></tr>`);
                });
                _push2(`<!--]--></tbody></table></div>`);
              } else {
                _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.empty"))}</p>`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loading"))}</p>`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("reports.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: exportCsv
                }, toDisplayString(_ctx.$t("reports.export_csv")), 1)
              ]),
              unref(d) ? (openBlock(), createBlock("div", { key: 0 }, [
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("reports.by_template")), 1),
                  unref(d).by_template.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "table-wrap"
                  }, [
                    createVNode("table", null, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, toDisplayString(_ctx.$t("common.name")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("reports.total")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("reports.pass")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("reports.fail")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("reports.pending")), 1)
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(d).by_template, (r, i) => {
                          return openBlock(), createBlock("tr", { key: i }, [
                            createVNode("td", null, toDisplayString(r.template), 1),
                            createVNode("td", null, toDisplayString(r.total), 1),
                            createVNode("td", null, toDisplayString(r.pass), 1),
                            createVNode("td", null, toDisplayString(r.fail), 1),
                            createVNode("td", null, toDisplayString(r.pending), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ])) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "empty"
                  }, toDisplayString(_ctx.$t("common.empty")), 1))
                ]),
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("reports.top_rules")), 1),
                  unref(d).top_failing_rules.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "table-wrap"
                  }, [
                    createVNode("table", null, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, toDisplayString(_ctx.$t("reports.rule")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("common.name")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("reports.count")), 1)
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(d).top_failing_rules, (r, i) => {
                          return openBlock(), createBlock("tr", { key: i }, [
                            createVNode("td", null, toDisplayString(r.rule), 1),
                            createVNode("td", null, toDisplayString(unref(locale) === "ar" && r.label_ar ? r.label_ar : r.label), 1),
                            createVNode("td", null, toDisplayString(r.count), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ])) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "empty"
                  }, toDisplayString(_ctx.$t("common.empty")), 1))
                ])
              ])) : (openBlock(), createBlock("p", {
                key: 1,
                class: "empty"
              }, toDisplayString(_ctx.$t("common.loading")), 1))
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/reports.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=reports-DSyvj462.js.map
