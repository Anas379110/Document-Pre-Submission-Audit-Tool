import { u as useApi, _ as _sfc_main$1 } from "./useApi-DOdpKuf1.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { a as useI18n } from "../server.mjs";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-8jYXDYbZ.js";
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
  __name: "runs",
  __ssrInlineRender: true,
  setup(__props) {
    const { request } = useApi();
    const { locale } = useI18n();
    const rows = ref([]);
    const detail = ref(null);
    async function toggle(id) {
      if (detail.value?.id === id) {
        detail.value = null;
        return;
      }
      detail.value = await request(`/runs/${id}/`);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head" data-v-fc4cff15${_scopeId}><h2 data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.title"))}</h2></div><div class="panel table-wrap" data-v-fc4cff15${_scopeId}>`);
            if (unref(rows).length) {
              _push2(`<table data-v-fc4cff15${_scopeId}><thead data-v-fc4cff15${_scopeId}><tr data-v-fc4cff15${_scopeId}><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.reference"))}</th><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.started"))}</th><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.by"))}</th><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.checks"))}</th><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.failed"))}</th><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th></tr></thead><tbody data-v-fc4cff15${_scopeId}><!--[-->`);
              ssrRenderList(unref(rows), (r) => {
                _push2(`<tr class="clickable" data-v-fc4cff15${_scopeId}><td data-v-fc4cff15${_scopeId}>${ssrInterpolate(r.submission_reference)}</td><td data-v-fc4cff15${_scopeId}>${ssrInterpolate(new Date(r.started_at).toLocaleString())}</td><td data-v-fc4cff15${_scopeId}>${ssrInterpolate(r.run_by_username)}</td><td data-v-fc4cff15${_scopeId}>${ssrInterpolate(r.checks_total)}</td><td data-v-fc4cff15${_scopeId}>${ssrInterpolate(r.checks_failed)}</td><td data-v-fc4cff15${_scopeId}><span class="${ssrRenderClass([r.overall_result, "badge"])}" data-v-fc4cff15${_scopeId}>${ssrInterpolate(r.overall_result === "pass" ? _ctx.$t("common.pass") : _ctx.$t("common.fail"))}</span></td></tr>`);
              });
              _push2(`<!--]--></tbody></table>`);
            } else {
              _push2(`<p class="empty" data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("common.empty"))}</p>`);
            }
            _push2(`</div>`);
            if (unref(detail)) {
              _push2(`<div class="panel" data-v-fc4cff15${_scopeId}><h3 data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.findings"))} — ${ssrInterpolate(unref(detail).submission_reference)}</h3><div class="table-wrap" data-v-fc4cff15${_scopeId}><table data-v-fc4cff15${_scopeId}><thead data-v-fc4cff15${_scopeId}><tr data-v-fc4cff15${_scopeId}><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.rule"))}</th><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th><th data-v-fc4cff15${_scopeId}>${ssrInterpolate(_ctx.$t("runs.message"))}</th></tr></thead><tbody data-v-fc4cff15${_scopeId}><!--[-->`);
              ssrRenderList(unref(detail).findings, (f) => {
                _push2(`<tr data-v-fc4cff15${_scopeId}><td data-v-fc4cff15${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && f.item_label_ar ? f.item_label_ar : f.item_label)} · ${ssrInterpolate(f.rule)}</td><td data-v-fc4cff15${_scopeId}><span class="${ssrRenderClass([f.severity === "pass" ? "pass" : f.severity === "warning" ? "warning" : "fail", "badge"])}" data-v-fc4cff15${_scopeId}>${ssrInterpolate(f.severity === "pass" ? _ctx.$t("common.pass") : f.severity === "warning" ? _ctx.$t("common.warning") : _ctx.$t("common.fail"))}</span></td><td data-v-fc4cff15${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && f.message_ar ? f.message_ar : f.message)}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("runs.title")), 1)
              ]),
              createVNode("div", { class: "panel table-wrap" }, [
                unref(rows).length ? (openBlock(), createBlock("table", { key: 0 }, [
                  createVNode("thead", null, [
                    createVNode("tr", null, [
                      createVNode("th", null, toDisplayString(_ctx.$t("submissions.reference")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("runs.started")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("runs.by")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("runs.checks")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("runs.failed")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1)
                    ])
                  ]),
                  createVNode("tbody", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (r) => {
                      return openBlock(), createBlock("tr", {
                        key: r.id,
                        class: "clickable",
                        onClick: ($event) => toggle(r.id)
                      }, [
                        createVNode("td", null, toDisplayString(r.submission_reference), 1),
                        createVNode("td", null, toDisplayString(new Date(r.started_at).toLocaleString()), 1),
                        createVNode("td", null, toDisplayString(r.run_by_username), 1),
                        createVNode("td", null, toDisplayString(r.checks_total), 1),
                        createVNode("td", null, toDisplayString(r.checks_failed), 1),
                        createVNode("td", null, [
                          createVNode("span", {
                            class: ["badge", r.overall_result]
                          }, toDisplayString(r.overall_result === "pass" ? _ctx.$t("common.pass") : _ctx.$t("common.fail")), 3)
                        ])
                      ], 8, ["onClick"]);
                    }), 128))
                  ])
                ])) : (openBlock(), createBlock("p", {
                  key: 1,
                  class: "empty"
                }, toDisplayString(_ctx.$t("common.empty")), 1))
              ]),
              unref(detail) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "panel"
              }, [
                createVNode("h3", null, toDisplayString(_ctx.$t("runs.findings")) + " — " + toDisplayString(unref(detail).submission_reference), 1),
                createVNode("div", { class: "table-wrap" }, [
                  createVNode("table", null, [
                    createVNode("thead", null, [
                      createVNode("tr", null, [
                        createVNode("th", null, toDisplayString(_ctx.$t("runs.rule")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("runs.message")), 1)
                      ])
                    ]),
                    createVNode("tbody", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(detail).findings, (f) => {
                        return openBlock(), createBlock("tr", {
                          key: f.id
                        }, [
                          createVNode("td", null, toDisplayString(unref(locale) === "ar" && f.item_label_ar ? f.item_label_ar : f.item_label) + " · " + toDisplayString(f.rule), 1),
                          createVNode("td", null, [
                            createVNode("span", {
                              class: ["badge", f.severity === "pass" ? "pass" : f.severity === "warning" ? "warning" : "fail"]
                            }, toDisplayString(f.severity === "pass" ? _ctx.$t("common.pass") : f.severity === "warning" ? _ctx.$t("common.warning") : _ctx.$t("common.fail")), 3)
                          ]),
                          createVNode("td", null, toDisplayString(unref(locale) === "ar" && f.message_ar ? f.message_ar : f.message), 1)
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/runs.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const runs = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fc4cff15"]]);
export {
  runs as default
};
//# sourceMappingURL=runs-InFZvDqL.js.map
