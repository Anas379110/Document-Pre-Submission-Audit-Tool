import { u as useApi, _ as _sfc_main$1 } from "./useApi-DOdpKuf1.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, createTextVNode, withModifiers, withDirectives, vModelSelect, vModelText, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrRenderAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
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
  __name: "submissions",
  __ssrInlineRender: true,
  setup(__props) {
    const { request } = useApi();
    const { locale } = useI18n();
    const rows = ref([]);
    const templates = ref([]);
    const current = ref(null);
    const open = ref(false);
    const saving = ref(false);
    const running = ref(false);
    const err = ref("");
    const form = ref({ template_id: null, applicant_name: "", notes: "" });
    const fileInputs = ref({});
    async function load() {
      rows.value = (await request("/submissions/?page_size=100")).results;
    }
    async function create() {
      saving.value = true;
      err.value = "";
      try {
        await request("/submissions/", { method: "POST", body: JSON.stringify(form.value) });
        open.value = false;
        form.value = { template_id: templates.value[0]?.id, applicant_name: "", notes: "" };
        await load();
      } catch (e) {
        err.value = e.message || "error";
      } finally {
        saving.value = false;
      }
    }
    async function openDetail(id) {
      err.value = "";
      try {
        current.value = await request(`/submissions/${id}/`);
      } catch (e) {
        err.value = e.message || "error";
      }
    }
    async function onFile(itemId, e) {
      const input = e.target;
      if (!input.files?.length || !current.value) return;
      const fd = new FormData();
      fd.append("item", String(itemId));
      fd.append("file", input.files[0]);
      err.value = "";
      try {
        await request(`/submissions/${current.value.id}/upload`, { method: "POST", body: fd });
        await openDetail(current.value.id);
      } catch (e2) {
        err.value = e2.message || "error";
      }
      input.value = "";
    }
    async function runAudit() {
      if (!current.value) return;
      running.value = true;
      err.value = "";
      try {
        await request(`/submissions/${current.value.id}/run-audit/`, { method: "POST", body: "{}" });
        await openDetail(current.value.id);
        await load();
      } catch (e) {
        err.value = e.message || "error";
      } finally {
        running.value = false;
      }
    }
    async function markSubmitted() {
      if (!current.value) return;
      err.value = "";
      try {
        await request(`/submissions/${current.value.id}/submit/`, { method: "POST", body: "{}" });
        await openDetail(current.value.id);
        await load();
      } catch (e) {
        err.value = e.message || "error";
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head" data-v-f451a93d${_scopeId}><h2 data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.title"))}</h2>`);
            if (!unref(current)) {
              _push2(`<button class="btn" data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.new_submission"))}</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (!unref(current)) {
              _push2(`<div class="panel table-wrap" data-v-f451a93d${_scopeId}>`);
              if (unref(rows).length) {
                _push2(`<table data-v-f451a93d${_scopeId}><thead data-v-f451a93d${_scopeId}><tr data-v-f451a93d${_scopeId}><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.reference"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.applicant"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.template"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.result"))}</th></tr></thead><tbody data-v-f451a93d${_scopeId}><!--[-->`);
                ssrRenderList(unref(rows), (s) => {
                  _push2(`<tr class="clickable" data-v-f451a93d${_scopeId}><td data-v-f451a93d${_scopeId}>${ssrInterpolate(s.reference)}</td><td data-v-f451a93d${_scopeId}>${ssrInterpolate(s.applicant_name)}</td><td data-v-f451a93d${_scopeId}>${ssrInterpolate(s.template_name)}</td><td data-v-f451a93d${_scopeId}><span class="badge" data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common." + s.status))}</span></td><td data-v-f451a93d${_scopeId}><span class="${ssrRenderClass([s.result, "badge"])}" data-v-f451a93d${_scopeId}>${ssrInterpolate(s.result === "pending" ? _ctx.$t("common.pending") : s.result === "pass" ? _ctx.$t("common.pass") : _ctx.$t("common.fail"))}</span></td></tr>`);
                });
                _push2(`<!--]--></tbody></table>`);
              } else {
                _push2(`<p class="empty" data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common.empty"))}</p>`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!--[--><button class="btn secondary" data-v-f451a93d${_scopeId}>← ${ssrInterpolate(_ctx.$t("submissions.back"))}</button><div class="panel" data-v-f451a93d${_scopeId}><h3 data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(current).reference)} — ${ssrInterpolate(unref(current).applicant_name)}</h3><p class="muted" data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(current).template_name)}</p><div class="actions" data-v-f451a93d${_scopeId}><button class="btn"${ssrIncludeBooleanAttr(unref(running)) ? " disabled" : ""} data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(running) ? _ctx.$t("submissions.running") : _ctx.$t("submissions.run_audit"))}</button><button class="btn"${ssrIncludeBooleanAttr(unref(current).result !== "pass") ? " disabled" : ""}${ssrRenderAttr("title", unref(current).result !== "pass" ? _ctx.$t("submissions.blocked_submit") : "")} data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.submit_final"))}</button></div></div><div class="panel" data-v-f451a93d${_scopeId}><h3 data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.documents"))}</h3><div class="table-wrap" data-v-f451a93d${_scopeId}><table data-v-f451a93d${_scopeId}><thead data-v-f451a93d${_scopeId}><tr data-v-f451a93d${_scopeId}><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common.name"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("templates.required"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.doc_date"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common.action"))}</th></tr></thead><tbody data-v-f451a93d${_scopeId}><!--[-->`);
              ssrRenderList(unref(current).documents, (doc) => {
                _push2(`<tr data-v-f451a93d${_scopeId}><td data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && doc.item_label_ar ? doc.item_label_ar : doc.item_label)}</td><td data-v-f451a93d${_scopeId}>${ssrInterpolate(doc.required ? _ctx.$t("common.yes") : _ctx.$t("common.no"))}</td><td data-v-f451a93d${_scopeId}><span class="${ssrRenderClass([doc.has_file ? "pass" : "fail", "badge"])}" data-v-f451a93d${_scopeId}>${ssrInterpolate(doc.has_file ? _ctx.$t("submissions.uploaded") : _ctx.$t("submissions.missing"))}</span></td><td data-v-f451a93d${_scopeId}>${ssrInterpolate(doc.doc_date || "—")}</td><td data-v-f451a93d${_scopeId}><input type="file" style="display:none;" data-v-f451a93d${_scopeId}><button class="btn small" data-v-f451a93d${_scopeId}>${ssrInterpolate(doc.has_file ? _ctx.$t("submissions.replace") : _ctx.$t("submissions.upload"))}</button></td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
              if (unref(err)) {
                _push2(`<p class="error" data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(err))}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="panel" data-v-f451a93d${_scopeId}><h3 data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.latest_run"))}</h3>`);
              if (unref(current).latest_run) {
                _push2(`<!--[--><p data-v-f451a93d${_scopeId}><span class="${ssrRenderClass([unref(current).latest_run.overall_result, "badge"])}" data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(current).latest_run.overall_result === "pass" ? _ctx.$t("common.pass") : _ctx.$t("common.fail"))}</span> ${ssrInterpolate(_ctx.$t("runs.checks"))}: ${ssrInterpolate(unref(current).latest_run.checks_total)} · ${ssrInterpolate(_ctx.$t("runs.failed"))}: ${ssrInterpolate(unref(current).latest_run.checks_failed)} · ${ssrInterpolate(_ctx.$t("runs.warnings"))}: ${ssrInterpolate(unref(current).latest_run.warnings)}</p><div class="table-wrap" data-v-f451a93d${_scopeId}><table data-v-f451a93d${_scopeId}><thead data-v-f451a93d${_scopeId}><tr data-v-f451a93d${_scopeId}><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("runs.rule"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th><th data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("runs.message"))}</th></tr></thead><tbody data-v-f451a93d${_scopeId}><!--[-->`);
                ssrRenderList(unref(current).latest_run.findings, (f) => {
                  _push2(`<tr data-v-f451a93d${_scopeId}><td data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && f.item_label_ar ? f.item_label_ar : f.item_label)} · ${ssrInterpolate(f.rule)}</td><td data-v-f451a93d${_scopeId}><span class="${ssrRenderClass([f.severity === "pass" ? "pass" : f.severity === "warning" ? "warning" : "fail", "badge"])}" data-v-f451a93d${_scopeId}>${ssrInterpolate(f.severity === "pass" ? _ctx.$t("common.pass") : f.severity === "warning" ? _ctx.$t("common.warning") : _ctx.$t("common.fail"))}</span></td><td data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(locale) === "ar" && f.message_ar ? f.message_ar : f.message)}</td></tr>`);
                });
                _push2(`<!--]--></tbody></table></div><!--]-->`);
              } else {
                _push2(`<p class="empty" data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.no_run"))}</p>`);
              }
              _push2(`</div><!--]-->`);
            }
            if (unref(open)) {
              _push2(`<div class="modal-backdrop" data-v-f451a93d${_scopeId}><div class="modal" data-v-f451a93d${_scopeId}><h3 data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.new_submission"))}</h3><label data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.template"))} <select data-v-f451a93d${_scopeId}><!--[-->`);
              ssrRenderList(unref(templates), (t) => {
                _push2(`<option${ssrRenderAttr("value", t.id)} data-v-f451a93d${ssrIncludeBooleanAttr(Array.isArray(unref(form).template_id) ? ssrLooseContain(unref(form).template_id, t.id) : ssrLooseEqual(unref(form).template_id, t.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(t.name)}</option>`);
              });
              _push2(`<!--]--></select></label><label data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.applicant"))}<input${ssrRenderAttr("value", unref(form).applicant_name)} data-v-f451a93d${_scopeId}></label><label data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("submissions.notes"))}<textarea rows="2" data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(form).notes)}</textarea></label><div class="modal-actions" data-v-f451a93d${_scopeId}><button class="btn"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(saving) ? _ctx.$t("common.saving") : _ctx.$t("common.save"))}</button><button class="btn secondary" data-v-f451a93d${_scopeId}>${ssrInterpolate(_ctx.$t("common.cancel"))}</button></div>`);
              if (unref(err)) {
                _push2(`<p class="error" data-v-f451a93d${_scopeId}>${ssrInterpolate(unref(err))}</p>`);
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
                createVNode("h2", null, toDisplayString(_ctx.$t("submissions.title")), 1),
                !unref(current) ? (openBlock(), createBlock("button", {
                  key: 0,
                  class: "btn",
                  onClick: ($event) => open.value = true
                }, toDisplayString(_ctx.$t("submissions.new_submission")), 9, ["onClick"])) : createCommentVNode("", true)
              ]),
              !unref(current) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "panel table-wrap"
              }, [
                unref(rows).length ? (openBlock(), createBlock("table", { key: 0 }, [
                  createVNode("thead", null, [
                    createVNode("tr", null, [
                      createVNode("th", null, toDisplayString(_ctx.$t("submissions.reference")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("submissions.applicant")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("submissions.template")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("submissions.result")), 1)
                    ])
                  ]),
                  createVNode("tbody", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (s) => {
                      return openBlock(), createBlock("tr", {
                        key: s.id,
                        class: "clickable",
                        onClick: ($event) => openDetail(s.id)
                      }, [
                        createVNode("td", null, toDisplayString(s.reference), 1),
                        createVNode("td", null, toDisplayString(s.applicant_name), 1),
                        createVNode("td", null, toDisplayString(s.template_name), 1),
                        createVNode("td", null, [
                          createVNode("span", { class: "badge" }, toDisplayString(_ctx.$t("common." + s.status)), 1)
                        ]),
                        createVNode("td", null, [
                          createVNode("span", {
                            class: ["badge", s.result]
                          }, toDisplayString(s.result === "pending" ? _ctx.$t("common.pending") : s.result === "pass" ? _ctx.$t("common.pass") : _ctx.$t("common.fail")), 3)
                        ])
                      ], 8, ["onClick"]);
                    }), 128))
                  ])
                ])) : (openBlock(), createBlock("p", {
                  key: 1,
                  class: "empty"
                }, toDisplayString(_ctx.$t("common.empty")), 1))
              ])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                createVNode("button", {
                  class: "btn secondary",
                  onClick: ($event) => current.value = null
                }, "← " + toDisplayString(_ctx.$t("submissions.back")), 9, ["onClick"]),
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(unref(current).reference) + " — " + toDisplayString(unref(current).applicant_name), 1),
                  createVNode("p", { class: "muted" }, toDisplayString(unref(current).template_name), 1),
                  createVNode("div", { class: "actions" }, [
                    createVNode("button", {
                      class: "btn",
                      disabled: unref(running),
                      onClick: runAudit
                    }, toDisplayString(unref(running) ? _ctx.$t("submissions.running") : _ctx.$t("submissions.run_audit")), 9, ["disabled"]),
                    createVNode("button", {
                      class: "btn",
                      disabled: unref(current).result !== "pass",
                      title: unref(current).result !== "pass" ? _ctx.$t("submissions.blocked_submit") : "",
                      onClick: markSubmitted
                    }, toDisplayString(_ctx.$t("submissions.submit_final")), 9, ["disabled", "title"])
                  ])
                ]),
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("submissions.documents")), 1),
                  createVNode("div", { class: "table-wrap" }, [
                    createVNode("table", null, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, toDisplayString(_ctx.$t("common.name")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("templates.required")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("submissions.doc_date")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("common.action")), 1)
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(current).documents, (doc) => {
                          return openBlock(), createBlock("tr", {
                            key: doc.item_id
                          }, [
                            createVNode("td", null, toDisplayString(unref(locale) === "ar" && doc.item_label_ar ? doc.item_label_ar : doc.item_label), 1),
                            createVNode("td", null, toDisplayString(doc.required ? _ctx.$t("common.yes") : _ctx.$t("common.no")), 1),
                            createVNode("td", null, [
                              createVNode("span", {
                                class: ["badge", doc.has_file ? "pass" : "fail"]
                              }, toDisplayString(doc.has_file ? _ctx.$t("submissions.uploaded") : _ctx.$t("submissions.missing")), 3)
                            ]),
                            createVNode("td", null, toDisplayString(doc.doc_date || "—"), 1),
                            createVNode("td", null, [
                              createVNode("input", {
                                type: "file",
                                ref_for: true,
                                ref: (el) => unref(fileInputs)[doc.item_id] = el,
                                style: { "display": "none" },
                                onChange: (e) => onFile(doc.item_id, e)
                              }, null, 40, ["onChange"]),
                              createVNode("button", {
                                class: "btn small",
                                onClick: ($event) => unref(fileInputs)[doc.item_id]?.click()
                              }, toDisplayString(doc.has_file ? _ctx.$t("submissions.replace") : _ctx.$t("submissions.upload")), 9, ["onClick"])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  unref(err) ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "error"
                  }, toDisplayString(unref(err)), 1)) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("submissions.latest_run")), 1),
                  unref(current).latest_run ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    createVNode("p", null, [
                      createVNode("span", {
                        class: ["badge", unref(current).latest_run.overall_result]
                      }, toDisplayString(unref(current).latest_run.overall_result === "pass" ? _ctx.$t("common.pass") : _ctx.$t("common.fail")), 3),
                      createTextVNode(" " + toDisplayString(_ctx.$t("runs.checks")) + ": " + toDisplayString(unref(current).latest_run.checks_total) + " · " + toDisplayString(_ctx.$t("runs.failed")) + ": " + toDisplayString(unref(current).latest_run.checks_failed) + " · " + toDisplayString(_ctx.$t("runs.warnings")) + ": " + toDisplayString(unref(current).latest_run.warnings), 1)
                    ]),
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
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(current).latest_run.findings, (f) => {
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
                  ], 64)) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "empty"
                  }, toDisplayString(_ctx.$t("submissions.no_run")), 1))
                ])
              ], 64)),
              unref(open) ? (openBlock(), createBlock("div", {
                key: 2,
                class: "modal-backdrop",
                onClick: withModifiers(($event) => open.value = false, ["self"])
              }, [
                createVNode("div", { class: "modal" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("submissions.new_submission")), 1),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("submissions.template")) + " ", 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(form).template_id = $event
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(templates), (t) => {
                        return openBlock(), createBlock("option", {
                          key: t.id,
                          value: t.id
                        }, toDisplayString(t.name), 9, ["value"]);
                      }), 128))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(form).template_id]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("submissions.applicant")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).applicant_name = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).applicant_name]
                    ])
                  ]),
                  createVNode("label", null, [
                    createTextVNode(toDisplayString(_ctx.$t("submissions.notes")), 1),
                    withDirectives(createVNode("textarea", {
                      "onUpdate:modelValue": ($event) => unref(form).notes = $event,
                      rows: "2"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).notes]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/submissions.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const submissions = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f451a93d"]]);
export {
  submissions as default
};
//# sourceMappingURL=submissions-DrGkvHw5.js.map
