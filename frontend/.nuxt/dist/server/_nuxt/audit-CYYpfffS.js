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
  __name: "audit",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const rows = ref([]);
    function formatTime(iso) {
      return new Date(iso).toLocaleString();
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("audit.title"))}</h2></div><div class="panel"${_scopeId}>`);
            if (!unref(rows).length) {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("audit.empty"))}</p>`);
            } else {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("audit.time"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.user"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.action"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.model"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("audit.summary"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(rows), (row) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(formatTime(row.created_at))}</td><td${_scopeId}>${ssrInterpolate(row.username || "—")}</td><td${_scopeId}><span class="badge"${_scopeId}>${ssrInterpolate(_ctx.$t("common." + row.action))}</span></td><td${_scopeId}>${ssrInterpolate(row.model)} #${ssrInterpolate(row.object_id)}</td><td${_scopeId}>${ssrInterpolate(row.summary)}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("audit.title")), 1)
              ]),
              createVNode("div", { class: "panel" }, [
                !unref(rows).length ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "empty"
                }, toDisplayString(_ctx.$t("audit.empty")), 1)) : (openBlock(), createBlock("div", {
                  key: 1,
                  class: "table-wrap"
                }, [
                  createVNode("table", null, [
                    createVNode("thead", null, [
                      createVNode("tr", null, [
                        createVNode("th", null, toDisplayString(_ctx.$t("audit.time")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("common.user")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("common.action")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("common.model")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("audit.summary")), 1)
                      ])
                    ]),
                    createVNode("tbody", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (row) => {
                        return openBlock(), createBlock("tr", {
                          key: row.id
                        }, [
                          createVNode("td", null, toDisplayString(formatTime(row.created_at)), 1),
                          createVNode("td", null, toDisplayString(row.username || "—"), 1),
                          createVNode("td", null, [
                            createVNode("span", { class: "badge" }, toDisplayString(_ctx.$t("common." + row.action)), 1)
                          ]),
                          createVNode("td", null, toDisplayString(row.model) + " #" + toDisplayString(row.object_id), 1),
                          createVNode("td", null, toDisplayString(row.summary), 1)
                        ]);
                      }), 128))
                    ])
                  ])
                ]))
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/audit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=audit-CYYpfffS.js.map
