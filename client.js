/**
 * dsh-my-prompt — generated browser bundle.
 * Source: src/client/*.jsx. Rebuild with `npm run build`; do not edit by hand.
 */
window.__ModuleLoader__.load({
  id: 'dsh-my-prompt',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_react5 = __toESM(require("react"), 1);

// src/client/App.jsx
var import_react4 = __toESM(require("react"), 1);

// src/client/Icons.jsx
var import_react = __toESM(require("react"), 1);
function Svg({ size = 18, className, children }) {
  return /* @__PURE__ */ import_react.default.createElement(
    "svg",
    {
      className,
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false"
    },
    children
  );
}
function SearchIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m20 20-3.2-3.2" }));
}
function XIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m6 6 12 12M18 6 6 18" }));
}
function RefreshIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M20 11a8 8 0 0 0-14.3-4.9L4 8" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 4v4h4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 13a8 8 0 0 0 14.3 4.9L20 16" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M20 20v-4h-4" }));
}
function DownloadIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 3v12" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m7 10 5 5 5-5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 20h16" }));
}
function CopyIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "8", y: "8", width: "12", height: "12", rx: "2.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" }));
}
function CheckIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m5 12.5 4.2 4L19 6.8" }));
}
function StarIcon({ filled = false, ...props }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement(
    "path",
    {
      d: "m12 3.7 2.6 5.25 5.8.84-4.2 4.08.99 5.77L12 16.9l-5.19 2.74.99-5.77-4.2-4.08 5.8-.84L12 3.7Z",
      fill: filled ? "currentColor" : "none"
    }
  ));
}
function TagIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M3.5 11.2V5.5a2 2 0 0 1 2-2h5.7a2 2 0 0 1 1.4.6l7.4 7.4a2 2 0 0 1 0 2.8l-5.7 5.7a2 2 0 0 1-2.8 0l-7.4-7.4a2 2 0 0 1-.6-1.4Z" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "8.2", cy: "8.2", r: "1.15", fill: "currentColor", stroke: "none" }));
}
function NoteIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M5 4h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 16h-7.3l-4.2 3.5V16H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 4Z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M8 8h8M8 11.5h5" }));
}
function EyeIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M2.4 12c1-1.8 4.4-6.2 9.6-6.2s8.6 4.4 9.6 6.2c.3.6.3 1.4 0 2-1 1.8-4.4 6.2-9.6 6.2s-8.6-4.4-9.6-6.2a2.2 2.2 0 0 1 0-2Z" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "2.7" }));
}
function EyeOffIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m3 3 18 18" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M10.6 10.6a2 2 0 0 0 2.8 2.8" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9.9 5.1A9.8 9.8 0 0 1 12 4.8c5.2 0 8.6 4.4 9.6 6.2.3.6.3 1.4 0 2-.4.8-1.3 2.1-2.6 3.3" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M6.6 6.7C4.8 8 3.5 9.8 2.4 11c-.3.6-.3 1.4 0 2 1 1.8 4.4 6.2 9.6 6.2 1.4 0 2.7-.3 3.9-.8" }));
}
function ExternalIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M13 5h6v6" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M19 5 10.5 13.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M18 14.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.5" }));
}
function FolderIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M3.5 7.5A2.5 2.5 0 0 1 6 5h3.2l2 2.2H18A2.5 2.5 0 0 1 20.5 9.7v7.8A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5v-10Z" }));
}
function AlertIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 3.8 21 19.5H3L12 3.8Z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 9.5v4.3" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "16.7", r: ".85", fill: "currentColor", stroke: "none" }));
}
function InboxIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 13.5 6.2 5.8A2.5 2.5 0 0 1 8.6 4h6.8a2.5 2.5 0 0 1 2.4 1.8L20 13.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 13.5v3.3A2.2 2.2 0 0 0 6.2 19h11.6a2.2 2.2 0 0 0 2.2-2.2v-3.3h-5.2a2.9 2.9 0 0 1-5.6 0H4Z" }));
}
function ClockIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "8.5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 7.5V12l3 2" }));
}
function SparkIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M19 15.5 19.6 18l2.4.6-2.4.7-.6 2.2-.7-2.2-2.3-.7 2.3-.6.7-2.5Z" }));
}
function PanelIcon({ size = 22 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "4", y: "3.5", width: "16", height: "17", rx: "3.2" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M8 7.6h4.5M8 11.2h8M8 14.8h8M8 18.2h5", opacity: ".9" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M14.8 7.1c.9.2 1.5.9 1.6 1.9", opacity: ".7" }));
}

// src/client/HiddenManager.jsx
var import_react2 = __toESM(require("react"), 1);

// src/client/api.js
var API = "/dsh-my-prompt/api";
function queryParams(filters = {}, page = 1, pageSize = 40) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.sessionId) params.set("sessionId", filters.sessionId);
  if (filters.workspace) params.set("workspace", filters.workspace);
  if (filters.tag) params.set("tag", filters.tag);
  if (filters.days && Number(filters.days) > 0) params.set("days", String(filters.days));
  if (filters.favoriteOnly) params.set("favorite", "1");
  if (filters.sort) params.set("sort", filters.sort);
  params.set("page", String(page));
  params.set("pageSize", String(pageSize));
  return params;
}
async function parseError(response) {
  try {
    const payload = await response.json();
    if (payload?.error?.message) return new Error(payload.error.message);
  } catch {
  }
  return new Error(`Request failed with HTTP ${response.status}`);
}
async function requestJson(url, init) {
  const response = await fetch(url, { credentials: "same-origin", ...init });
  if (!response.ok) throw await parseError(response);
  const payload = await response.json();
  if (!payload || payload.ok !== true) {
    throw new Error(payload?.error?.message || "Unexpected response from the prompt archive service.");
  }
  return payload.data;
}
async function apiGetState(filters, page, pageSize, signal) {
  const params = queryParams(filters, page, pageSize);
  return requestJson(`${API}/state?${params.toString()}`, { signal });
}
async function apiUpdateAnnotation(id, patch) {
  return requestJson(`${API}/annotation`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id, ...patch })
  });
}
async function apiHiddenSession(sessionId, hidden) {
  return requestJson(`${API}/hidden-session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ sessionId, hidden })
  });
}
async function apiGetHidden() {
  return requestJson(`${API}/hidden`);
}
async function apiRefresh() {
  return requestJson(`${API}/refresh`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}"
  });
}
async function apiExport(filters, format) {
  const params = queryParams(filters, 1, 100);
  params.set("format", format);
  const response = await fetch(`${API}/export?${params.toString()}`, { credentials: "same-origin" });
  if (!response.ok) throw await parseError(response);
  return await response.text();
}

// src/client/utils.js
function formatFullTime(ms) {
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return new Intl.DateTimeFormat(void 0, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}
function formatRelative(ms, t, now = Date.now()) {
  const time = Number(ms);
  if (!Number.isFinite(time) || time <= 0) return "";
  const diff = Math.max(0, now - time);
  if (diff < 6e4) return t("justNow");
  const minutes = Math.floor(diff / 6e4);
  if (minutes < 60) return t("minutesAgo").replace("{n}", String(minutes));
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t("hoursAgo").replace("{n}", String(hours));
  const days = Math.floor(hours / 24);
  if (days < 30) return t("daysAgo").replace("{n}", String(days));
  const date = new Date(time);
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function shortWorkspace(path, t) {
  if (typeof path !== "string" || path.trim() === "") return t("noWorkspace");
  const parts = path.replace(/[\\/]+$/, "").split(/[\\/]/).filter(Boolean);
  return parts[parts.length - 1] || path;
}
function shortcutLabel() {
  try {
    return /Mac|iPhone|iPad/i.test(navigator.platform || "") ? "⌘ K" : "Ctrl K";
  } catch {
    return "Ctrl K";
  }
}
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function splitHighlight(text, terms) {
  const source = typeof text === "string" ? text : "";
  const clean = Array.isArray(terms) ? terms.filter((term) => typeof term === "string" && term.length > 0) : [];
  if (clean.length === 0 || source.length === 0) return [{ text: source, hit: false }];
  const sorted = [...new Set(clean)].sort((a, b) => b.length - a.length);
  const matcher = new RegExp(`(${sorted.map(escapeRegExp).join("|")})`, "gi");
  const parts = [];
  let last = 0;
  source.replace(matcher, (match, _group, offset) => {
    if (offset > last) parts.push({ text: source.slice(last, offset), hit: false });
    parts.push({ text: match, hit: true });
    last = offset + match.length;
    return match;
  });
  if (last < source.length) parts.push({ text: source.slice(last), hit: false });
  return parts.length > 0 ? parts : [{ text: source, hit: false }];
}
async function copyText(text) {
  if (typeof text !== "string" || text.length === 0) throw new Error("empty");
  let clipboardError = null;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      clipboardError = error;
    }
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    area.style.top = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    const selection = document.getSelection();
    const previous = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
    area.focus({ preventScroll: true });
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    area.remove();
    if (previous && selection) {
      selection.removeAllRanges();
      selection.addRange(previous);
    }
    if (!ok) throw new Error("execCommand copy returned false");
  } catch (fallbackError) {
    throw clipboardError ?? fallbackError;
  }
}
function downloadText(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function fileTimestamp(date = /* @__PURE__ */ new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
}
function isEditableTarget(target) {
  if (!target || typeof target !== "object") return false;
  const tag = String(target.tagName || "").toUpperCase();
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable === true;
}

// src/client/HiddenManager.jsx
function HiddenManager({
  t,
  open,
  onClose,
  reloadKey,
  storageAvailable,
  onUnhidePrompt,
  onUnhideSession
}) {
  const [data, setData] = (0, import_react2.useState)(null);
  const [loading, setLoading] = (0, import_react2.useState)(false);
  const [error, setError] = (0, import_react2.useState)("");
  const [retryKey, setRetryKey] = (0, import_react2.useState)(0);
  (0, import_react2.useEffect)(() => {
    if (!open) return void 0;
    let active = true;
    setLoading(true);
    setError("");
    apiGetHidden().then((result) => {
      if (active) setData(result);
    }).catch((loadError) => {
      if (active) setError(loadError?.message || t("hiddenLoadFailed"));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [open, reloadKey, retryKey, t]);
  (0, import_react2.useEffect)(() => {
    if (!open) return void 0;
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  const sessions = data?.sessions || [];
  const prompts = data?.prompts || [];
  const empty = data !== null && sessions.length === 0 && prompts.length === 0;
  return /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: "mp-modal-backdrop",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) onClose();
      }
    },
    /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-modal", role: "dialog", "aria-modal": "true", "aria-label": t("hiddenManagerTitle") }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-modal-head" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-modal-head-main" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-modal-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react2.default.createElement(EyeOffIcon, { size: 22 })), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("h2", { className: "mp-modal-title" }, t("hiddenManagerTitle")), /* @__PURE__ */ import_react2.default.createElement("p", { className: "mp-modal-subtitle" }, t("hiddenManagerSubtitle")))), /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        type: "button",
        className: "mp-btn mp-btn-ghost",
        onClick: onClose,
        "aria-label": t("close"),
        title: t("close")
      },
      /* @__PURE__ */ import_react2.default.createElement(XIcon, { size: 17 })
    )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-modal-body" }, loading && data === null ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-muted" }, t("loading")) : null, error !== "" ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-banner mp-banner-error", role: "alert" }, /* @__PURE__ */ import_react2.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("strong", null, t("hiddenLoadFailed")), /* @__PURE__ */ import_react2.default.createElement("p", null, error)), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setRetryKey((key) => key + 1) }, t("retry"))) : null, empty ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-empty" }, /* @__PURE__ */ import_react2.default.createElement(EyeIcon, { size: 22 }), /* @__PURE__ */ import_react2.default.createElement("span", null, t("hiddenEmpty"))) : null, sessions.length > 0 ? /* @__PURE__ */ import_react2.default.createElement("section", { className: "mp-hidden-section" }, /* @__PURE__ */ import_react2.default.createElement("h3", { className: "mp-hidden-section-title" }, /* @__PURE__ */ import_react2.default.createElement("span", null, t("hiddenSessionsTitle")), /* @__PURE__ */ import_react2.default.createElement("span", { className: "mp-count-badge" }, sessions.length)), /* @__PURE__ */ import_react2.default.createElement("ul", { className: "mp-hidden-list" }, sessions.map((session) => /* @__PURE__ */ import_react2.default.createElement("li", { className: "mp-hidden-row", key: session.id }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-row-main" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-title" }, session.title || t("untitledSession")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-meta" }, /* @__PURE__ */ import_react2.default.createElement("span", null, shortWorkspace(session.cwd, t)), /* @__PURE__ */ import_react2.default.createElement("span", { "aria-hidden": "true" }, "·"), /* @__PURE__ */ import_react2.default.createElement("span", null, t("hiddenSessionPromptCount").replace("{n}", String(session.promptCount))), session.hiddenAt ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("span", { "aria-hidden": "true" }, "·"), /* @__PURE__ */ import_react2.default.createElement("span", null, formatRelative(session.hiddenAt, t))) : null)), /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        type: "button",
        className: "mp-btn",
        disabled: !storageAvailable,
        onClick: () => void onUnhideSession(session.id)
      },
      /* @__PURE__ */ import_react2.default.createElement(EyeIcon, { size: 15 }),
      /* @__PURE__ */ import_react2.default.createElement("span", null, t("unhideSession"))
    ))))) : null, prompts.length > 0 ? /* @__PURE__ */ import_react2.default.createElement("section", { className: "mp-hidden-section" }, /* @__PURE__ */ import_react2.default.createElement("h3", { className: "mp-hidden-section-title" }, /* @__PURE__ */ import_react2.default.createElement("span", null, t("hiddenPromptsTitle")), /* @__PURE__ */ import_react2.default.createElement("span", { className: "mp-count-badge" }, prompts.length)), /* @__PURE__ */ import_react2.default.createElement("ul", { className: "mp-hidden-list" }, prompts.map((prompt) => /* @__PURE__ */ import_react2.default.createElement("li", { className: "mp-hidden-row", key: prompt.id }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-row-main" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-prompt-text" }, prompt.text || t("noText")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-meta" }, /* @__PURE__ */ import_react2.default.createElement("span", null, prompt.sessionTitle || t("untitledSession")), /* @__PURE__ */ import_react2.default.createElement("span", { "aria-hidden": "true" }, "·"), /* @__PURE__ */ import_react2.default.createElement("span", null, formatRelative(prompt.time, t))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-badges" }, prompt.hiddenBy?.prompt ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "mp-hidden-badge" }, t("hiddenByPrompt")) : null, prompt.hiddenBy?.session ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "mp-hidden-badge" }, t("hiddenBySession")) : null)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mp-hidden-row-actions" }, prompt.hiddenBy?.prompt ? /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        type: "button",
        className: "mp-btn",
        disabled: !storageAvailable,
        onClick: () => void onUnhidePrompt(prompt.id)
      },
      /* @__PURE__ */ import_react2.default.createElement(EyeIcon, { size: 15 }),
      /* @__PURE__ */ import_react2.default.createElement("span", null, t("unhidePrompt"))
    ) : null, prompt.hiddenBy?.session ? /* @__PURE__ */ import_react2.default.createElement("span", { className: "mp-hidden-hint" }, t("hiddenBySessionHint")) : null))))) : null))
  );
}

// src/client/PromptCard.jsx
var import_react3 = __toESM(require("react"), 1);
var EMPTY_ANNOTATION = { favorite: false, tags: [], note: "" };
function HighlightedText({ text, terms }) {
  const parts = (0, import_react3.useMemo)(() => splitHighlight(text, terms), [text, terms]);
  return parts.map((part, index) => part.hit ? /* @__PURE__ */ import_react3.default.createElement("mark", { key: index, className: "mp-mark" }, part.text) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, { key: index }, part.text));
}
function PromptCard({
  item,
  t,
  terms,
  copied,
  storageAvailable,
  onCopy,
  onPatch,
  onHide,
  onOpen,
  onTagClick
}) {
  const annotation = item.annotation || EMPTY_ANNOTATION;
  const tags = Array.isArray(annotation.tags) ? annotation.tags : [];
  const [expanded, setExpanded] = (0, import_react3.useState)(false);
  const [tagsOpen, setTagsOpen] = (0, import_react3.useState)(false);
  const [tagInput, setTagInput] = (0, import_react3.useState)("");
  const [tagError, setTagError] = (0, import_react3.useState)("");
  const [noteOpen, setNoteOpen] = (0, import_react3.useState)(false);
  const [noteDraft, setNoteDraft] = (0, import_react3.useState)(annotation.note || "");
  const [busy, setBusy] = (0, import_react3.useState)("");
  (0, import_react3.useEffect)(() => {
    if (!noteOpen) setNoteDraft(annotation.note || "");
  }, [annotation.note, noteOpen]);
  const hasText = item.text.length > 0;
  const isLong = item.text.length > 320 || item.text.split("\n").length > 4;
  const favorite = annotation.favorite === true;
  async function addTag() {
    if (busy === "tag") return;
    const raw = tagInput.trim().replace(/^#+/, "").replace(/\s+/g, " ");
    if (!raw) return;
    if (raw.length > 30) {
      setTagError(t("tagTooLong"));
      return;
    }
    if (tags.length >= 12) {
      setTagError(t("tagLimit"));
      return;
    }
    if (tags.some((tag) => tag.toLowerCase() === raw.toLowerCase())) {
      setTagInput("");
      setTagError("");
      return;
    }
    setTagError("");
    setBusy("tag");
    const ok = await onPatch(item, { tags: [...tags, raw] });
    setBusy("");
    if (ok) setTagInput("");
  }
  async function removeTag(tag) {
    if (busy === "tag") return;
    setBusy("tag");
    await onPatch(item, { tags: tags.filter((value) => value !== tag) });
    setBusy("");
  }
  async function saveNote() {
    if (busy === "note") return;
    setBusy("note");
    const ok = await onPatch(item, { note: noteDraft });
    setBusy("");
    if (ok) setNoteOpen(false);
  }
  function toggleTags() {
    setTagsOpen((open) => !open);
    setTagError("");
  }
  function toggleNote() {
    if (!noteOpen) setNoteDraft(annotation.note || "");
    setNoteOpen((open) => !open);
  }
  function cancelNote() {
    setNoteDraft(annotation.note || "");
    setNoteOpen(false);
  }
  const sessionTitle = item.sessionTitle || t("untitledSession");
  return /* @__PURE__ */ import_react3.default.createElement("article", { className: "mp-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-head" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-meta" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-seq" }, "#", item.promptIndex), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-meta-time", title: formatFullTime(item.time) }, /* @__PURE__ */ import_react3.default.createElement(ClockIcon, { size: 13 }), formatRelative(item.time, t)), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-meta-sep", "aria-hidden": "true" }, "·"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-session-tag", title: item.cwd ? `${sessionTitle} — ${item.cwd}` : sessionTitle }, sessionTitle), item.cwd ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-card-workspace", title: item.cwd }, shortWorkspace(item.cwd, t)) : null), item.attachments > 0 ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-attach" }, t("attachmentCount").replace("{n}", String(item.attachments))) : null), /* @__PURE__ */ import_react3.default.createElement("div", { className: `mp-prompt-text ${expanded ? "is-expanded" : isLong ? "is-collapsed" : ""}` }, hasText ? /* @__PURE__ */ import_react3.default.createElement(HighlightedText, { text: item.text, terms }) : /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-muted" }, t("noText"))), isLong ? /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-expand",
      onClick: () => setExpanded((value) => !value),
      "aria-expanded": expanded
    },
    expanded ? t("collapse") : t("expand")
  ) : null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-actions" }, /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-btn mp-btn-primary${copied ? " is-copied" : ""}`,
      onClick: () => onCopy(item),
      disabled: !hasText,
      title: hasText ? t("copy") : t("noTextToCopy")
    },
    copied ? /* @__PURE__ */ import_react3.default.createElement(CheckIcon, { size: 16 }) : /* @__PURE__ */ import_react3.default.createElement(CopyIcon, { size: 16 }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, copied ? t("copied") : t("copy"))
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-btn${favorite ? " is-favorite" : ""}`,
      disabled: !storageAvailable,
      "aria-pressed": favorite,
      "aria-label": favorite ? t("removeFavorite") : t("addFavorite"),
      title: storageAvailable ? favorite ? t("removeFavorite") : t("addFavorite") : t("storageUnavailableTitle"),
      onClick: () => onPatch(item, { favorite: !favorite })
    },
    /* @__PURE__ */ import_react3.default.createElement(StarIcon, { size: 16, filled: favorite }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, favorite ? t("favorited") : t("favorite"))
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-btn${tagsOpen ? " is-active" : ""}`,
      disabled: !storageAvailable,
      "aria-expanded": tagsOpen,
      title: storageAvailable ? t("tags") : t("storageUnavailableTitle"),
      onClick: toggleTags
    },
    /* @__PURE__ */ import_react3.default.createElement(TagIcon, { size: 16 }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, t("tags")),
    tags.length > 0 ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-btn-count" }, tags.length) : null
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-btn${noteOpen ? " is-active" : ""}`,
      disabled: !storageAvailable,
      "aria-expanded": noteOpen,
      title: storageAvailable ? t("note") : t("storageUnavailableTitle"),
      onClick: toggleNote
    },
    /* @__PURE__ */ import_react3.default.createElement(NoteIcon, { size: 16 }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, t("note"))
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      disabled: !storageAvailable,
      title: storageAvailable ? t("hidePrompt") : t("storageUnavailableTitle"),
      onClick: () => onHide(item)
    },
    /* @__PURE__ */ import_react3.default.createElement(EyeOffIcon, { size: 16 }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, t("hidePrompt"))
  ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-spacer" }), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "mp-btn mp-btn-ghost", onClick: () => onOpen(item) }, /* @__PURE__ */ import_react3.default.createElement(ExternalIcon, { size: 16 }), /* @__PURE__ */ import_react3.default.createElement("span", null, t("openSession")))), tags.length > 0 && !tagsOpen ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-tags" }, tags.map((tag) => /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      key: tag,
      type: "button",
      className: "mp-tag",
      title: t("filterByTag").replace("{tag}", tag),
      onClick: () => onTagClick(tag)
    },
    tag
  ))) : null, tagsOpen ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-editor mp-tag-editor" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-editor-label" }, t("tags")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-tag-list" }, tags.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-muted" }, t("tagsEmpty")) : tags.map((tag) => /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-tag mp-tag-editable", key: tag }, tag, /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-tag-remove",
      "aria-label": `${t("removeTag")}: ${tag}`,
      title: t("removeTag"),
      disabled: busy === "tag",
      onClick: () => removeTag(tag)
    },
    /* @__PURE__ */ import_react3.default.createElement(XIcon, { size: 12 })
  )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-tag-add-row" }, /* @__PURE__ */ import_react3.default.createElement(
    "input",
    {
      className: "mp-input",
      value: tagInput,
      onChange: (event) => {
        setTagInput(event.target.value);
        setTagError("");
      },
      onKeyDown: (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          void addTag();
        }
      },
      placeholder: t("tagInputPlaceholder"),
      maxLength: 30,
      disabled: busy === "tag",
      "aria-label": t("tagInputPlaceholder")
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn",
      onClick: () => void addTag(),
      disabled: busy === "tag" || tagInput.trim() === ""
    },
    t("addTag")
  )), tagError ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-error-text", role: "alert" }, tagError) : null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-hint" }, t("tagEditorHint"))) : null, noteOpen ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-editor mp-note-editor" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "mp-editor-label", htmlFor: `mp-note-${item.id}` }, t("noteLabel")), /* @__PURE__ */ import_react3.default.createElement(
    "textarea",
    {
      id: `mp-note-${item.id}`,
      className: "mp-textarea",
      value: noteDraft,
      onChange: (event) => setNoteDraft(event.target.value),
      placeholder: t("notePlaceholder"),
      rows: 3,
      maxLength: 4e3,
      disabled: busy === "note"
    }
  ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-editor-actions" }, /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-primary",
      onClick: () => void saveNote(),
      disabled: busy === "note"
    },
    busy === "note" ? t("saving") : t("save")
  ), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "mp-btn", onClick: cancelNote, disabled: busy === "note" }, t("cancel")), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-char-count" }, noteDraft.length, "/4000"))) : null, annotation.note && !noteOpen ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-note" }, /* @__PURE__ */ import_react3.default.createElement(NoteIcon, { size: 15 }), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-note-label" }, t("noteLabel")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-note-text" }, annotation.note))) : null);
}

// src/client/styles.js
var CSS = `
.mp-page {
  height: 100%;
  overflow-y: auto;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  color-scheme: inherit;
}
.mp-page *, .mp-page *::before, .mp-page *::after { box-sizing: border-box; }
.mp-page button, .mp-page input, .mp-page select, .mp-page textarea { font-family: inherit; }
.mp-page button { -webkit-tap-highlight-color: transparent; }
.mp-page button:focus-visible,
.mp-page summary:focus-visible,
.mp-page input:focus-visible,
.mp-page select:focus-visible,
.mp-page textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.mp-page input:focus, .mp-page select:focus, .mp-page textarea:focus { outline: none; }
.mp-page input:focus-visible, .mp-page select:focus-visible, .mp-page textarea:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.mp-page input[type="search"]::-webkit-search-cancel-button { display: none; }
.mp-page option { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); }
.mp-shell {
  max-width: 1320px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.mp-sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
.mp-muted { color: var(--dsw-alias-label-secondary); }

.mp-hero {
  display: flex; justify-content: space-between; align-items: center;
  gap: 18px; flex-wrap: wrap;
  padding: 20px 22px;
  border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: linear-gradient(135deg, var(--dsw-alias-bg-layer-1), var(--dsw-alias-bg-layer-2));
}
.mp-hero-main { display: flex; align-items: center; gap: 14px; min-width: 0; }
.mp-hero-icon {
  flex: none; width: 52px; height: 52px; display: grid; place-items: center;
  border-radius: 15px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-brand-primary);
}
.mp-hero-copy { min-width: 0; }
.mp-title { margin: 0; font-size: 24px; line-height: 1.3; font-weight: 680; letter-spacing: -0.01em; }
.mp-subtitle { margin: 5px 0 0; font-size: 13px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.mp-hero-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.mp-stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 11px; }
.mp-stat {
  display: flex; align-items: baseline; justify-content: space-between; gap: 8px;
  padding: 11px 15px; border-radius: 13px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.mp-stat-button { font: inherit; color: inherit; text-align: left; cursor: pointer; appearance: none; transition: border-color .14s ease, background-color .14s ease; }
.mp-stat-button:hover { border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
.mp-stat-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-stat-value { font-size: 22px; line-height: 1.1; font-weight: 680; font-variant-numeric: tabular-nums; }

.mp-toolbar {
  position: sticky; top: 0; z-index: 20;
  display: flex; flex-direction: column; gap: 10px;
  padding: 10px 0 11px;
  margin: -10px 0 -3px;
  background: var(--dsw-alias-bg-base);
}
.mp-search-row { display: flex; align-items: center; gap: 9px; }
.mp-search-wrap {
  flex: 1; min-width: 0; height: 42px; display: flex; align-items: center; gap: 8px;
  padding: 0 11px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color .14s ease;
}
.mp-search-wrap:focus-within { border-color: var(--dsw-alias-brand-primary); }
.mp-search-icon { flex: none; color: var(--dsw-alias-label-secondary); }
.mp-search-input {
  flex: 1; min-width: 0; height: 100%; border: none !important; outline: none !important;
  background: transparent; color: var(--dsw-alias-label-primary); font-size: 14px;
}
.mp-search-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: .9; }
.mp-search-clear {
  flex: none; width: 25px; height: 25px; display: grid; place-items: center;
  border: none; background: transparent; color: var(--dsw-alias-label-secondary);
  border-radius: 7px; cursor: pointer;
}
.mp-search-clear:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.mp-kbd {
  flex: none; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px; line-height: 1.3; color: var(--dsw-alias-label-secondary);
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
  background: var(--dsw-alias-bg-base); padding: 2px 6px; white-space: nowrap;
}
.mp-sort { display: flex; align-items: center; }
.mp-select {
  min-height: 34px; max-width: 230px; border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  background-color: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px; line-height: 1.3; padding: 6px 8px;
  cursor: pointer;
}
.mp-select:hover { border-color: var(--dsw-alias-border-l2); }
.mp-select-wide { max-width: 260px; }
.mp-filter-row { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
.mp-chip {
  display: inline-flex; align-items: center; gap: 6px; min-height: 34px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  padding: 5px 12px; font-size: 12.5px; cursor: pointer;
  transition: border-color .14s ease, color .14s ease, background-color .14s ease;
}
.mp-chip:hover { border-color: var(--dsw-alias-border-l2); }
.mp-chip.is-active { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-base); }
.mp-link-btn {
  border: none; background: transparent; color: var(--dsw-alias-brand-primary);
  font-size: 12.5px; padding: 4px 6px; border-radius: 6px; cursor: pointer;
}
.mp-link-btn:hover { background: var(--dsw-alias-bg-layer-2); }

.mp-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 32px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  padding: 5px 10px; font-size: 12px; line-height: 1.25; cursor: pointer;
  white-space: nowrap; text-decoration: none;
  transition: background-color .14s ease, border-color .14s ease, color .14s ease;
}
.mp-btn:hover { border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
.mp-btn:disabled { opacity: .48; cursor: not-allowed; }
.mp-btn-primary { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); font-weight: 650; }
.mp-btn-primary:hover { background: var(--dsw-alias-bg-layer-2); border-color: var(--dsw-alias-brand-primary); }
.mp-btn-primary.is-copied { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }
.mp-btn.is-active { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.mp-btn.is-favorite { color: var(--dsw-alias-state-warn-primary); }
.mp-btn-ghost { background: transparent; }
.mp-btn-count {
  min-width: 16px; text-align: center; font-size: 10px; font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2);
  border-radius: 999px; padding: 1px 5px;
}
.mp-spacer { flex: 1; min-width: 6px; }

.mp-export { position: relative; }
.mp-export > summary { list-style: none; }
.mp-export > summary::-webkit-details-marker { display: none; }
.mp-export-menu {
  position: absolute; right: 0; top: calc(100% + 6px); z-index: 30;
  min-width: 176px; display: flex; flex-direction: column; gap: 2px;
  padding: 5px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
}
.mp-export-item {
  border: none; background: transparent; color: var(--dsw-alias-label-primary);
  text-align: left; padding: 7px 9px; border-radius: 7px; font-size: 12px; cursor: pointer;
  white-space: nowrap;
}
.mp-export-item:hover { background: var(--dsw-alias-bg-layer-2); }

.mp-banner {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 10px 12px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 12px; line-height: 1.55;
}
.mp-banner > div { flex: 1; min-width: 0; }
.mp-banner > svg { flex: none; margin-top: 1px; }
.mp-banner strong { display: block; margin-bottom: 2px; font-size: 12px; }
.mp-banner p { margin: 0; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.mp-banner-warn { border-color: var(--dsw-alias-state-warn-primary); }
.mp-banner-warn > svg { color: var(--dsw-alias-state-warn-primary); }
.mp-banner-error { border-color: var(--dsw-alias-state-error-primary); }
.mp-banner-error > svg { color: var(--dsw-alias-state-error-primary); }
.mp-banner .mp-btn { flex: none; }

.mp-layout { display: grid; grid-template-columns: 276px minmax(0, 1fr); gap: 18px; align-items: start; }
.mp-sessions {
  position: sticky; top: 106px;
  max-height: calc(100vh - 128px); overflow-y: auto;
  display: flex; flex-direction: column;
  padding: 9px; border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.mp-panel-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 4px 8px 9px; font-size: 11px; font-weight: 650;
  letter-spacing: .06em; text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
}
.mp-panel-hint { font-size: 10px; font-weight: 400; letter-spacing: 0; text-transform: none; white-space: nowrap; }
.mp-session-list { display: flex; flex-direction: column; gap: 3px; }
.mp-session-item {
  width: 100%; display: flex; align-items: center; gap: 9px;
  padding: 9px 9px; text-align: left; cursor: pointer;
  border-radius: 10px; border: 1px solid transparent;
  background: transparent; color: var(--dsw-alias-label-primary);
  transition: background-color .14s ease, border-color .14s ease;
}
.mp-session-item:hover { background: var(--dsw-alias-bg-layer-2); }
.mp-session-item.is-active { background: var(--dsw-alias-bg-base); border-color: var(--dsw-alias-brand-primary); }
.mp-session-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.mp-session-title { font-size: 13px; font-weight: 600; line-height: 1.35; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mp-session-meta { font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mp-count-badge {
  flex: none; min-width: 25px; text-align: center; padding: 2px 7px;
  border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
  font-size: 11px; line-height: 1.45; font-variant-numeric: tabular-nums;
}
.mp-session-item.is-active .mp-count-badge { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.mp-side-empty { font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); padding: 12px 9px; }

.mp-main { min-width: 0; display: flex; flex-direction: column; gap: 11px; }
.mp-main-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap; padding: 2px 1px 0; }
.mp-main-head-side { display: flex; align-items: center; justify-content: flex-end; gap: 10px; flex-wrap: wrap; }
.mp-main-heading { min-width: 0; }
.mp-kicker { margin-bottom: 4px; font-size: 11px; letter-spacing: .07em; text-transform: uppercase; color: var(--dsw-alias-label-secondary); }
.mp-main-title { margin: 0; font-size: 19px; line-height: 1.35; font-weight: 660; overflow-wrap: anywhere; }
.mp-workspace { display: flex; align-items: center; gap: 5px; margin-top: 5px; font-size: 12px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.mp-workspace svg { flex: none; }
.mp-result-meta { display: flex; align-items: center; gap: 7px; font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.mp-loading-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--dsw-alias-brand-primary); animation: mp-pulse 1s ease-in-out infinite; }

.mp-card-list { display: flex; flex-direction: column; gap: 11px; transition: opacity .15s ease; }
.mp-card-list.is-refreshing { opacity: .76; }
.mp-card {
  display: flex; flex-direction: column; gap: 9px;
  padding: 14px 16px 12px; border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color .14s ease;
}
.mp-card:hover { border-color: var(--dsw-alias-border-l2); }
.mp-card-head { display: flex; justify-content: space-between; align-items: center; gap: 9px; flex-wrap: wrap; }
.mp-card-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; min-width: 0; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-seq {
  padding: 1px 6px; border-radius: 6px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font-size: 11px; font-weight: 600; line-height: 1.5; font-variant-numeric: tabular-nums;
}
.mp-meta-time { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
.mp-meta-sep { opacity: .5; }
.mp-session-tag { color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 260px; }
.mp-card-workspace { padding-left: 7px; border-left: 1px solid var(--dsw-alias-border-l1); font-size: 11px; white-space: nowrap; }
.mp-attach { padding: 2px 8px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.mp-prompt-text {
  font-size: 14px; line-height: 1.68; white-space: pre-wrap;
  overflow-wrap: anywhere; word-break: break-word;
  color: var(--dsw-alias-label-primary);
}
.mp-prompt-text.is-collapsed { max-height: 6.85em; overflow: hidden; }
.mp-mark {
  padding: 0 1px 1px; border-radius: 3px;
  border-bottom: 1.5px solid var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary);
}
.mp-expand { align-self: flex-start; border: none; background: transparent; color: var(--dsw-alias-brand-primary); padding: 0 2px; border-radius: 4px; font-size: 12px; font-weight: 600; cursor: pointer; }
.mp-expand:hover { text-decoration: underline; }
.mp-card-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; padding-top: 1px; }
.mp-card-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.mp-tag {
  display: inline-flex; align-items: center; gap: 3px; max-width: 100%;
  padding: 2px 9px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
  font-size: 11px; line-height: 1.55; overflow-wrap: anywhere;
}
button.mp-tag { cursor: pointer; }
button.mp-tag:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.mp-tag-editable { cursor: default; padding-right: 4px; }
.mp-tag-remove {
  display: inline-flex; align-items: center; justify-content: center;
  width: 18px; height: 18px; border: none; border-radius: 50%;
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer;
}
.mp-tag-remove:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.mp-editor {
  display: flex; flex-direction: column; gap: 8px;
  padding: 10px 11px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
}
.mp-editor-label { font-size: 11px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
.mp-tag-list { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.mp-tag-add-row { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.mp-input {
  flex: 1; min-width: 170px; height: 32px; padding: 5px 9px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font-size: 12px; line-height: 1.4;
}
.mp-input::placeholder, .mp-textarea::placeholder { color: var(--dsw-alias-label-secondary); }
.mp-input:focus, .mp-textarea:focus { border-color: var(--dsw-alias-brand-primary); }
.mp-textarea {
  width: 100%; min-height: 78px; resize: vertical; padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 1.55;
}
.mp-editor-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.mp-char-count { margin-left: auto; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-hint { font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.mp-error-text { font-size: 12px; line-height: 1.45; color: var(--dsw-alias-state-error-primary); }
.mp-note {
  display: flex; align-items: flex-start; gap: 8px;
  padding: 2px 0 2px 10px; border-left: 2px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
}
.mp-note > svg { flex: none; margin-top: 2px; }
.mp-note > div { min-width: 0; }
.mp-note-label { margin-bottom: 2px; font-size: 11px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
.mp-note-text { font-size: 13px; line-height: 1.55; color: var(--dsw-alias-label-primary); white-space: pre-wrap; overflow-wrap: anywhere; }

.mp-empty {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  padding: 42px 22px; text-align: center; border-radius: 16px;
  border: 1px dashed var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
}
.mp-empty-icon {
  width: 50px; height: 50px; display: grid; place-items: center;
  border-radius: 16px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-brand-primary);
}
.mp-empty-title { margin: 3px 0 0; font-size: 16px; line-height: 1.4; font-weight: 650; }
.mp-empty-body { margin: 0 0 6px; max-width: 540px; font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-secondary); }

.mp-skeletons { display: flex; flex-direction: column; gap: 11px; }
.mp-skeleton-card { display: flex; flex-direction: column; gap: 9px; padding: 16px; border-radius: 16px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); }
.mp-skeleton-line { height: 11px; border-radius: 6px; background: var(--dsw-alias-bg-layer-2); animation: mp-pulse 1.25s ease-in-out infinite; }
.mp-skeleton-meta { width: 32%; height: 9px; }
.mp-skeleton-wide { width: 94%; }
.mp-skeleton-mid { width: 78%; }
.mp-skeleton-short { width: 42%; }
.mp-load-more-wrap { display: flex; justify-content: center; padding: 4px 0; }
.mp-load-more { min-width: 150px; }
.mp-end { padding: 7px 0 1px; text-align: center; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-footer { padding: 2px 8px 6px; text-align: center; font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }

.mp-toast {
  position: fixed; left: 50%; bottom: 26px; z-index: 100;
  transform: translateX(-50%);
  display: flex; align-items: center; gap: 8px;
  max-width: min(90vw, 560px); padding: 10px 14px;
  border-radius: 12px; border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 1.4;
}
.mp-toast svg { flex: none; }
.mp-toast-success svg { color: var(--dsw-alias-state-success-primary); }
.mp-toast-error svg { color: var(--dsw-alias-state-error-primary); }
.mp-toast-action {
  flex: none; margin-left: 4px; padding: 3px 10px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-brand-primary);
  font-size: 12px; font-weight: 600; cursor: pointer;
}
.mp-toast-action:hover { border-color: var(--dsw-alias-brand-primary); }

.mp-modal-backdrop {
  position: fixed; inset: 0; z-index: 120; padding: 22px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(15, 23, 42, .42);
}
.mp-modal {
  width: min(820px, 100%); max-height: min(86vh, 820px);
  display: flex; flex-direction: column; overflow: hidden;
  border-radius: 18px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: 0 24px 60px rgba(0, 0, 0, .22);
}
.mp-modal-head {
  display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;
  padding: 18px 20px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.mp-modal-head-main { display: flex; gap: 12px; align-items: flex-start; min-width: 0; }
.mp-modal-icon {
  flex: none; width: 42px; height: 42px; display: grid; place-items: center;
  border-radius: 12px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-brand-primary);
}
.mp-modal-title { margin: 0; font-size: 18px; line-height: 1.3; font-weight: 680; }
.mp-modal-subtitle { margin: 4px 0 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.mp-modal-body { overflow-y: auto; padding: 14px 20px 20px; display: flex; flex-direction: column; gap: 16px; }
.mp-hidden-empty {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 26px 12px; color: var(--dsw-alias-label-secondary); font-size: 13px;
}
.mp-hidden-section { display: flex; flex-direction: column; gap: 8px; }
.mp-hidden-section-title { margin: 0; display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 650; }
.mp-hidden-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.mp-hidden-row {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
  padding: 11px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
  background: var(--dsw-alias-bg-base);
}
.mp-hidden-row-main { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 5px; }
.mp-hidden-title { font-size: 13px; font-weight: 600; overflow-wrap: anywhere; }
.mp-hidden-prompt-text {
  font-size: 13px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.mp-hidden-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-hidden-badges { display: flex; flex-wrap: wrap; gap: 5px; }
.mp-hidden-badge {
  font-size: 10.5px; padding: 1px 8px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
}
.mp-hidden-row-actions { flex: none; max-width: 46%; display: flex; flex-direction: column; align-items: flex-end; gap: 5px; }
.mp-hidden-hint { font-size: 10.5px; line-height: 1.4; color: var(--dsw-alias-label-secondary); text-align: right; }
.mp-spin { animation: mp-spin .85s linear infinite; }
.mp-loading-dot { flex: none; }

@keyframes mp-spin { to { transform: rotate(360deg); } }
@keyframes mp-pulse { 0%, 100% { opacity: .4; } 50% { opacity: 1; } }

@media (max-width: 1000px) {
  .mp-layout { grid-template-columns: 1fr; }
  .mp-sessions { position: static; max-height: none; }
  .mp-session-list { max-height: 230px; overflow-y: auto; }
  .mp-toolbar { top: 0; }
}
@media (max-width: 760px) {
  .mp-shell { padding: 14px 14px 32px; gap: 12px; }
  .mp-hero { padding: 15px 16px; border-radius: 15px; }
  .mp-title { font-size: 21px; }
  .mp-hero-icon { width: 46px; height: 46px; border-radius: 13px; }
  .mp-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .mp-stat { padding: 9px 12px; }
  .mp-stat-value { font-size: 20px; }
  .mp-search-row { flex-wrap: wrap; }
  .mp-sort { width: 100%; }
  .mp-sort .mp-select { width: 100%; max-width: none; }
  .mp-kbd { display: none; }
  .mp-filter-row .mp-select { max-width: none; flex: 1 1 130px; }
  .mp-filter-row .mp-chip { flex: 1 1 auto; justify-content: center; }
  .mp-card { padding: 12px 12px 11px; border-radius: 14px; gap: 8px; }
  .mp-session-tag { max-width: 170px; }
  .mp-card-workspace { display: none; }
  .mp-spacer { display: none; }
  .mp-empty { padding: 32px 16px; }
  .mp-toast { bottom: 16px; font-size: 12px; }
  .mp-modal-backdrop { padding: 12px; }
  .mp-modal { max-height: 90vh; }
  .mp-hidden-row { flex-direction: column; }
  .mp-hidden-row-actions { align-items: flex-start; max-width: none; }
  .mp-hidden-hint { text-align: left; }
}
@media (prefers-reduced-motion: reduce) {
  .mp-page *, .mp-page *::before, .mp-page *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`;

// src/client/App.jsx
var PAGE_SIZE = 40;
var EMPTY_STATS = { totalPrompts: 0, totalSessions: 0, favorites: 0, tags: 0, hiddenPrompts: 0, hiddenSessions: 0 };
function StatCard({ label, value }) {
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-stat" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-stat-label" }, label), /* @__PURE__ */ import_react4.default.createElement("strong", { className: "mp-stat-value" }, value));
}
function SkeletonCards({ t }) {
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-skeletons", "aria-label": t("loadingHistory"), "aria-busy": "true" }, [0, 1, 2].map((index) => /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-skeleton-card", key: index }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-meta" }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-wide" }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-mid" }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-short" }))));
}
function App({ t, openSession }) {
  const [queryInput, setQueryInput] = (0, import_react4.useState)("");
  const [query, setQuery] = (0, import_react4.useState)("");
  const [sessionId, setSessionId] = (0, import_react4.useState)(null);
  const [workspace, setWorkspace] = (0, import_react4.useState)("");
  const [days, setDays] = (0, import_react4.useState)("0");
  const [tag, setTag] = (0, import_react4.useState)("");
  const [favoriteOnly, setFavoriteOnly] = (0, import_react4.useState)(false);
  const [sort, setSort] = (0, import_react4.useState)("newest");
  const [data, setData] = (0, import_react4.useState)(null);
  const [items, setItems] = (0, import_react4.useState)([]);
  const [page, setPage] = (0, import_react4.useState)(1);
  const [loading, setLoading] = (0, import_react4.useState)(true);
  const [loadingMore, setLoadingMore] = (0, import_react4.useState)(false);
  const [refreshing, setRefreshing] = (0, import_react4.useState)(false);
  const [error, setError] = (0, import_react4.useState)("");
  const [reloadKey, setReloadKey] = (0, import_react4.useState)(0);
  const [toast, setToast] = (0, import_react4.useState)(null);
  const [copiedId, setCopiedId] = (0, import_react4.useState)(null);
  const [hiddenOpen, setHiddenOpen] = (0, import_react4.useState)(false);
  const searchRef = (0, import_react4.useRef)(null);
  const requestSeq = (0, import_react4.useRef)(0);
  const copiedTimer = (0, import_react4.useRef)(null);
  const toastTimer = (0, import_react4.useRef)(null);
  const sseTimer = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 220);
    return () => clearTimeout(timer);
  }, [queryInput]);
  (0, import_react4.useEffect)(() => () => {
    clearTimeout(copiedTimer.current);
    clearTimeout(toastTimer.current);
    clearTimeout(sseTimer.current);
  }, []);
  (0, import_react4.useEffect)(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && String(event.key).toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select?.();
        return;
      }
      if (event.key === "/" && !isEditableTarget(event.target)) {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (event.key === "Escape" && document.activeElement === searchRef.current) {
        setQueryInput("");
        setQuery("");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const showToast = (0, import_react4.useCallback)((message, tone = "success", action = null) => {
    setToast({ message, tone, action });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), action ? 6500 : 2600);
  }, []);
  const filters = (0, import_react4.useMemo)(() => ({
    q: query,
    sessionId,
    workspace,
    tag,
    days,
    favoriteOnly,
    sort
  }), [query, sessionId, workspace, tag, days, favoriteOnly, sort]);
  const hasActiveFilters = query !== "" || sessionId !== null || workspace !== "" || days !== "0" || tag !== "" || favoriteOnly;
  (0, import_react4.useEffect)(() => {
    let active = true;
    const controller = new AbortController();
    const seq = ++requestSeq.current;
    setLoading(true);
    setError("");
    apiGetState(filters, 1, PAGE_SIZE, controller.signal).then((state) => {
      if (!active || seq !== requestSeq.current) return;
      setData(state);
      setItems(state.items);
      setPage(1);
    }).catch((fetchError) => {
      if (!active || seq !== requestSeq.current || fetchError?.name === "AbortError") return;
      setError(fetchError?.message || t("errorTitle"));
    }).finally(() => {
      if (active && seq === requestSeq.current) setLoading(false);
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, [filters, reloadKey, t]);
  (0, import_react4.useEffect)(() => {
    if (!data || sessionId === null) return;
    if (!data.sessions.some((session) => session.id === sessionId)) setSessionId(null);
  }, [data, sessionId]);
  (0, import_react4.useEffect)(() => {
    let source = null;
    let closed = false;
    try {
      source = new EventSource("/dsh-my-prompt/api/events");
      source.addEventListener("changed", () => {
        if (closed) return;
        clearTimeout(sseTimer.current);
        sseTimer.current = setTimeout(() => setReloadKey((key) => key + 1), 300);
      });
    } catch {
      source = null;
    }
    return () => {
      closed = true;
      clearTimeout(sseTimer.current);
      if (source !== null) source.close();
    };
  }, []);
  const handleLoadMore = (0, import_react4.useCallback)(async () => {
    if (loadingMore || loading || !data?.hasMore) return;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const next = await apiGetState(filters, nextPage, PAGE_SIZE);
      setData((previous) => previous ? { ...previous, ...next, items: previous.items } : next);
      setItems((previous) => [...previous, ...next.items]);
      setPage(nextPage);
    } catch (loadError) {
      showToast(loadError?.message || t("errorTitle"), "error");
    } finally {
      setLoadingMore(false);
    }
  }, [data, filters, loading, loadingMore, page, showToast, t]);
  const handleRefresh = (0, import_react4.useCallback)(async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await apiRefresh();
      setReloadKey((key) => key + 1);
      showToast(t("refreshDone"), "success");
    } catch (refreshError) {
      showToast(refreshError?.message || t("refreshFailed"), "error");
    } finally {
      setRefreshing(false);
    }
  }, [refreshing, showToast, t]);
  const handleAnnotation = (0, import_react4.useCallback)(async (item, patch) => {
    try {
      const result = await apiUpdateAnnotation(item.id, patch);
      setItems((previous) => previous.map((entry) => entry.id === item.id ? { ...entry, annotation: result.annotation } : entry));
      setData((previous) => previous ? {
        ...previous,
        stats: result.stats,
        tagCounts: result.tagCounts,
        items: previous.items.map((entry) => entry.id === item.id ? { ...entry, annotation: result.annotation } : entry)
      } : previous);
      if (favoriteOnly || tag) setReloadKey((key) => key + 1);
      return true;
    } catch (annotationError) {
      showToast(annotationError?.message || t("saveFailed"), "error");
      return false;
    }
  }, [favoriteOnly, tag, showToast, t]);
  const handleUnhidePrompt = (0, import_react4.useCallback)(async (id) => {
    try {
      await apiUpdateAnnotation(id, { hidden: false });
      setReloadKey((key) => key + 1);
      showToast(t("unhideLayerDone"), "success");
    } catch (unhideError) {
      showToast(unhideError?.message || t("saveFailed"), "error");
    }
  }, [showToast, t]);
  const handleHidePrompt = (0, import_react4.useCallback)(async (item) => {
    try {
      await apiUpdateAnnotation(item.id, { hidden: true });
      setReloadKey((key) => key + 1);
      showToast(t("hiddenPromptToast"), "success", {
        label: t("undo"),
        onClick: () => {
          void handleUnhidePrompt(item.id);
        }
      });
    } catch (hideError) {
      showToast(hideError?.message || t("saveFailed"), "error");
    }
  }, [handleUnhidePrompt, showToast, t]);
  const handleUnhideSession = (0, import_react4.useCallback)(async (id) => {
    try {
      await apiHiddenSession(id, false);
      setReloadKey((key) => key + 1);
      showToast(t("unhideSessionDone"), "success");
    } catch (unhideError) {
      showToast(unhideError?.message || t("saveFailed"), "error");
    }
  }, [showToast, t]);
  const handleHideSession = (0, import_react4.useCallback)(async (id) => {
    try {
      await apiHiddenSession(id, true);
      setSessionId((current) => current === id ? null : current);
      setReloadKey((key) => key + 1);
      showToast(t("hiddenSessionToast"), "success", {
        label: t("undo"),
        onClick: () => {
          void handleUnhideSession(id);
        }
      });
    } catch (hideError) {
      showToast(hideError?.message || t("saveFailed"), "error");
    }
  }, [handleUnhideSession, showToast, t]);
  const handleCopy = (0, import_react4.useCallback)(async (item) => {
    if (!item.text) {
      showToast(t("copyFailed"), "error");
      return;
    }
    try {
      await copyText(item.text);
      setCopiedId(item.id);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopiedId((current) => current === item.id ? null : current), 1700);
      showToast(t("copySuccess"), "success");
    } catch {
      showToast(t("copyFailed"), "error");
    }
  }, [showToast, t]);
  const handleOpen = (0, import_react4.useCallback)((item) => {
    try {
      const opened = typeof openSession === "function" ? openSession(item.sessionId) : false;
      if (!opened) showToast(t("openSessionFailed"), "error");
    } catch {
      showToast(t("openSessionFailed"), "error");
    }
  }, [openSession, showToast, t]);
  const handleExport = (0, import_react4.useCallback)(async (format) => {
    try {
      const content = await apiExport(filters, format);
      downloadText(
        `dsh-my-prompt-${fileTimestamp()}.${format === "json" ? "json" : "md"}`,
        content,
        format === "json" ? "application/json;charset=utf-8" : "text/markdown;charset=utf-8"
      );
      showToast(t("exportDone"), "success");
    } catch (exportError) {
      showToast(exportError?.message || t("exportFailed"), "error");
    }
  }, [filters, showToast, t]);
  const clearFilters = (0, import_react4.useCallback)(() => {
    setQueryInput("");
    setQuery("");
    setSessionId(null);
    setWorkspace("");
    setDays("0");
    setTag("");
    setFavoriteOnly(false);
  }, []);
  const handleTagClick = (0, import_react4.useCallback)((nextTag) => {
    setTag((current) => current === nextTag ? "" : nextTag);
  }, []);
  const handleTagSelect = (0, import_react4.useCallback)((event) => {
    const value = event.target.value;
    setTag(value);
  }, []);
  function clearSearch() {
    setQueryInput("");
    setQuery("");
    searchRef.current?.focus();
  }
  const stats = data?.stats || EMPTY_STATS;
  const sessions = data?.sessions || [];
  const tagCounts = data?.tagCounts || [];
  const workspaces = data?.workspaces || [];
  const visibleSessions = sessions.filter((session) => !hasActiveFilters || session.matchedCount > 0 || session.id === sessionId);
  const selectedSession = sessionId ? sessions.find((session) => session.id === sessionId) || null : null;
  const selectedTitle = sessionId ? selectedSession?.title || t("untitledSession") : t("allSessions");
  const tagOptions = tag && !tagCounts.some((option) => option.tag === tag) ? [{ tag, count: 0 }, ...tagCounts] : tagCounts;
  const workspaceOptions = workspace && !workspaces.some((option) => option.path === workspace) ? [{ path: workspace, count: 0 }, ...workspaces] : workspaces;
  const hasItems = items.length > 0;
  const showInitialLoading = loading && !data;
  const showErrorState = error !== "" && !hasItems;
  const showEmptyState = !loading && !error && !hasItems && data !== null;
  const allHidden = showEmptyState && !hasActiveFilters && data.stats.totalPrompts === 0 && (data.stats.hiddenPrompts || 0) > 0;
  const archiveEmpty = showEmptyState && data.stats.totalPrompts === 0 && !hasActiveFilters && !allHidden;
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-page" }, /* @__PURE__ */ import_react4.default.createElement("style", null, CSS), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-shell" }, /* @__PURE__ */ import_react4.default.createElement("header", { className: "mp-hero" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-hero-main" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-hero-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react4.default.createElement(SparkIcon, { size: 26 })), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-hero-copy" }, /* @__PURE__ */ import_react4.default.createElement("h1", { className: "mp-title" }, t("title")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "mp-subtitle" }, t("subtitle")))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-hero-actions" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      onClick: handleRefresh,
      disabled: refreshing,
      title: t("refresh")
    },
    /* @__PURE__ */ import_react4.default.createElement(RefreshIcon, { size: 17, className: refreshing ? "mp-spin" : "" }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, refreshing ? t("refreshing") : t("refresh"))
  ), /* @__PURE__ */ import_react4.default.createElement("details", { className: "mp-export" }, /* @__PURE__ */ import_react4.default.createElement("summary", { className: "mp-btn mp-btn-ghost" }, /* @__PURE__ */ import_react4.default.createElement(DownloadIcon, { size: 17 }), /* @__PURE__ */ import_react4.default.createElement("span", null, t("export"))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-export-menu" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-export-item",
      onClick: (event) => {
        const details = event.currentTarget.closest("details");
        if (details) details.open = false;
        void handleExport("md");
      }
    },
    t("exportMd")
  ), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-export-item",
      onClick: (event) => {
        const details = event.currentTarget.closest("details");
        if (details) details.open = false;
        void handleExport("json");
      }
    },
    t("exportJson")
  ))))), /* @__PURE__ */ import_react4.default.createElement("section", { className: "mp-stats", "aria-label": t("title") }, /* @__PURE__ */ import_react4.default.createElement(StatCard, { label: t("statsPrompts"), value: stats.totalPrompts }), /* @__PURE__ */ import_react4.default.createElement(StatCard, { label: t("statsSessions"), value: stats.totalSessions }), /* @__PURE__ */ import_react4.default.createElement(StatCard, { label: t("statsFavorites"), value: stats.favorites }), /* @__PURE__ */ import_react4.default.createElement(StatCard, { label: t("statsTags"), value: stats.tags }), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-stat mp-stat-button",
      onClick: () => setHiddenOpen(true),
      title: t("hiddenStatsHint")
    },
    /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-stat-label" }, t("statsHidden")),
    /* @__PURE__ */ import_react4.default.createElement("strong", { className: "mp-stat-value" }, stats.hiddenPrompts || 0)
  )), /* @__PURE__ */ import_react4.default.createElement("section", { className: "mp-toolbar", "aria-label": t("searchAria") }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-search-row" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-search-wrap" }, /* @__PURE__ */ import_react4.default.createElement(SearchIcon, { size: 18, className: "mp-search-icon" }), /* @__PURE__ */ import_react4.default.createElement(
    "input",
    {
      ref: searchRef,
      className: "mp-search-input",
      type: "search",
      value: queryInput,
      onChange: (event) => setQueryInput(event.target.value),
      placeholder: t("searchPlaceholder"),
      "aria-label": t("searchAria"),
      autoComplete: "off",
      spellCheck: "false"
    }
  ), queryInput !== "" ? /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-search-clear", onClick: clearSearch, "aria-label": t("clearSearch"), title: t("clearSearch") }, /* @__PURE__ */ import_react4.default.createElement(XIcon, { size: 15 })) : null, /* @__PURE__ */ import_react4.default.createElement("kbd", { className: "mp-kbd", "aria-hidden": "true" }, shortcutLabel())), /* @__PURE__ */ import_react4.default.createElement("label", { className: "mp-sort" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-sr-only" }, t("sort")), /* @__PURE__ */ import_react4.default.createElement("select", { className: "mp-select", value: sort, onChange: (event) => setSort(event.target.value), "aria-label": t("sort") }, /* @__PURE__ */ import_react4.default.createElement("option", { value: "newest" }, t("sortNewest")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "oldest" }, t("sortOldest")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "relevance" }, t("sortRelevance"))))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-filter-row" }, /* @__PURE__ */ import_react4.default.createElement(
    "select",
    {
      className: "mp-select mp-select-wide",
      value: workspace,
      onChange: (event) => setWorkspace(event.target.value),
      "aria-label": t("workspace")
    },
    /* @__PURE__ */ import_react4.default.createElement("option", { value: "" }, t("allWorkspaces")),
    workspaceOptions.map((option) => /* @__PURE__ */ import_react4.default.createElement("option", { key: option.path, value: option.path }, shortWorkspace(option.path, t), " (", option.count, ")"))
  ), /* @__PURE__ */ import_react4.default.createElement("select", { className: "mp-select", value: days, onChange: (event) => setDays(event.target.value), "aria-label": t("time") }, /* @__PURE__ */ import_react4.default.createElement("option", { value: "0" }, t("allTime")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "7" }, t("last7")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "30" }, t("last30")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "90" }, t("last90"))), /* @__PURE__ */ import_react4.default.createElement("select", { className: "mp-select", value: tag, onChange: handleTagSelect, "aria-label": t("tagsFilter") }, /* @__PURE__ */ import_react4.default.createElement("option", { value: "" }, t("allTags")), tagOptions.map((option) => /* @__PURE__ */ import_react4.default.createElement("option", { key: option.tag, value: option.tag }, option.tag, " (", option.count, ")"))), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-chip${favoriteOnly ? " is-active" : ""}`,
      "aria-pressed": favoriteOnly,
      onClick: () => setFavoriteOnly((value) => !value)
    },
    /* @__PURE__ */ import_react4.default.createElement(StarIcon, { size: 15, filled: favoriteOnly }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, t("onlyFavorites"))
  ), hasActiveFilters ? /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-link-btn", onClick: clearFilters }, t("clearFilters")) : null)), data && data.storageAvailable === false ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-banner mp-banner-warn", role: "status" }, /* @__PURE__ */ import_react4.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("storageUnavailableTitle")), /* @__PURE__ */ import_react4.default.createElement("p", null, t("storageUnavailableBody").replace("{detail}", data.storageError || "")))) : null, data?.syncError ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-banner mp-banner-error", role: "status" }, /* @__PURE__ */ import_react4.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("syncErrorTitle")), /* @__PURE__ */ import_react4.default.createElement("p", null, t("syncErrorBody").replace("{detail}", data.syncError))), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn", onClick: handleRefresh, disabled: refreshing }, t("retry"))) : null, error !== "" && hasItems ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-banner mp-banner-error", role: "status" }, /* @__PURE__ */ import_react4.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("errorTitle")), /* @__PURE__ */ import_react4.default.createElement("p", null, error)), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setReloadKey((key) => key + 1) }, t("retry"))) : null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-layout" }, /* @__PURE__ */ import_react4.default.createElement("aside", { className: "mp-sessions", "aria-label": t("sessions") }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-panel-head" }, /* @__PURE__ */ import_react4.default.createElement("span", null, t("sessions")), hasActiveFilters ? /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-panel-hint" }, t("matchedSessionsHint")) : null), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-session-list" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-session-item mp-session-all${sessionId === null ? " is-active" : ""}`,
      onClick: () => setSessionId(null),
      "aria-pressed": sessionId === null
    },
    /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-session-main" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-session-title" }, t("allSessions"))),
    /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-count-badge" }, data ? data.allMatchedTotal : "—")
  ), visibleSessions.map((session) => /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      key: session.id,
      className: `mp-session-item${sessionId === session.id ? " is-active" : ""}`,
      onClick: () => setSessionId(session.id),
      "aria-pressed": sessionId === session.id,
      title: session.cwd ? `${session.title || t("untitledSession")} — ${session.cwd}` : session.title || t("untitledSession")
    },
    /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-session-main" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-session-title" }, session.title || t("untitledSession")), /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-session-meta" }, shortWorkspace(session.cwd, t), " · ", formatRelative(session.lastAt, t))),
    /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-count-badge" }, session.matchedCount)
  )), data && sessions.length === 0 ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-side-empty" }, allHidden ? t("allHiddenSide") : t("emptyTitle")) : null, data && sessions.length > 0 && visibleSessions.length === 0 ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-side-empty" }, t("noSessionMatches")) : null)), /* @__PURE__ */ import_react4.default.createElement("main", { className: "mp-main" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-main-head" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-main-heading" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-kicker" }, sessionId ? t("sessionLabel") : t("archiveKicker")), /* @__PURE__ */ import_react4.default.createElement("h2", { className: "mp-main-title", title: selectedTitle }, selectedTitle), selectedSession?.cwd ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-workspace", title: selectedSession.cwd }, /* @__PURE__ */ import_react4.default.createElement(FolderIcon, { size: 14 }), /* @__PURE__ */ import_react4.default.createElement("span", null, selectedSession.cwd)) : null), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-main-head-side" }, selectedSession ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      onClick: () => void handleHideSession(selectedSession.id),
      disabled: data?.storageAvailable === false,
      title: data?.storageAvailable === false ? t("storageUnavailableTitle") : t("hideSession")
    },
    /* @__PURE__ */ import_react4.default.createElement(EyeOffIcon, { size: 16 }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, t("hideSession"))
  ) : null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-result-meta", "aria-live": "polite" }, loading && data ? /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-loading-dot", "aria-hidden": "true" }) : null, /* @__PURE__ */ import_react4.default.createElement("span", null, !data ? t("loadingHistory") : hasActiveFilters ? t("matchedCount").replace("{n}", String(data.total)) : t("promptsCount").replace("{n}", String(data.total)))))), showInitialLoading ? /* @__PURE__ */ import_react4.default.createElement(SkeletonCards, { t }) : null, showErrorState ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-empty", role: "alert" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-empty-icon" }, /* @__PURE__ */ import_react4.default.createElement(AlertIcon, { size: 24 })), /* @__PURE__ */ import_react4.default.createElement("h3", { className: "mp-empty-title" }, t("errorTitle")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "mp-empty-body" }, error || t("errorBody")), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => setReloadKey((key) => key + 1) }, t("retry"))) : null, showEmptyState ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-empty" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-empty-icon" }, allHidden ? /* @__PURE__ */ import_react4.default.createElement(EyeOffIcon, { size: 26 }) : /* @__PURE__ */ import_react4.default.createElement(InboxIcon, { size: 26 })), /* @__PURE__ */ import_react4.default.createElement("h3", { className: "mp-empty-title" }, allHidden ? t("allHiddenTitle") : archiveEmpty ? t("emptyTitle") : t("emptyFilteredTitle")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "mp-empty-body" }, allHidden ? t("allHiddenBody").replace("{n}", String(stats.hiddenPrompts || 0)) : archiveEmpty ? t("emptyBody") : t("emptyFilteredBody")), allHidden ? /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => setHiddenOpen(true) }, t("openHiddenManager")) : !archiveEmpty ? /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: clearFilters }, t("clearFilters")) : /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: handleRefresh, disabled: refreshing }, refreshing ? t("refreshing") : t("refresh"))) : null, hasItems ? /* @__PURE__ */ import_react4.default.createElement("div", { className: `mp-card-list${loading ? " is-refreshing" : ""}` }, items.map((item) => /* @__PURE__ */ import_react4.default.createElement(
    PromptCard,
    {
      key: item.id,
      item,
      t,
      terms: data?.terms || [],
      copied: copiedId === item.id,
      storageAvailable: data?.storageAvailable !== false,
      onCopy: handleCopy,
      onPatch: handleAnnotation,
      onHide: handleHidePrompt,
      onOpen: handleOpen,
      onTagClick: handleTagClick
    }
  ))) : null, hasItems && data?.hasMore ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-load-more-wrap" }, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn mp-load-more", onClick: () => void handleLoadMore(), disabled: loadingMore || loading }, loadingMore ? t("loadingMore") : t("loadMore"))) : null, hasItems && data && !data.hasMore && !loading ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-end" }, t("endOfList")) : null)), /* @__PURE__ */ import_react4.default.createElement("footer", { className: "mp-footer" }, t("archiveFooter"))), toast ? /* @__PURE__ */ import_react4.default.createElement("div", { className: `mp-toast mp-toast-${toast.tone}`, role: toast.tone === "error" ? "alert" : "status", "aria-live": "polite" }, toast.tone === "success" ? /* @__PURE__ */ import_react4.default.createElement(CheckIcon, { size: 17 }) : /* @__PURE__ */ import_react4.default.createElement(AlertIcon, { size: 17 }), /* @__PURE__ */ import_react4.default.createElement("span", null, toast.message), toast.action ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-toast-action",
      onClick: () => {
        const action = toast.action;
        clearTimeout(toastTimer.current);
        setToast(null);
        action.onClick();
      }
    },
    toast.action.label
  ) : null) : null, /* @__PURE__ */ import_react4.default.createElement(
    HiddenManager,
    {
      t,
      open: hiddenOpen,
      onClose: () => setHiddenOpen(false),
      reloadKey,
      storageAvailable: data?.storageAvailable !== false,
      onUnhidePrompt: handleUnhidePrompt,
      onUnhideSession: handleUnhideSession
    }
  ));
}

// src/client/locales.js
var zh = {
  panel: "我的提示词",
  title: "我的提示词",
  archiveKicker: "提示词档案",
  subtitle: "按会话归档你发过的每一条提示词，本地保存，一键复制。",
  loading: "加载中…",
  refresh: "刷新",
  refreshing: "刷新中…",
  export: "导出",
  exportMd: "导出 Markdown",
  exportJson: "导出 JSON",
  statsPrompts: "总提示词",
  statsSessions: "会话",
  statsFavorites: "收藏",
  statsTags: "标签",
  searchPlaceholder: "搜索提示词内容，多个词用空格分开…",
  searchAria: "搜索历史提示词",
  clearSearch: "清除搜索",
  sort: "排序",
  sortNewest: "最新优先",
  sortOldest: "最早优先",
  sortRelevance: "相关度优先",
  workspace: "工作区",
  allWorkspaces: "全部工作区",
  time: "时间",
  allTime: "全部时间",
  last7: "最近 7 天",
  last30: "最近 30 天",
  last90: "最近 90 天",
  tagsFilter: "标签",
  allTags: "全部标签",
  onlyFavorites: "只看收藏",
  clearFilters: "清除筛选",
  sessions: "会话",
  allSessions: "全部会话",
  untitledSession: "未命名会话",
  noWorkspace: "无工作区",
  noSessionMatches: "当前条件下没有命中的会话",
  sessionLabel: "当前会话",
  promptsCount: "{n} 条提示词",
  matchedCount: "匹配 {n} 条",
  showingMatched: "匹配 {n} / 共 {total} 条",
  loadMore: "加载更多",
  loadingMore: "加载中…",
  endOfList: "已经到底了",
  copy: "复制",
  copied: "已复制",
  copyFailed: "复制失败，请手动选择文本后复制。",
  copySuccess: "已复制完整提示词",
  noText: "（仅附件，没有文本）",
  noTextToCopy: "这条提示词没有可复制的文本",
  favorite: "收藏",
  favorited: "已收藏",
  addFavorite: "加入收藏",
  removeFavorite: "取消收藏",
  tags: "标签",
  note: "备注",
  openSession: "打开原会话",
  openSessionFailed: "无法打开原会话，请从左侧会话列表手动进入。",
  expand: "展开全文",
  collapse: "收起",
  attachmentCount: "{n} 个附件",
  filterByTag: "按标签“{tag}”筛选",
  tagEditorHint: "回车或点“添加”保存；点 × 移除。标签会立即生效。",
  tagInputPlaceholder: "输入标签，回车添加…",
  addTag: "添加",
  removeTag: "移除标签",
  tagLimit: "一条提示词最多 12 个标签",
  tagTooLong: "标签最多 30 个字符",
  saving: "保存中…",
  save: "保存",
  cancel: "取消",
  noteLabel: "我的备注",
  notePlaceholder: "写点备注，例如这条提示词适合什么场景…",
  saveFailed: "保存失败，请稍后重试。",
  emptyTitle: "还没有归档的提示词",
  emptyBody: "在任意会话里发送一条提示词，然后用右上角“刷新”重新扫描历史。",
  emptyFilteredTitle: "没有找到匹配的提示词",
  emptyFilteredBody: "换个关键词，或者清除筛选条件再试试。",
  errorTitle: "加载提示词档案失败",
  errorBody: "请检查 DSH 的会话服务是否正常，然后重试。",
  retry: "重试",
  storageUnavailableTitle: "本地整理数据不可用",
  storageUnavailableBody: "浏览和复制仍可用；收藏、标签、备注暂时无法保存。{detail}",
  syncErrorTitle: "部分历史未能读取",
  syncErrorBody: "{detail}",
  refreshDone: "已扫描最新会话",
  refreshFailed: "刷新失败，请稍后重试。",
  exportDone: "导出文件已开始下载",
  exportFailed: "导出失败，请稍后重试。",
  justNow: "刚刚",
  minutesAgo: "{n} 分钟前",
  hoursAgo: "{n} 小时前",
  daysAgo: "{n} 天前",
  loadingHistory: "正在整理历史提示词…",
  archiveFooter: "提示词原文以 DSH 会话日志为准；收藏、标签和备注仅保存在本机。",
  matchedSessionsHint: "只显示命中的会话",
  searchClearHint: "按 Esc 清除",
  tagsEmpty: "还没有标签，点卡片上的“标签”添加。",
  statsHidden: "已屏蔽",
  hiddenStatsHint: "查看并恢复已屏蔽的提示词和会话",
  hidePrompt: "屏蔽此提示词",
  hideSession: "屏蔽这个会话",
  hiddenPromptToast: "已屏蔽此提示词",
  hiddenSessionToast: "已屏蔽这个会话",
  undo: "撤销",
  unhideLayerDone: "已取消这层屏蔽",
  unhideSessionDone: "已取消会话屏蔽",
  hiddenManagerTitle: "已屏蔽",
  hiddenManagerSubtitle: "被屏蔽的提示词和会话不会出现在列表、搜索、统计和导出里；在这里可以取消屏蔽。",
  hiddenLoadFailed: "加载已屏蔽内容失败",
  hiddenEmpty: "没有被屏蔽的提示词或会话。",
  hiddenSessionsTitle: "已屏蔽的会话",
  hiddenPromptsTitle: "已屏蔽的提示词",
  hiddenSessionPromptCount: "{n} 条提示词",
  unhideSession: "取消会话屏蔽",
  unhidePrompt: "取消提示词屏蔽",
  hiddenByPrompt: "提示词屏蔽",
  hiddenBySession: "会话屏蔽",
  hiddenBySessionHint: "所属会话已屏蔽，需先取消会话屏蔽",
  allHiddenTitle: "提示词都被屏蔽了",
  allHiddenBody: "当前有 {n} 条提示词被屏蔽，所以这里看起来是空的。可以在“已屏蔽”里恢复。",
  allHiddenSide: "提示词都被屏蔽了",
  openHiddenManager: "查看已屏蔽",
  close: "关闭"
};
var en = {
  panel: "My prompts",
  title: "My prompts",
  archiveKicker: "Prompt archive",
  subtitle: "Every prompt you have sent, grouped by session and kept on this machine. Copy any prompt in one click.",
  loading: "Loading…",
  refresh: "Refresh",
  refreshing: "Refreshing…",
  export: "Export",
  exportMd: "Export Markdown",
  exportJson: "Export JSON",
  statsPrompts: "Prompts",
  statsSessions: "Sessions",
  statsFavorites: "Favorites",
  statsTags: "Tags",
  searchPlaceholder: "Search prompt text, separate terms with spaces…",
  searchAria: "Search past prompts",
  clearSearch: "Clear search",
  sort: "Sort",
  sortNewest: "Newest first",
  sortOldest: "Oldest first",
  sortRelevance: "Most relevant",
  workspace: "Workspace",
  allWorkspaces: "All workspaces",
  time: "Time",
  allTime: "All time",
  last7: "Last 7 days",
  last30: "Last 30 days",
  last90: "Last 90 days",
  tagsFilter: "Tag",
  allTags: "All tags",
  onlyFavorites: "Favorites only",
  clearFilters: "Clear filters",
  sessions: "Sessions",
  allSessions: "All sessions",
  untitledSession: "Untitled session",
  noWorkspace: "No workspace",
  noSessionMatches: "No sessions match these filters",
  sessionLabel: "Current session",
  promptsCount: "{n} prompts",
  matchedCount: "{n} matches",
  showingMatched: "{n} of {total} prompts",
  loadMore: "Load more",
  loadingMore: "Loading…",
  endOfList: "End of the archive",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Copy failed. Select the text and copy it manually.",
  copySuccess: "Prompt copied in full",
  noText: "(attachment only, no text)",
  noTextToCopy: "This prompt has no text to copy",
  favorite: "Favorite",
  favorited: "Favorited",
  addFavorite: "Add to favorites",
  removeFavorite: "Remove from favorites",
  tags: "Tags",
  note: "Note",
  openSession: "Open session",
  openSessionFailed: "Could not open the session. Open it from the sidebar instead.",
  expand: "Show full text",
  collapse: "Collapse",
  attachmentCount: "{n} attachments",
  filterByTag: "Filter by tag “{tag}”",
  tagEditorHint: "Press Enter or Add to save; click × to remove. Tags apply immediately.",
  tagInputPlaceholder: "Type a tag and press Enter…",
  addTag: "Add",
  removeTag: "Remove tag",
  tagLimit: "At most 12 tags per prompt",
  tagTooLong: "A tag can have at most 30 characters",
  saving: "Saving…",
  save: "Save",
  cancel: "Cancel",
  noteLabel: "My note",
  notePlaceholder: "Add a note, e.g. when to reuse this prompt…",
  saveFailed: "Could not save. Please try again.",
  emptyTitle: "No prompts archived yet",
  emptyBody: "Send a prompt in any session, then press Refresh above to scan your history.",
  emptyFilteredTitle: "No matching prompts",
  emptyFilteredBody: "Try another keyword, or clear the filters and look again.",
  errorTitle: "Could not load prompt archive",
  errorBody: "Check that DSH session services are available, then retry.",
  retry: "Retry",
  storageUnavailableTitle: "Organizing data is unavailable",
  storageUnavailableBody: "Browsing and copying still work; favorites, tags and notes cannot be saved right now. {detail}",
  syncErrorTitle: "Some history could not be read",
  syncErrorBody: "{detail}",
  refreshDone: "Scanned the latest sessions",
  refreshFailed: "Refresh failed. Please try again.",
  exportDone: "Export download started",
  exportFailed: "Export failed. Please try again.",
  justNow: "just now",
  minutesAgo: "{n} min ago",
  hoursAgo: "{n} h ago",
  daysAgo: "{n} d ago",
  loadingHistory: "Building your prompt archive…",
  archiveFooter: "Prompt text comes from DSH session logs; favorites, tags and notes stay on this machine.",
  matchedSessionsHint: "Only matching sessions are shown",
  searchClearHint: "Press Esc to clear",
  tagsEmpty: "No tags yet. Use “Tags” on a prompt card to add one.",
  statsHidden: "Hidden",
  hiddenStatsHint: "View and restore hidden prompts and sessions",
  hidePrompt: "Hide prompt",
  hideSession: "Hide session",
  hiddenPromptToast: "Prompt hidden",
  hiddenSessionToast: "Session hidden",
  undo: "Undo",
  unhideLayerDone: "This layer of hiding was removed",
  unhideSessionDone: "Session unhidden",
  hiddenManagerTitle: "Hidden items",
  hiddenManagerSubtitle: "Hidden prompts and sessions are left out of the list, search, stats and export. Restore them here.",
  hiddenLoadFailed: "Could not load hidden items",
  hiddenEmpty: "No hidden prompts or sessions.",
  hiddenSessionsTitle: "Hidden sessions",
  hiddenPromptsTitle: "Hidden prompts",
  hiddenSessionPromptCount: "{n} prompts",
  unhideSession: "Unhide session",
  unhidePrompt: "Unhide prompt",
  hiddenByPrompt: "Hidden prompt",
  hiddenBySession: "Hidden session",
  hiddenBySessionHint: "The session is hidden — unhide the session first",
  allHiddenTitle: "All prompts are hidden",
  allHiddenBody: "{n} prompts are hidden, so the archive looks empty. Restore them from Hidden items.",
  allHiddenSide: "All prompts are hidden",
  openHiddenManager: "View hidden",
  close: "Close"
};

// src/client/index.jsx
var NS = "myPrompt";
var PANEL_ID = "my-prompt";
var plugin = {
  inject: ["slots", "locale"],
  apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-my-prompt: locale");
    const translate = ctx.locale.bind(NS);
    function t(key, vars) {
      let text = translate(key);
      if (typeof text !== "string" || text === "") text = en[key] ?? zh[key] ?? key;
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.split(`{${name}}`).join(String(value));
        }
      }
      return text;
    }
    function openSession(sessionId) {
      try {
        const service = ctx.get("uiWorkspace");
        if (!service || typeof service.openSession !== "function") return false;
        service.openSession(sessionId);
        return true;
      } catch {
        return false;
      }
    }
    const pageFace = { t, openSession };
    ctx.slots.inject("main", () => ctx.slots.register({
      name: "main",
      key: PANEL_ID,
      locale: NS,
      inject: () => pageFace
    }, App));
    ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
      name: "sidebar.panellist",
      id: PANEL_ID,
      order: 24,
      label: () => t("panel"),
      locale: NS
    }, PanelIcon));
  }
};
var index_default = plugin;
    return module.exports.default ?? module.exports;
  },
});
