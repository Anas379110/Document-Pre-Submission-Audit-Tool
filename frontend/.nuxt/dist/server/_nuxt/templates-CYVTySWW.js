import { u as useApi, _ as _sfc_main$1 } from "./useApi-DOdpKuf1.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createTextVNode, createCommentVNode, withModifiers, withDirectives, vModelText, vModelSelect, vModelCheckbox, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderDynamicModel } from "vue/server-renderer";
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
  __name: "templates",
  __ssrInlineRender: true,
  setup(__props) {
    const { request } = useApi();
    const { locale } = useI18n();
    const rows = ref([]);
    const open = ref(false);
    const itemOpen = ref(false);
    const saving = ref(false);
    const err = ref("");
    const current = ref(null);
    const form = ref({ name: "", name_ar: "", description: "" });
    const itemForm = ref({});
    const itemTypes = ["form", "attachment", "stamp", "signature", "date"];
    const dateRules = ["none", "not_future", "within_days", "not_expired"];
    async function load() {
      rows.value = (await request("/templates/?page_size=100")).results;
    }
    async function create() {
      saving.value = true;
      err.value = "";
      try {
        await request("/templates/", { method: "POST", body: JSON.stringify(form.value) });
        open.value = false;
        form.value = { name: "", name_ar: "", description: "" };
        await load();
      } catch (e) {
        err.value = e.message || "error";
      } finally {
        saving.value = false;
      }
    }
    function openItem(t) {
      current.value = t;
      itemForm.value = { template: t.id, label: "", label_ar: "", item_type: "attachment", required: true, date_rule: "none", date_max_age_days: null, keywords: "", accepted_extensions: "", order: (t.items?.length || 0) + 1 };
      itemOpen.value = true;
    }
    async function createItem() {
      saving.value = true;
      err.value = "";
      try {
        await request("/template-items/", { method: "POST", body: JSON.stringify(itemForm.value) });
        itemOpen.value = false;
        await load();
      } catch (e) {
        err.value = e.message || "error";
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head" data-v-45006b98${_scopeId}><h2 data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.title"))}</h2><button class="btn" data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.new_template"))}</button></div><!--[-->`);
            ssrRenderList(unref(rows), (t) => {
              _push2(`<div class="panel" data-v-45006b98${_scopeId}><div class="page-head" data-v-45006b98${_scopeId}><h3 data-v-45006b98${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && t.name_ar ? t.name_ar : t.name)} <span class="badge" data-v-45006b98${_scopeId}>${ssrInterpolate(t.items_count)}</span></h3><button class="btn small" data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.add_item"))}</button></div>`);
              if (t.description) {
                _push2(`<p class="muted" data-v-45006b98${_scopeId}>${ssrInterpolate(t.description)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              if (t.items.length) {
                _push2(`<div class="table-wrap" data-v-45006b98${_scopeId}><table data-v-45006b98${_scopeId}><thead data-v-45006b98${_scopeId}><tr data-v-45006b98${_scopeId}><th data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("common.name"))}</th><th data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.item_type"))}</th><th data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.required"))}</th><th data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.date_rule"))}</th><th data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.keywords"))}</th></tr></thead><tbody data-v-45006b98${_scopeId}><!--[-->`);
                ssrRenderList(t.items, (i) => {
                  _push2(`<tr data-v-45006b98${_scopeId}><td data-v-45006b98${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && i.label_ar ? i.label_ar : i.label)}</td><td data-v-45006b98${_scopeId}><span class="badge" data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.type_" + i.item_type))}</span></td><td data-v-45006b98${_scopeId}>${ssrInterpolate(i.required ? _ctx.$t("common.yes") : _ctx.$t("common.no"))}</td><td data-v-45006b98${_scopeId}>${ssrInterpolate(i.date_rule === "none" ? "—" : _ctx.$t("templates.rule_" + i.date_rule) + (i.date_rule === "within_days" ? " (" + i.date_max_age_days + ")" : ""))}</td><td data-v-45006b98${_scopeId}>${ssrInterpolate(i.keywords || "—")}</td></tr>`);
                });
                _push2(`<!--]--></tbody></table></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            });
            _push2(`<!--]-->`);
            if (!unref(rows).length) {
              _push2(`<p class="empty" data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("common.empty"))}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(open)) {
              _push2(`<div class="modal-backdrop" data-v-45006b98${_scopeId}><div class="modal" data-v-45006b98${_scopeId}><h3 data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.new_template"))}</h3><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.name_en"))}<input${ssrRenderAttr("value", unref(form).name)} data-v-45006b98${_scopeId}></label><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.name_ar"))}<input${ssrRenderAttr("value", unref(form).name_ar)} data-v-45006b98${_scopeId}></label><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.description"))}<textarea rows="2" data-v-45006b98${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea></label><div class="modal-actions" data-v-45006b98${_scopeId}><button class="btn"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} data-v-45006b98${_scopeId}>${ssrInterpolate(unref(saving) ? _ctx.$t("common.saving") : _ctx.$t("common.save"))}</button><button class="btn secondary" data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("common.cancel"))}</button></div>`);
              if (unref(err)) {
                _push2(`<p class="error" data-v-45006b98${_scopeId}>${ssrInterpolate(unref(err))}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(itemOpen)) {
              _push2(`<div class="modal-backdrop" data-v-45006b98${_scopeId}><div class="modal" data-v-45006b98${_scopeId}><h3 data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.add_item"))} — ${ssrInterpolate(unref(current)?.name)}</h3><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.label_en"))}<input${ssrRenderAttr("value", unref(itemForm).label)} data-v-45006b98${_scopeId}></label><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.label_ar"))}<input${ssrRenderAttr("value", unref(itemForm).label_ar)} data-v-45006b98${_scopeId}></label><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.item_type"))} <select data-v-45006b98${_scopeId}><!--[-->`);
              ssrRenderList(itemTypes, (t) => {
                _push2(`<option${ssrRenderAttr("value", t)} data-v-45006b98${ssrIncludeBooleanAttr(Array.isArray(unref(itemForm).item_type) ? ssrLooseContain(unref(itemForm).item_type, t) : ssrLooseEqual(unref(itemForm).item_type, t)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("templates.type_" + t))}</option>`);
              });
              _push2(`<!--]--></select></label><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.date_rule"))} <select data-v-45006b98${_scopeId}><!--[-->`);
              ssrRenderList(dateRules, (r) => {
                _push2(`<option${ssrRenderAttr("value", r)} data-v-45006b98${ssrIncludeBooleanAttr(Array.isArray(unref(itemForm).date_rule) ? ssrLooseContain(unref(itemForm).date_rule, r) : ssrLooseEqual(unref(itemForm).date_rule, r)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("templates.rule_" + r))}</option>`);
              });
              _push2(`<!--]--></select></label>`);
              if (unref(itemForm).date_rule === "within_days") {
                _push2(`<label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.max_age_days"))}<input${ssrRenderAttr("value", unref(itemForm).date_max_age_days)} type="number" min="1" data-v-45006b98${_scopeId}></label>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.keywords"))}<input${ssrRenderAttr("value", unref(itemForm).keywords)} data-v-45006b98${_scopeId}></label><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.extensions"))}<input${ssrRenderAttr("value", unref(itemForm).accepted_extensions)} data-v-45006b98${_scopeId}></label><label data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("templates.order"))}<input${ssrRenderAttr("value", unref(itemForm).order)} type="number" min="0" data-v-45006b98${_scopeId}></label><label class="row" data-v-45006b98${_scopeId}><input${ssrRenderDynamicModel("checkbox", unref(itemForm).required, void 0)} type="checkbox" data-v-45006b98${_scopeId}> ${ssrInterpolate(_ctx.$t("templates.required"))}</label><div class="modal-actions" data-v-45006b98${_scopeId}><button class="btn"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} data-v-45006b98${_scopeId}>${ssrInterpolate(unref(saving) ? _ctx.$t("common.saving") : _ctx.$t("common.save"))}</button><button class="btn secondary" data-v-45006b98${_scopeId}>${ssrInterpolate(_ctx.$t("common.cancel"))}</button></div>`);
              if (unref(err)) {
                _push2(`<p class="error" data-v-45006b98${_scopeId}>${ssrInterpolate(unref(err))}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("templates.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: ($event) => open.value = true
                }, toDisplayString(_ctx.$t("templates.new_template")), 9, ["onClick"])
              ]),
              (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (t) => {
                return openBlock(), createBlock("div", {
                  key: t.id,
                  class: "panel"
                }, [
                  createVNode("div", { class: "page-head" }, [
                    createVNode("h3", null, [
                      createTextVNode(toDisplayString(unref(locale) === "ar" && t.name_ar ? t.name_ar : t.name) + " ", 1),
                      createVNode("span", { class: "badge" }, toDisplayString(t.items_count), 1)
                    ]),
                    createVNode("button", {
                      class: "btn small",
                      onClick: ($event) => openItem(t)
                    }, toDisplayString(_ctx.$t("templates.add_item")), 9, ["onClick"])
                  ]),
                  t.description ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "muted"
                  }, toDisplayString(t.description), 1)) : createCommentVNode("", true),
                  t.items.length ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "table-wrap"
                  }, [
                    createVNode("table", null, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, toDisplayString(_ctx.$t("common.name")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("templates.item_type")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("templates.required")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("templates.date_rule")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("templates.keywords")), 1)
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(t.items, (i) => {
                          return openBlock(), createBlock("tr", {
                            key: i.id
                          }, [
                            createVNode("td", null, toDisplayString(unref(locale) === "ar" && i.label_ar ? i.label_ar : i.label), 1),
                            createVNode("td", null, [
                              createVNode("span", { class: "badge" }, toDisplayString(_ctx.$t("templates.type_" + i.item_type)), 1)
                            ]),
                            createVNode("td", null, toDisplayString(i.required ? _ctx.$t("common.yes") : _ctx.$t("common.no")), 1),
                            createVNode("td", null, toDisplayString(i.date_rule === "none" ? "—" : _ctx.$t("templates.rule_" + i.date_rule) + (i.date_rule === "within_days" ? " (" + i.date_max_age_days + ")" : "")), 1),
                            createVNode("td", null, toDisplayString(i.keywords || "—"), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ])) : createCommentVNode("", true)
                ]);
              }), 128)),
              !unref(rows).length ? (openBlock(), createBlock("p", {
                key: 0,
                class: "empty"
              }, toDisplayString(_ctx.$t("common.empty")), 1)) : createCommentVNode("", true),
              unref(open) ? (openBlock(), createBlock("div", {
                key: 1,
                class: "modal-backdrop",
                onClick: withModifiers(($event) => open.value = false, ["self"])
              }, [
                createVNode("div", { class: "modal" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("templates.new_template")), 1),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.name_en")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).name = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).name]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.name_ar")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).name_ar = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).name_ar]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.description")), 1),
                    withDirectives(createVNode("textarea", {
                      "onUpdate:modelValue": ($event) => unref(form).description = $event,
                      rows: "2"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).description]
                    ])
                  ]),
                  createVNode("div", { class: "modal-actions" }, [
                    createVNode("button", {
                      class: "btn",
                      disabled: unref(saving),
                      onClick: create
                    }, toDisplayString(unref(saving) ? _ctx.$t("common.saving") : _ctx.$t("common.save")), 9, ["disabled"]),
                    createVNode("button", {
                      class: "btn secondary",
                      onClick: ($event) => open.value = false
                    }, toDisplayString(_ctx.$t("common.cancel")), 9, ["onClick"])
                  ]),
                  unref(err) ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "error"
                  }, toDisplayString(unref(err)), 1)) : createCommentVNode("", true)
                ])
              ], 8, ["onClick"])) : createCommentVNode("", true),
              unref(itemOpen) ? (openBlock(), createBlock("div", {
                key: 2,
                class: "modal-backdrop",
                onClick: withModifiers(($event) => itemOpen.value = false, ["self"])
              }, [
                createVNode("div", { class: "modal" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("templates.add_item")) + " — " + toDisplayString(unref(current)?.name), 1),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.label_en")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).label = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(itemForm).label]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.label_ar")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).label_ar = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(itemForm).label_ar]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.item_type")) + " ", 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).item_type = $event
                    }, [
                      (openBlock(), createBlock(Fragment, null, renderList(itemTypes, (t) => {
                        return createVNode("option", {
                          key: t,
                          value: t
                        }, toDisplayString(_ctx.$t("templates.type_" + t)), 9, ["value"]);
                      }), 64))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(itemForm).item_type]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.date_rule")) + " ", 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).date_rule = $event
                    }, [
                      (openBlock(), createBlock(Fragment, null, renderList(dateRules, (r) => {
                        return createVNode("option", {
                          key: r,
                          value: r
                        }, toDisplayString(_ctx.$t("templates.rule_" + r)), 9, ["value"]);
                      }), 64))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(itemForm).date_rule]
                    ])
                  ]),
                  unref(itemForm).date_rule === "within_days" ? (openBlock(), createBlock("label", { key: 0 }, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.max_age_days")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).date_max_age_days = $event,
                      type: "number",
                      min: "1"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [
                        vModelText,
                        unref(itemForm).date_max_age_days,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ])) : createCommentVNode("", true),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.keywords")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).keywords = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(itemForm).keywords]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.extensions")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).accepted_extensions = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(itemForm).accepted_extensions]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("templates.order")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).order = $event,
                      type: "number",
                      min: "0"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [
                        vModelText,
                        unref(itemForm).order,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ]),
                  createVNode("label", { class: "row" }, [
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(itemForm).required = $event,
                      type: "checkbox"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelCheckbox, unref(itemForm).required]
                    ]),
                    createTextVNode(" " + toDisplayString(_ctx.$t("templates.required")), 1)
                  ]),
                  createVNode("div", { class: "modal-actions" }, [
                    createVNode("button", {
                      class: "btn",
                      disabled: unref(saving),
                      onClick: createItem
                    }, toDisplayString(unref(saving) ? _ctx.$t("common.saving") : _ctx.$t("common.save")), 9, ["disabled"]),
                    createVNode("button", {
                      class: "btn secondary",
                      onClick: ($event) => itemOpen.value = false
                    }, toDisplayString(_ctx.$t("common.cancel")), 9, ["onClick"])
                  ]),
                  unref(err) ? (openBlock(), createBlock("p", {
                    key: 1,
                    class: "error"
                  }, toDisplayString(unref(err)), 1)) : createCommentVNode("", true)
                ])
              ], 8, ["onClick"])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/templates.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const templates = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-45006b98"]]);
export {
  templates as default
};
//# sourceMappingURL=templates-CYVTySWW.js.map
