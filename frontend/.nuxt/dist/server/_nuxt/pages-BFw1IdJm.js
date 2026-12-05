import { u as useApi, _ as _sfc_main$1 } from "./useApi-DOdpKuf1.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import "./nuxt-link-BmDjroeB.js";
import "../server.mjs";
import "/tmp/doc-audit/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/tmp/doc-audit/frontend/node_modules/hookable/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/unctx/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/tmp/doc-audit/frontend/node_modules/defu/dist/defu.mjs";
import "/tmp/doc-audit/frontend/node_modules/klona/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/destr/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/ohash/dist/index.mjs";
import "/tmp/doc-audit/frontend/node_modules/@unhead/vue/dist/index.mjs";
import "./auth-DYZEGQz0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const d = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.title"))}</h2></div>`);
            if (unref(d)) {
              _push2(`<div${_scopeId}><div class="cards"${_scopeId}><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.templates"))}</h3><p class="amount"${_scopeId}>${ssrInterpolate(unref(d).templates)}</p></div><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.submissions_month"))}</h3><p class="amount"${_scopeId}>${ssrInterpolate(unref(d).submissions_this_month)}</p></div><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.pending"))}</h3><p class="amount"${_scopeId}>${ssrInterpolate(unref(d).pending)}</p></div><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.passing"))}</h3><p class="amount"${_scopeId}>${ssrInterpolate(unref(d).passing)}</p></div><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.failing"))}</h3><p class="amount"${_scopeId}>${ssrInterpolate(unref(d).failing)}</p></div><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.runs_total"))}</h3><p class="amount"${_scopeId}>${ssrInterpolate(unref(d).runs_total)}</p></div></div><div class="panel"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.recent_failures"))}</h3>`);
              if (unref(d).recent_failures.length) {
                _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.reference"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.applicant"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
                ssrRenderList(unref(d).recent_failures, (r, i) => {
                  _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(r.reference)}</td><td${_scopeId}>${ssrInterpolate(r.applicant_name)}</td></tr>`);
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
                createVNode("h2", null, toDisplayString(_ctx.$t("dashboard.title")), 1)
              ]),
              unref(d) ? (openBlock(), createBlock("div", { key: 0 }, [
                createVNode("div", { class: "cards" }, [
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.templates")), 1),
                    createVNode("p", { class: "amount" }, toDisplayString(unref(d).templates), 1)
                  ]),
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.submissions_month")), 1),
                    createVNode("p", { class: "amount" }, toDisplayString(unref(d).submissions_this_month), 1)
                  ]),
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.pending")), 1),
                    createVNode("p", { class: "amount" }, toDisplayString(unref(d).pending), 1)
                  ]),
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.passing")), 1),
                    createVNode("p", { class: "amount" }, toDisplayString(unref(d).passing), 1)
                  ]),
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.failing")), 1),
                    createVNode("p", { class: "amount" }, toDisplayString(unref(d).failing), 1)
                  ]),
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.runs_total")), 1),
                    createVNode("p", { class: "amount" }, toDisplayString(unref(d).runs_total), 1)
                  ])
                ]),
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.recent_failures")), 1),
                  unref(d).recent_failures.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "table-wrap"
                  }, [
                    createVNode("table", null, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, toDisplayString(_ctx.$t("dashboard.reference")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("dashboard.applicant")), 1)
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(d).recent_failures, (r, i) => {
                          return openBlock(), createBlock("tr", { key: i }, [
                            createVNode("td", null, toDisplayString(r.reference), 1),
                            createVNode("td", null, toDisplayString(r.applicant_name), 1)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=pages-BFw1IdJm.js.map
