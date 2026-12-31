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
var import_react12 = __toESM(require("react"), 1);

// src/client/App.jsx
var import_react8 = __toESM(require("react"), 1);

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
function MergeIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 5.5h4l4 4.5 4-4.5h4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 10v9" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m8.5 15.5 3.5 3.5 3.5-3.5" }));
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
function ChevronDownIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m6 9 6 6 6-6" }));
}
function ChevronUpIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m6 15 6-6 6 6" }));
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
function PlusIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 5v14M5 12h14" }));
}
function EditIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3Z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m13.5 6.5 4 4" }));
}
function TrashIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 7h16" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9 7V4.5h6V7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m6.5 7 .8 12.5h9.4L17.5 7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M10 11v5M14 11v5" }));
}
function UploadIcon(props) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { ...props }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 16V4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m7 9 5-5 5 5" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 20h16" }));
}
function LibraryIcon({ size = 22 }) {
  return /* @__PURE__ */ import_react.default.createElement(Svg, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "5", y: "3.5", width: "14", height: "17", rx: "3.2" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9 3.5v17" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12.2 8h4M12.2 11.5h4M12.2 15h2.5" }));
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
  if (filters.dedupe) params.set("dedupe", "1");
  if (filters.sort) params.set("sort", filters.sort);
  params.set("page", String(page));
  params.set("pageSize", String(pageSize));
  return params;
}
async function parseError(response) {
  let payload;
  try {
    payload = await response.json();
  } catch {
  }
  const error = new Error(payload?.error?.message || `Request failed with HTTP ${response.status}`);
  error.status = response.status;
  if (payload?.error?.code) error.code = payload.error.code;
  return error;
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
  const params = queryParams({ ...filters, dedupe: false }, 1, 100);
  params.set("format", format);
  const response = await fetch(`${API}/export?${params.toString()}`, { credentials: "same-origin" });
  if (!response.ok) throw await parseError(response);
  return await response.text();
}
function libraryQueryParams(filters = {}, page = 1, pageSize = 40) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.tag) params.set("tag", filters.tag);
  if (filters.favoriteOnly) params.set("favorite", "1");
  if (filters.scope) params.set("scope", filters.scope);
  if (filters.sort) params.set("sort", filters.sort);
  params.set("page", String(page));
  params.set("pageSize", String(pageSize));
  return params;
}
async function apiGetLibrary(filters, page, pageSize, signal) {
  const params = libraryQueryParams(filters, page, pageSize);
  return requestJson(`${API}/library?${params.toString()}`, { signal });
}
async function apiCreateLibraryItem(input) {
  return requestJson(`${API}/library`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input)
  });
}
async function apiUpdateLibraryItem(id, patch) {
  return requestJson(`${API}/library/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(patch)
  });
}
async function apiDeleteLibraryItem(id) {
  return requestJson(`${API}/library/${encodeURIComponent(id)}`, { method: "DELETE" });
}
async function apiLibraryFromPrompt(promptId) {
  return requestJson(`${API}/library/from-prompt`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ promptId })
  });
}
async function apiExportLibrary(filters, format) {
  const params = libraryQueryParams(filters, 1, 100);
  params.set("format", format);
  const response = await fetch(`${API}/library/export?${params.toString()}`, { credentials: "same-origin" });
  if (!response.ok) throw await parseError(response);
  return await response.text();
}
async function apiImportLibrary(payload, onConflict) {
  const suffix = onConflict ? `?onConflict=${encodeURIComponent(onConflict)}` : "";
  return requestJson(`${API}/library/import${suffix}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
}
async function apiGetPacks() {
  return requestJson(`${API}/packs`);
}
async function apiSearchPacks(q, page = 1, pageSize = 30, signal) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  params.set("page", String(page));
  params.set("pageSize", String(pageSize));
  return requestJson(`${API}/packs/search?${params.toString()}`, { signal });
}
async function apiGetPack(id, filters = {}) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.page) params.set("page", String(filters.page));
  if (filters.pageSize) params.set("pageSize", String(filters.pageSize));
  const query = params.toString();
  return requestJson(`${API}/packs/${encodeURIComponent(id)}${query ? `?${query}` : ""}`);
}
async function apiOptimizePrompt(sessionId, text, options = {}) {
  const body = { sessionId, text };
  if (Array.isArray(options.previousAttempts) && options.previousAttempts.length > 0) {
    body.previousAttempts = options.previousAttempts;
  }
  if (typeof options.direction === "string" && options.direction !== "") {
    body.direction = options.direction;
  }
  return requestJson(`${API}/optimize`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: options.signal
  });
}
async function apiLibraryFromPack(packId, itemIds, update = false) {
  const body = { packId };
  if (itemIds !== void 0) body.itemIds = itemIds;
  if (update === true) body.update = true;
  return requestJson(`${API}/library/from-pack`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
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

// src/client/LibraryApp.jsx
var import_react7 = __toESM(require("react"), 1);

// src/client/LibraryCard.jsx
var import_react4 = __toESM(require("react"), 1);

// src/client/PromptCard.jsx
var import_react3 = __toESM(require("react"), 1);
function HighlightedText({ text, terms }) {
  const parts = (0, import_react3.useMemo)(() => splitHighlight(text, terms), [text, terms]);
  return parts.map((part, index) => part.hit ? /* @__PURE__ */ import_react3.default.createElement("mark", { key: index, className: "mp-mark" }, part.text) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, { key: index }, part.text));
}
function PromptCard({
  item,
  t,
  terms,
  copied,
  copiedId,
  storageAvailable,
  onCopy,
  onFavorite,
  onShowSaved,
  onHide,
  onOpen
}) {
  const [expanded, setExpanded] = (0, import_react3.useState)(false);
  const [occurrencesOpen, setOccurrencesOpen] = (0, import_react3.useState)(false);
  const hasText = item.text.length > 0;
  const isLong = item.text.length > 320 || item.text.split("\n").length > 4;
  const saved = item.saved === true;
  const sessionTitle = item.sessionTitle || t("untitledSession");
  const occurrences = Array.isArray(item.occurrences) ? item.occurrences : [];
  const hasDuplicates = occurrences.length > 1;
  (0, import_react3.useEffect)(() => {
    if (!hasDuplicates) setOccurrencesOpen(false);
  }, [hasDuplicates]);
  return /* @__PURE__ */ import_react3.default.createElement("article", { className: "mp-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-head" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-meta" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-seq" }, "#", item.promptIndex), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-meta-time", title: formatFullTime(item.time) }, /* @__PURE__ */ import_react3.default.createElement(ClockIcon, { size: 13 }), formatRelative(item.time, t)), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-meta-sep", "aria-hidden": "true" }, "·"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-session-tag", title: item.cwd ? `${sessionTitle} — ${item.cwd}` : sessionTitle }, sessionTitle), item.cwd ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-card-workspace", title: item.cwd }, shortWorkspace(item.cwd, t)) : null), hasDuplicates || item.attachments > 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-head-badges" }, hasDuplicates ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-dup-badge" }, t("occurrencesBadge").replace("{n}", String(occurrences.length))) : null, item.attachments > 0 ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-attach" }, t("attachmentCount").replace("{n}", String(item.attachments))) : null) : null), /* @__PURE__ */ import_react3.default.createElement("div", { className: `mp-prompt-text ${expanded ? "is-expanded" : isLong ? "is-collapsed" : ""}` }, hasText ? /* @__PURE__ */ import_react3.default.createElement(HighlightedText, { text: item.text, terms }) : /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-muted" }, t("noText"))), isLong ? /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-expand",
      onClick: () => setExpanded((value) => !value),
      "aria-expanded": expanded
    },
    expanded ? t("collapse") : t("expand")
  ) : null, hasDuplicates ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-duplicates" }, /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-expand mp-dup-toggle",
      "aria-expanded": occurrencesOpen,
      onClick: () => setOccurrencesOpen((value) => !value)
    },
    occurrencesOpen ? /* @__PURE__ */ import_react3.default.createElement(ChevronUpIcon, { size: 14 }) : /* @__PURE__ */ import_react3.default.createElement(ChevronDownIcon, { size: 14 }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, occurrencesOpen ? t("collapseOccurrences") : t("expandOccurrences").replace("{n}", String(occurrences.length)))
  ), occurrencesOpen ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-occ-panel", role: "group", "aria-label": t("occurrencesListAria") }, occurrences.map((occ) => {
    const occSession = occ.sessionTitle || t("untitledSession");
    const primary = occ.id === item.id;
    const occText = typeof occ.text === "string" ? occ.text : "";
    const occCopied = copiedId === occ.id;
    return /* @__PURE__ */ import_react3.default.createElement("div", { key: occ.id, className: `mp-occ-item${primary ? " is-primary" : ""}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-occ-meta" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-seq" }, "#", occ.promptIndex), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-meta-time", title: formatFullTime(occ.time) }, /* @__PURE__ */ import_react3.default.createElement(ClockIcon, { size: 12 }), /* @__PURE__ */ import_react3.default.createElement("span", null, formatRelative(occ.time, t))), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-occ-session", title: occ.cwd ? `${occSession} — ${occ.cwd}` : occSession }, occSession), occ.cwd ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-card-workspace", title: occ.cwd }, shortWorkspace(occ.cwd, t)) : null, primary ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-occ-primary" }, t("primaryOccurrence")) : null, occ.attachments > 0 ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-attach" }, t("attachmentCount").replace("{n}", String(occ.attachments))) : null, occ.saved ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-occ-saved", title: t("savedToLibraryHint") }, /* @__PURE__ */ import_react3.default.createElement(StarIcon, { size: 12, filled: true }), /* @__PURE__ */ import_react3.default.createElement("span", null, t("favorited"))) : null), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-occ-actions" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: "mp-btn mp-btn-ghost",
        disabled: occText.length === 0,
        "aria-label": t("copyOccurrenceAria").replace("{session}", occSession).replace("{seq}", String(occ.promptIndex)),
        title: occText.length === 0 ? t("noTextToCopy") : t("copy"),
        onClick: () => onCopy(occ)
      },
      occCopied ? /* @__PURE__ */ import_react3.default.createElement(CheckIcon, { size: 14 }) : /* @__PURE__ */ import_react3.default.createElement(CopyIcon, { size: 14 }),
      /* @__PURE__ */ import_react3.default.createElement("span", null, occCopied ? t("copied") : t("copy"))
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: "mp-btn mp-btn-ghost",
        "aria-label": t("openOccurrenceAria").replace("{session}", occSession).replace("{seq}", String(occ.promptIndex)),
        title: t("openSession"),
        onClick: () => onOpen(occ)
      },
      /* @__PURE__ */ import_react3.default.createElement(ExternalIcon, { size: 14 }),
      /* @__PURE__ */ import_react3.default.createElement("span", null, t("openSession"))
    )));
  })) : null) : null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mp-card-actions" }, /* @__PURE__ */ import_react3.default.createElement(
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
  ), saved ? /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn is-favorite",
      onClick: () => onShowSaved?.(item),
      title: t("savedToLibraryHint")
    },
    /* @__PURE__ */ import_react3.default.createElement(StarIcon, { size: 16, filled: true }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, t("favorited"))
  ) : /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn",
      disabled: !storageAvailable,
      title: storageAvailable ? t("saveToLibrary") : t("storageUnavailableTitle"),
      onClick: () => onFavorite(item)
    },
    /* @__PURE__ */ import_react3.default.createElement(StarIcon, { size: 16 }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, t("favorite"))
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
  ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "mp-spacer" }), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "mp-btn mp-btn-ghost", onClick: () => onOpen(item) }, /* @__PURE__ */ import_react3.default.createElement(ExternalIcon, { size: 16 }), /* @__PURE__ */ import_react3.default.createElement("span", null, t("openSession")))));
}

// src/client/LibraryCard.jsx
function LibraryCard({
  item,
  t,
  terms,
  scope = "all",
  copied,
  storageAvailable,
  onCopy,
  onToggleFavorite,
  onEdit,
  onDelete,
  onUpdateFromPack,
  onOpenSession,
  onTagClick,
  onCategoryClick
}) {
  const [expanded, setExpanded] = (0, import_react4.useState)(false);
  const [confirmDelete, setConfirmDelete] = (0, import_react4.useState)(false);
  const text = typeof item.text === "string" ? item.text : "";
  const hasText = text.length > 0;
  const isLong = text.length > 360 || text.split("\n").length > 6;
  const updatedAt = item.updatedAt || item.createdAt;
  const tags = Array.isArray(item.tags) ? item.tags : [];
  const favorite = item.favorite === true;
  const allTerms = scope === "all" ? terms : [];
  const textTerms = scope === "all" || scope === "text" ? terms : [];
  const noteTerms = scope === "all" || scope === "note" ? terms : [];
  const tagTerms = scope === "all" || scope === "tags" ? terms : [];
  return /* @__PURE__ */ import_react4.default.createElement("article", { className: "mp-card mp-library-card" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-library-top" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-card-meta" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-meta-time" }, /* @__PURE__ */ import_react4.default.createElement(ClockIcon, { size: 13 }), /* @__PURE__ */ import_react4.default.createElement("span", null, formatRelative(updatedAt, t))), item.source ? /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-library-source" }, /* @__PURE__ */ import_react4.default.createElement(FolderIcon, { size: 13 }), /* @__PURE__ */ import_react4.default.createElement("span", null, t("libraryFromSession")), /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-library-source-title" }, item.source.sessionTitle || t("untitledSession"))) : null), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-library-badges" }, item.category ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-library-badge mp-library-category",
      title: t("libraryFilterCategory").replace("{category}", item.category),
      onClick: () => onCategoryClick(item.category)
    },
    /* @__PURE__ */ import_react4.default.createElement(HighlightedText, { text: item.category, terms: allTerms })
  ) : null, favorite ? /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-library-badge mp-library-favorite", "aria-label": t("starred") }, /* @__PURE__ */ import_react4.default.createElement(StarIcon, { size: 12, filled: true }), /* @__PURE__ */ import_react4.default.createElement("span", null, t("starred"))) : null, item.sourcePack ? /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-library-badge mp-library-pack-badge" }, t("packFromBadge"), item.sourcePackName ? ` · ${item.sourcePackName}` : "") : null)), /* @__PURE__ */ import_react4.default.createElement("h3", { className: "mp-library-title" }, /* @__PURE__ */ import_react4.default.createElement(HighlightedText, { text: item.title, terms: allTerms })), /* @__PURE__ */ import_react4.default.createElement("div", { className: `mp-prompt-text ${expanded ? "is-expanded" : isLong ? "is-collapsed" : ""}` }, hasText ? /* @__PURE__ */ import_react4.default.createElement(HighlightedText, { text, terms: textTerms }) : /* @__PURE__ */ import_react4.default.createElement("span", { className: "mp-muted" }, t("noText"))), isLong ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-expand",
      onClick: () => setExpanded((value) => !value),
      "aria-expanded": expanded
    },
    expanded ? t("collapse") : t("expand")
  ) : null, tags.length > 0 ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-card-tags" }, tags.map((tag) => /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      key: tag,
      type: "button",
      className: "mp-tag",
      title: t("filterByTag").replace("{tag}", tag),
      onClick: () => onTagClick(tag)
    },
    /* @__PURE__ */ import_react4.default.createElement(HighlightedText, { text: tag, terms: tagTerms })
  ))) : null, item.note ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-note" }, /* @__PURE__ */ import_react4.default.createElement(NoteIcon, { size: 15 }), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-note-label" }, t("noteLabel")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-note-text" }, /* @__PURE__ */ import_react4.default.createElement(HighlightedText, { text: item.note, terms: noteTerms })))) : null, item.sourcePackSource ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-library-pack-source" }, /* @__PURE__ */ import_react4.default.createElement("span", null, t("packSourceLabel"), ":"), /* @__PURE__ */ import_react4.default.createElement("a", { href: item.sourcePackSource.url || item.sourcePackSource.upstream, target: "_blank", rel: "noreferrer" }, item.sourcePackSource.repository), /* @__PURE__ */ import_react4.default.createElement("span", null, "· ", item.sourcePackSource.license)) : null, item.updateAvailable ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-library-pack-update", role: "status" }, /* @__PURE__ */ import_react4.default.createElement("span", null, t("packUpdateAvailable")), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn",
      disabled: !storageAvailable,
      onClick: () => onUpdateFromPack(item)
    },
    /* @__PURE__ */ import_react4.default.createElement(RefreshIcon, { size: 15 }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, t("packUpdateAction"))
  )) : null, item.edited ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-library-pack-edited", role: "status" }, t("packEditedNotice")) : null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-card-actions" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-btn mp-btn-primary${copied ? " is-copied" : ""}`,
      onClick: () => onCopy(item),
      disabled: !hasText,
      title: hasText ? t("copy") : t("noTextToCopy")
    },
    copied ? /* @__PURE__ */ import_react4.default.createElement(CheckIcon, { size: 16 }) : /* @__PURE__ */ import_react4.default.createElement(CopyIcon, { size: 16 }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, copied ? t("copied") : t("copy"))
  ), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-btn${favorite ? " is-favorite" : ""}`,
      disabled: !storageAvailable,
      "aria-pressed": favorite,
      "aria-label": favorite ? t("removeStar") : t("addStar"),
      title: favorite ? t("removeStar") : t("addStar"),
      onClick: () => onToggleFavorite(item)
    },
    /* @__PURE__ */ import_react4.default.createElement(StarIcon, { size: 16, filled: favorite }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, favorite ? t("starred") : t("star"))
  ), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn",
      disabled: !storageAvailable,
      title: t("libraryEdit"),
      onClick: () => onEdit(item)
    },
    /* @__PURE__ */ import_react4.default.createElement(EditIcon, { size: 16 }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, t("libraryEdit"))
  ), item.source && onOpenSession ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      onClick: () => onOpenSession(item),
      title: t("openSourceSession")
    },
    /* @__PURE__ */ import_react4.default.createElement(ExternalIcon, { size: 16 }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, t("openSourceSession"))
  ) : null, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      disabled: !storageAvailable,
      title: t("libraryDelete"),
      onClick: () => setConfirmDelete(true)
    },
    /* @__PURE__ */ import_react4.default.createElement(TrashIcon, { size: 16 }),
    /* @__PURE__ */ import_react4.default.createElement("span", null, t("libraryDelete"))
  )), confirmDelete ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "mp-library-confirm", role: "alert" }, /* @__PURE__ */ import_react4.default.createElement("span", null, t("libraryDeleteConfirm")), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-danger",
      disabled: !storageAvailable,
      onClick: () => onDelete(item)
    },
    t("libraryDelete")
  ), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "mp-btn mp-btn-ghost", onClick: () => setConfirmDelete(false) }, t("cancel"))) : null);
}

// src/client/LibraryEditor.jsx
var import_react5 = __toESM(require("react"), 1);
function LibraryEditor({
  t,
  item,
  categories,
  tagCounts,
  onClose,
  onSaved
}) {
  const editing = item !== null && item !== void 0;
  const [title, setTitle] = (0, import_react5.useState)(item?.title || "");
  const [text, setText] = (0, import_react5.useState)(item?.text || "");
  const [category, setCategory] = (0, import_react5.useState)(item?.category || "");
  const [tags, setTags] = (0, import_react5.useState)(Array.isArray(item?.tags) ? item.tags : []);
  const [tagInput, setTagInput] = (0, import_react5.useState)("");
  const [tagError, setTagError] = (0, import_react5.useState)("");
  const [favorite, setFavorite] = (0, import_react5.useState)(item?.favorite === true);
  const [note, setNote] = (0, import_react5.useState)(item?.note || "");
  const [busy, setBusy] = (0, import_react5.useState)(false);
  const [error, setError] = (0, import_react5.useState)("");
  (0, import_react5.useEffect)(() => {
    function onKeyDown(event) {
      if (event.key === "Escape" && !busy) onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [busy, onClose]);
  function addTag(raw = tagInput) {
    const tag = String(raw).trim().replace(/^#+/, "").replace(/\s+/g, " ");
    if (tag === "") return;
    if (tag.length > 30) {
      setTagError(t("tagTooLong"));
      return;
    }
    if (tags.length >= 12) {
      setTagError(t("tagLimit"));
      return;
    }
    if (tags.some((existing) => existing.toLowerCase() === tag.toLowerCase())) {
      setTagInput("");
      setTagError("");
      return;
    }
    setTags((current) => [...current, tag]);
    setTagInput("");
    setTagError("");
  }
  function removeTag(tag) {
    setTags((current) => current.filter((existing) => existing !== tag));
  }
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const nextTitle = title.trim();
    if (nextTitle === "") {
      setError(t("libraryTitleRequired"));
      return;
    }
    if (text.trim() === "") {
      setError(t("libraryTextRequired"));
      return;
    }
    setError("");
    setBusy(true);
    try {
      const payload = {
        title: nextTitle,
        text,
        category: category.trim(),
        tags,
        favorite,
        note
      };
      const result = editing ? await apiUpdateLibraryItem(item.id, payload) : await apiCreateLibraryItem(payload);
      onSaved(result.item, editing ? "updated" : "created");
    } catch (saveError) {
      setError(saveError?.message || t("saveFailed"));
      setBusy(false);
    }
  }
  const suggestions = (Array.isArray(tagCounts) ? tagCounts : []).filter((option) => !tags.some((tag) => tag.toLowerCase() === String(option.tag).toLowerCase())).slice(0, 24);
  return /* @__PURE__ */ import_react5.default.createElement(
    "div",
    {
      className: "mp-modal-backdrop",
      onMouseDown: (event) => {
        if (!busy && event.target === event.currentTarget) onClose();
      }
    },
    /* @__PURE__ */ import_react5.default.createElement(
      "div",
      {
        className: "mp-modal mp-library-editor-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": editing ? t("libraryEditTitle") : t("libraryCreateTitle")
      },
      /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-modal-head" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-modal-head-main" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-modal-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react5.default.createElement(LibraryIcon, { size: 22 })), /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("h2", { className: "mp-modal-title" }, editing ? t("libraryEditTitle") : t("libraryCreateTitle")), /* @__PURE__ */ import_react5.default.createElement("p", { className: "mp-modal-subtitle" }, editing ? t("libraryEditSubtitle") : t("libraryCreateSubtitle")))), /* @__PURE__ */ import_react5.default.createElement(
        "button",
        {
          type: "button",
          className: "mp-btn mp-btn-ghost",
          onClick: onClose,
          disabled: busy,
          "aria-label": t("close"),
          title: t("close")
        },
        /* @__PURE__ */ import_react5.default.createElement(XIcon, { size: 17 })
      )),
      /* @__PURE__ */ import_react5.default.createElement("form", { className: "mp-modal-body mp-library-form", onSubmit: submit }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "mp-field", htmlFor: "mp-library-title" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-field-label" }, t("libraryTitleLabel")), /* @__PURE__ */ import_react5.default.createElement(
        "input",
        {
          id: "mp-library-title",
          className: "mp-input mp-input-block",
          value: title,
          onChange: (event) => setTitle(event.target.value),
          placeholder: t("libraryTitlePlaceholder"),
          maxLength: 200,
          disabled: busy,
          autoFocus: true
        }
      )), /* @__PURE__ */ import_react5.default.createElement("label", { className: "mp-field", htmlFor: "mp-library-text" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-field-label" }, t("libraryTextLabel")), /* @__PURE__ */ import_react5.default.createElement(
        "textarea",
        {
          id: "mp-library-text",
          className: "mp-textarea mp-library-textarea",
          value: text,
          onChange: (event) => setText(event.target.value),
          placeholder: t("libraryTextPlaceholder"),
          rows: 9,
          maxLength: 5e4,
          disabled: busy
        }
      )), /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-form-row" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "mp-field", htmlFor: "mp-library-category" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-field-label" }, t("libraryCategoryLabel")), /* @__PURE__ */ import_react5.default.createElement(
        "input",
        {
          id: "mp-library-category",
          className: "mp-input mp-input-block",
          value: category,
          onChange: (event) => setCategory(event.target.value),
          placeholder: t("libraryCategoryPlaceholder"),
          maxLength: 40,
          list: "mp-library-category-options",
          disabled: busy
        }
      ), /* @__PURE__ */ import_react5.default.createElement("datalist", { id: "mp-library-category-options" }, (Array.isArray(categories) ? categories : []).map((option) => /* @__PURE__ */ import_react5.default.createElement("option", { key: option.name, value: option.name })))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-field" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-field-label" }, t("libraryFavoriteLabel")), /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement(
        "button",
        {
          type: "button",
          className: `mp-chip${favorite ? " is-active" : ""}`,
          "aria-pressed": favorite,
          disabled: busy,
          onClick: () => setFavorite((value) => !value)
        },
        /* @__PURE__ */ import_react5.default.createElement(StarIcon, { size: 15, filled: favorite }),
        /* @__PURE__ */ import_react5.default.createElement("span", null, favorite ? t("starred") : t("star"))
      )))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-field" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-field-label" }, t("libraryTagsLabel")), /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-tag-list" }, tags.map((tag) => /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-tag mp-tag-editable", key: tag }, tag, /* @__PURE__ */ import_react5.default.createElement(
        "button",
        {
          type: "button",
          className: "mp-tag-remove",
          "aria-label": `${t("removeTag")}: ${tag}`,
          title: t("removeTag"),
          disabled: busy,
          onClick: () => removeTag(tag)
        },
        /* @__PURE__ */ import_react5.default.createElement(XIcon, { size: 12 })
      )))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-tag-add-row" }, /* @__PURE__ */ import_react5.default.createElement(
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
              addTag();
            }
          },
          placeholder: t("libraryTagInputPlaceholder"),
          maxLength: 30,
          disabled: busy,
          "aria-label": t("libraryTagsLabel")
        }
      ), /* @__PURE__ */ import_react5.default.createElement(
        "button",
        {
          type: "button",
          className: "mp-btn",
          onClick: () => addTag(),
          disabled: busy || tagInput.trim() === ""
        },
        t("addTag")
      )), tagError ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-error-text", role: "alert" }, tagError) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-hint" }, t("libraryTagEditorHint")), suggestions.length > 0 ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-library-suggestions" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-hint" }, t("libraryTagSuggestions")), /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-tag-list" }, suggestions.map((option) => /* @__PURE__ */ import_react5.default.createElement(
        "button",
        {
          key: option.tag,
          type: "button",
          className: "mp-tag mp-library-suggestion",
          disabled: busy,
          onClick: () => addTag(option.tag)
        },
        "+ ",
        option.tag
      )))) : null), /* @__PURE__ */ import_react5.default.createElement("label", { className: "mp-field", htmlFor: "mp-library-note" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "mp-field-label" }, t("libraryNoteLabel")), /* @__PURE__ */ import_react5.default.createElement(
        "textarea",
        {
          id: "mp-library-note",
          className: "mp-textarea",
          value: note,
          onChange: (event) => setNote(event.target.value),
          placeholder: t("libraryNotePlaceholder"),
          rows: 3,
          maxLength: 4e3,
          disabled: busy
        }
      )), error !== "" ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-banner mp-banner-error", role: "alert" }, /* @__PURE__ */ import_react5.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("p", null, error))) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "mp-editor-actions mp-library-editor-actions" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "mp-btn mp-btn-ghost", onClick: onClose, disabled: busy }, t("cancel")), /* @__PURE__ */ import_react5.default.createElement("button", { type: "submit", className: "mp-btn mp-btn-primary", disabled: busy }, busy ? t("saving") : t("save"))))
    )
  );
}

// src/client/PackBrowser.jsx
var import_react6 = __toESM(require("react"), 1);
function PackSource({ source, t }) {
  if (!source) return null;
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-source" }, /* @__PURE__ */ import_react6.default.createElement("span", null, t("packSourceLabel"), ":"), /* @__PURE__ */ import_react6.default.createElement("a", { href: source.url || source.upstream, target: "_blank", rel: "noreferrer" }, source.repository), /* @__PURE__ */ import_react6.default.createElement("span", null, "· ", source.license), source.upstream ? /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("span", null, "·"), /* @__PURE__ */ import_react6.default.createElement("a", { href: source.upstream, target: "_blank", rel: "noreferrer" }, t("packSourceUpstream"))) : null);
}
function PackItemCard({
  item,
  t,
  terms,
  copied,
  importing,
  onCopy,
  onImport,
  onTagClick,
  onCategoryClick
}) {
  const [expanded, setExpanded] = (0, import_react6.useState)(false);
  const text = typeof item.text === "string" ? item.text : "";
  const isLong = text.length > 360 || text.split("\n").length > 6;
  return /* @__PURE__ */ import_react6.default.createElement("article", { className: "mp-card mp-pack-item" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-library-top" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-library-badges" }, item.category ? /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-library-badge mp-library-category",
      title: t("libraryFilterCategory").replace("{category}", item.category),
      onClick: () => onCategoryClick(item.category)
    },
    item.category
  ) : null)), /* @__PURE__ */ import_react6.default.createElement("h3", { className: "mp-library-title" }, item.title), /* @__PURE__ */ import_react6.default.createElement("div", { className: `mp-prompt-text ${expanded ? "is-expanded" : isLong ? "is-collapsed" : ""}` }, text !== "" ? /* @__PURE__ */ import_react6.default.createElement(HighlightedText, { text, terms }) : /* @__PURE__ */ import_react6.default.createElement("span", { className: "mp-muted" }, t("noText"))), isLong ? /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "mp-expand", onClick: () => setExpanded((value) => !value), "aria-expanded": expanded }, expanded ? t("collapse") : t("expand")) : null, Array.isArray(item.tags) && item.tags.length > 0 ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-card-tags" }, item.tags.map((tag) => /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      key: tag,
      type: "button",
      className: "mp-tag",
      title: t("filterByTag").replace("{tag}", tag),
      onClick: () => onTagClick(tag)
    },
    tag
  ))) : null, item.note ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-note" }, /* @__PURE__ */ import_react6.default.createElement(LibraryIcon, { size: 15 }), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-note-label" }, t("noteLabel")), /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-note-text" }, item.note))) : null, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-card-actions" }, /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-btn mp-btn-primary${copied ? " is-copied" : ""}`,
      onClick: () => onCopy(item),
      disabled: text === "",
      title: text !== "" ? t("copy") : t("noTextToCopy")
    },
    copied ? /* @__PURE__ */ import_react6.default.createElement(CheckIcon, { size: 16 }) : /* @__PURE__ */ import_react6.default.createElement(CopyIcon, { size: 16 }),
    /* @__PURE__ */ import_react6.default.createElement("span", null, copied ? t("copied") : t("copy"))
  ), /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn",
      disabled: importing !== null,
      title: t("packImportOne"),
      onClick: () => onImport(item)
    },
    /* @__PURE__ */ import_react6.default.createElement(DownloadIcon, { size: 16 }),
    /* @__PURE__ */ import_react6.default.createElement("span", null, importing === item.id ? t("packImporting") : t("packImportOne"))
  )));
}
function importSummary(t, result) {
  const parts = [];
  if (result.created > 0) parts.push(t("packImportedCreated").replace("{n}", String(result.created)));
  if (result.updated > 0) parts.push(t("packImportedUpdated").replace("{n}", String(result.updated)));
  if (result.edited > 0) parts.push(t("packImportedEdited").replace("{n}", String(result.edited)));
  if (result.skipped > 0 && result.edited === 0) parts.push(t("packImportedSkipped").replace("{n}", String(result.skipped)));
  return parts.length > 0 ? parts.join(" · ") : t("packImportedNothing");
}
function PackBrowser({ t, showToast, onLibraryChanged, onCountChange }) {
  const [packs, setPacks] = (0, import_react6.useState)([]);
  const [listLoading, setListLoading] = (0, import_react6.useState)(true);
  const [listError, setListError] = (0, import_react6.useState)("");
  const [listReloadKey, setListReloadKey] = (0, import_react6.useState)(0);
  const [selectedId, setSelectedId] = (0, import_react6.useState)(null);
  const [detail, setDetail] = (0, import_react6.useState)(null);
  const [detailLoading, setDetailLoading] = (0, import_react6.useState)(false);
  const [detailLoadingMore, setDetailLoadingMore] = (0, import_react6.useState)(false);
  const [detailError, setDetailError] = (0, import_react6.useState)("");
  const [detailReloadKey, setDetailReloadKey] = (0, import_react6.useState)(0);
  const [queryInput, setQueryInput] = (0, import_react6.useState)("");
  const [query, setQuery] = (0, import_react6.useState)("");
  const [category, setCategory] = (0, import_react6.useState)("");
  const [importingKey, setImportingKey] = (0, import_react6.useState)(null);
  const [copiedId, setCopiedId] = (0, import_react6.useState)(null);
  const copiedTimer = (0, import_react6.useRef)(null);
  const requestSeq = (0, import_react6.useRef)(0);
  (0, import_react6.useEffect)(() => {
    let active = true;
    setListLoading(true);
    setListError("");
    apiGetPacks().then((result) => {
      if (!active) return;
      const nextPacks = result.packs || [];
      setPacks(nextPacks);
      onCountChange?.(nextPacks.length);
    }).catch((loadError) => {
      if (active) setListError(loadError?.message || t("packErrorTitle"));
    }).finally(() => {
      if (active) setListLoading(false);
    });
    return () => {
      active = false;
    };
  }, [listReloadKey, t, onCountChange]);
  (0, import_react6.useEffect)(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 250);
    return () => clearTimeout(timer);
  }, [queryInput]);
  (0, import_react6.useEffect)(() => {
    if (selectedId === null) {
      setDetail(null);
      setDetailError("");
      setDetailLoading(false);
      setDetailLoadingMore(false);
      return void 0;
    }
    let active = true;
    const seq = ++requestSeq.current;
    setDetailLoading(true);
    setDetailLoadingMore(false);
    setDetailError("");
    apiGetPack(selectedId, { q: query, category }).then((result) => {
      if (active && seq === requestSeq.current) setDetail(result);
    }).catch((loadError) => {
      if (active && seq === requestSeq.current) setDetailError(loadError?.message || t("packErrorTitle"));
    }).finally(() => {
      if (active && seq === requestSeq.current) setDetailLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selectedId, query, category, detailReloadKey, t]);
  const terms = (0, import_react6.useMemo)(() => query.trim() === "" ? [] : query.trim().split(/\s+/), [query]);
  function openPack(packId) {
    setSelectedId(packId);
    setDetail(null);
    setDetailError("");
    setDetailLoadingMore(false);
    setQueryInput("");
    setQuery("");
    setCategory("");
  }
  function closePack() {
    setSelectedId(null);
    setDetail(null);
    setDetailError("");
    setDetailLoadingMore(false);
    setQueryInput("");
    setQuery("");
    setCategory("");
  }
  async function handleCopy(item) {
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
  }
  async function handleImport(itemIds, key) {
    if (selectedId === null || importingKey !== null) return;
    setImportingKey(key);
    try {
      const result = await apiLibraryFromPack(selectedId, itemIds);
      showToast(importSummary(t, result), "success");
      onLibraryChanged?.();
    } catch (importError) {
      showToast(importError?.message || t("packImportFailed"), "error");
    } finally {
      setImportingKey(null);
    }
  }
  async function loadMoreDetail() {
    if (!detail || detailLoadingMore || !detail.hasMore || selectedId === null) return;
    const seq = requestSeq.current;
    setDetailLoadingMore(true);
    try {
      const next = await apiGetPack(selectedId, { q: query, category, page: detail.page + 1 });
      if (seq !== requestSeq.current) return;
      setDetail((current) => current && current.page === detail.page ? { ...next, items: [...current.items, ...next.items] } : current);
    } catch (loadError) {
      if (seq === requestSeq.current) showToast(loadError?.message || t("packErrorTitle"), "error");
    } finally {
      if (seq === requestSeq.current) setDetailLoadingMore(false);
    }
  }
  if (selectedId === null) {
    return /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-browser" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-main-head" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-main-heading" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-kicker" }, t("libraryTabPacks")), /* @__PURE__ */ import_react6.default.createElement("h2", { className: "mp-main-title" }, t("packsListTitle"))), /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-result-meta" }, packs.length > 0 ? /* @__PURE__ */ import_react6.default.createElement("span", null, t("packCount").replace("{n}", String(packs.length))) : null, /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "mp-btn mp-btn-ghost", onClick: () => setListReloadKey((key) => key + 1), title: t("refresh") }, /* @__PURE__ */ import_react6.default.createElement(RefreshIcon, { size: 16, className: listLoading ? "mp-spin" : "" }), /* @__PURE__ */ import_react6.default.createElement("span", null, t("refresh"))))), listLoading && packs.length === 0 ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-muted mp-library-loading" }, t("loading")) : null, listError !== "" ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-banner mp-banner-error", role: "alert" }, /* @__PURE__ */ import_react6.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("strong", null, t("packErrorTitle")), /* @__PURE__ */ import_react6.default.createElement("p", null, listError)), /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setListReloadKey((key) => key + 1) }, t("retry"))) : null, !listLoading && listError === "" && packs.length === 0 ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-empty" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-empty-icon" }, /* @__PURE__ */ import_react6.default.createElement(InboxIcon, { size: 26 })), /* @__PURE__ */ import_react6.default.createElement("h3", { className: "mp-empty-title" }, t("packEmptyTitle")), /* @__PURE__ */ import_react6.default.createElement("p", { className: "mp-empty-body" }, t("packEmptyBody"))) : null, packs.length > 0 ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-grid" }, packs.map((pack) => /* @__PURE__ */ import_react6.default.createElement("article", { className: "mp-pack-card", key: pack.id }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-card-head" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react6.default.createElement(SparkIcon, { size: 21 })), /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-card-main" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-kicker" }, pack.category, " · ", t("packItemCount").replace("{n}", String(pack.itemCount)), " · ", t("packVersion").replace("{version}", pack.version)), /* @__PURE__ */ import_react6.default.createElement("h3", { className: "mp-pack-title" }, pack.name), /* @__PURE__ */ import_react6.default.createElement("p", { className: "mp-pack-desc" }, pack.description))), pack.tags.length > 0 ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-card-tags" }, pack.tags.map((tag) => /* @__PURE__ */ import_react6.default.createElement("span", { className: "mp-tag", key: tag }, tag))) : null, /* @__PURE__ */ import_react6.default.createElement(PackSource, { source: pack.source, t }), /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-card-actions" }, /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => openPack(pack.id) }, /* @__PURE__ */ import_react6.default.createElement(LibraryIcon, { size: 16 }), /* @__PURE__ */ import_react6.default.createElement("span", null, t("packOpen"))))))) : null);
  }
  const categories = detail?.categories || [];
  const categoryOptions = category && !categories.some((option) => option.name === category) ? [{ name: category, count: 0 }, ...categories] : categories;
  const hasFilters = query !== "" || category !== "";
  const filteredIds = detail ? detail.matchedItemIds || detail.items.map((item) => item.id) : [];
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-browser" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-main-head" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-main-heading" }, /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "mp-link-btn mp-pack-back", onClick: closePack }, "← ", t("packBack")), detail ? /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-kicker" }, detail.category, " · ", t("packVersion").replace("{version}", detail.version)), /* @__PURE__ */ import_react6.default.createElement("h2", { className: "mp-main-title" }, detail.name)) : /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-kicker" }, t("libraryTabPacks"))), detail ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-result-meta" }, /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-primary",
      disabled: importingKey !== null || detail.total === 0,
      onClick: () => void handleImport(hasFilters ? filteredIds : void 0, "all")
    },
    /* @__PURE__ */ import_react6.default.createElement(DownloadIcon, { size: 16 }),
    /* @__PURE__ */ import_react6.default.createElement("span", null, importingKey === "all" ? t("packImporting") : hasFilters ? t("packImportFiltered") : t("packImportAll"))
  )) : null), detail ? /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("p", { className: "mp-pack-desc mp-pack-detail-desc" }, detail.description), detail.tags.length > 0 ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-card-tags mp-pack-detail-tags" }, detail.tags.map((tag) => /* @__PURE__ */ import_react6.default.createElement("span", { className: "mp-tag", key: tag }, tag))) : null, /* @__PURE__ */ import_react6.default.createElement(PackSource, { source: detail.source, t })) : null, detailLoading && detail === null ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-muted mp-library-loading" }, t("loading")) : null, detailError !== "" ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-banner mp-banner-error", role: "alert" }, /* @__PURE__ */ import_react6.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("strong", null, t("packErrorTitle")), /* @__PURE__ */ import_react6.default.createElement("p", null, detailError)), /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setDetailReloadKey((key) => key + 1) }, t("retry"))) : null, detail ? /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("section", { className: "mp-toolbar", "aria-label": t("packSearchAria") }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-search-row" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-search-wrap" }, /* @__PURE__ */ import_react6.default.createElement(SearchIcon, { size: 18, className: "mp-search-icon" }), /* @__PURE__ */ import_react6.default.createElement(
    "input",
    {
      className: "mp-search-input",
      type: "search",
      value: queryInput,
      onChange: (event) => setQueryInput(event.target.value),
      placeholder: t("packSearchPlaceholder"),
      "aria-label": t("packSearchAria"),
      autoComplete: "off",
      spellCheck: "false"
    }
  ), queryInput !== "" ? /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-search-clear",
      onClick: () => {
        setQueryInput("");
        setQuery("");
      },
      "aria-label": t("clearSearch"),
      title: t("clearSearch")
    },
    /* @__PURE__ */ import_react6.default.createElement(XIcon, { size: 15 })
  ) : null)), /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-filter-row" }, /* @__PURE__ */ import_react6.default.createElement(
    "select",
    {
      className: "mp-select mp-select-wide",
      value: category,
      onChange: (event) => setCategory(event.target.value),
      "aria-label": t("libraryCategory")
    },
    /* @__PURE__ */ import_react6.default.createElement("option", { value: "" }, t("packAllCategories")),
    categoryOptions.map((option) => /* @__PURE__ */ import_react6.default.createElement("option", { key: option.name, value: option.name }, option.name, " (", option.count, ")"))
  ), /* @__PURE__ */ import_react6.default.createElement("span", { className: "mp-pack-count" }, hasFilters ? t("matchedCount").replace("{n}", String(detail.total)) : t("packItemCount").replace("{n}", String(detail.total))), hasFilters ? /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-link-btn",
      onClick: () => {
        setQueryInput("");
        setQuery("");
        setCategory("");
      }
    },
    t("clearFilters")
  ) : null)), detailLoading ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-muted mp-library-loading" }, t("loading")) : null, detail.total === 0 ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-empty" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-empty-icon" }, /* @__PURE__ */ import_react6.default.createElement(InboxIcon, { size: 26 })), /* @__PURE__ */ import_react6.default.createElement("h3", { className: "mp-empty-title" }, t("packNoMatchesTitle")), /* @__PURE__ */ import_react6.default.createElement("p", { className: "mp-empty-body" }, t("packNoMatchesBody")), hasFilters ? /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-primary",
      onClick: () => {
        setQueryInput("");
        setQuery("");
        setCategory("");
      }
    },
    t("clearFilters")
  ) : null) : /* @__PURE__ */ import_react6.default.createElement("div", { className: `mp-card-list mp-card-grid-pack${detailLoading ? " is-refreshing" : ""}` }, detail.items.map((item) => /* @__PURE__ */ import_react6.default.createElement(
    PackItemCard,
    {
      key: item.id,
      item,
      t,
      terms,
      copied: copiedId === item.id,
      importing: importingKey,
      onCopy: handleCopy,
      onImport: (entry) => void handleImport([entry.id], entry.id),
      onTagClick: (nextTag) => {
        setQueryInput(nextTag);
        setQuery(nextTag);
        setCategory("");
      },
      onCategoryClick: (nextCategory) => setCategory((current) => current === nextCategory ? "" : nextCategory)
    }
  ))), detail.hasMore ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "mp-pack-more" }, /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn",
      disabled: detailLoadingMore,
      onClick: () => void loadMoreDetail()
    },
    detailLoadingMore ? t("loadingMore") : t("loadMore")
  ), /* @__PURE__ */ import_react6.default.createElement("span", { className: "mp-muted" }, t("packShownCount").replace("{shown}", String(detail.items.length)).replace("{total}", String(detail.total)))) : null) : null);
}

// src/host/query.js
var QUERY_MAX_TERMS = 12;
var QUERY_MAX_FILTERS = 12;
var SEARCH_SCOPES = Object.freeze(["text", "note", "tags", "all"]);
function emptyQuery() {
  return {
    include: [],
    exclude: [],
    tags: [],
    excludeTags: [],
    sessions: [],
    excludeSessions: [],
    after: void 0,
    before: void 0
  };
}
function tokenize(input) {
  const tokens = [];
  let current = [];
  let quote = null;
  for (const char of input.trim()) {
    if (quote !== null) {
      if (char === quote) quote = null;
      else current.push({ char, quoted: true });
      continue;
    }
    if (char === '"' || char === "“" || char === "”") {
      quote = char === "“" || char === "”" ? "”" : '"';
      continue;
    }
    if (/\s/.test(char)) {
      if (current.length > 0) tokens.push(current);
      current = [];
      continue;
    }
    current.push({ char, quoted: false });
  }
  if (current.length > 0) tokens.push(current);
  return tokens;
}
function addUnique(list, value, max) {
  const key = value.toLowerCase();
  if (list.some((item) => item.toLowerCase() === key)) return;
  if (list.length < max) list.push(value);
}
function localDay(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match === null) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const start = new Date(year, month - 1, day);
  if (start.getFullYear() !== year || start.getMonth() !== month - 1 || start.getDate() !== day) return null;
  const end = new Date(year, month - 1, day + 1).getTime() - 1;
  return { start: start.getTime(), end };
}
function parseQuery(input) {
  const query = emptyQuery();
  if (typeof input !== "string") return query;
  for (const token of tokenize(input)) {
    let begin = 0;
    let finish = token.length;
    while (begin < finish && /\s/.test(token[begin].char)) begin += 1;
    while (finish > begin && /\s/.test(token[finish - 1].char)) finish -= 1;
    const parts = token.slice(begin, finish);
    const text = parts.map((part) => part.char).join("");
    if (text === "") continue;
    let negated = false;
    let bodyStart = 0;
    if (text.length > 1 && text.startsWith("-") && parts[0].quoted === false) {
      negated = true;
      bodyStart = 1;
    }
    if (negated) {
      while (bodyStart < parts.length && /\s/.test(parts[bodyStart].char)) bodyStart += 1;
    }
    const body = text.slice(bodyStart);
    if (body === "") continue;
    const colon = body.indexOf(":");
    const prefix = colon > 0 ? body.slice(0, colon).toLowerCase() : "";
    const value = colon > 0 ? body.slice(colon + 1).trim() : "";
    const quotedPrefix = colon > 0 && parts.slice(bodyStart, bodyStart + colon).some((part) => part.quoted);
    const operator = colon > 0 && !quotedPrefix;
    if (operator && prefix === "tag" && value !== "") {
      addUnique(negated ? query.excludeTags : query.tags, value, QUERY_MAX_FILTERS);
      continue;
    }
    if (operator && prefix === "session" && value !== "") {
      addUnique(negated ? query.excludeSessions : query.sessions, value, QUERY_MAX_FILTERS);
      continue;
    }
    if (operator && !negated && (prefix === "after" || prefix === "before") && value !== "") {
      const range = localDay(value);
      if (range !== null) {
        if (prefix === "after") {
          query.after = query.after === void 0 ? range.start : Math.max(query.after, range.start);
        } else {
          query.before = query.before === void 0 ? range.end : Math.min(query.before, range.end);
        }
        continue;
      }
    }
    if (negated) addUnique(query.exclude, body, QUERY_MAX_TERMS);
    else addUnique(query.include, body, QUERY_MAX_TERMS);
  }
  return query;
}
function parseTerms(query) {
  return parseQuery(query).include;
}

// src/client/LibraryApp.jsx
var PAGE_SIZE = 40;
var EMPTY_STATS = { total: 0, favorites: 0, categories: 0, tags: 0 };
function LibraryApp({ t, view = "library", onNavigate, onOpenSession, onCountChange, onPackCountChange }) {
  const [queryInput, setQueryInput] = (0, import_react7.useState)("");
  const [query, setQuery] = (0, import_react7.useState)("");
  const [category, setCategory] = (0, import_react7.useState)("");
  const [tag, setTag] = (0, import_react7.useState)("");
  const [favoriteOnly, setFavoriteOnly] = (0, import_react7.useState)(false);
  const [scope, setScope] = (0, import_react7.useState)("all");
  const [sort, setSort] = (0, import_react7.useState)("newest");
  const [data, setData] = (0, import_react7.useState)(null);
  const [items, setItems] = (0, import_react7.useState)([]);
  const [page, setPage] = (0, import_react7.useState)(1);
  const [loading, setLoading] = (0, import_react7.useState)(true);
  const [loadingMore, setLoadingMore] = (0, import_react7.useState)(false);
  const [error, setError] = (0, import_react7.useState)("");
  const [reloadKey, setReloadKey] = (0, import_react7.useState)(0);
  const [toast, setToast] = (0, import_react7.useState)(null);
  const [copiedId, setCopiedId] = (0, import_react7.useState)(null);
  const [editor, setEditor] = (0, import_react7.useState)(null);
  const [importState, setImportState] = (0, import_react7.useState)(null);
  const [importBusy, setImportBusy] = (0, import_react7.useState)(false);
  const searchRef = (0, import_react7.useRef)(null);
  const fileInputRef = (0, import_react7.useRef)(null);
  const toastTimer = (0, import_react7.useRef)(null);
  const copiedTimer = (0, import_react7.useRef)(null);
  const sseTimer = (0, import_react7.useRef)(null);
  const requestSeq = (0, import_react7.useRef)(0);
  (0, import_react7.useEffect)(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 250);
    return () => clearTimeout(timer);
  }, [queryInput]);
  const filters = (0, import_react7.useMemo)(() => ({
    q: query,
    category,
    tag,
    favoriteOnly,
    scope,
    sort
  }), [query, category, tag, favoriteOnly, scope, sort]);
  const hasActiveFilters = query !== "" || category !== "" || tag !== "" || favoriteOnly || scope !== "all";
  const showToast = (0, import_react7.useCallback)((message, tone = "success") => {
    setToast({ message, tone });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  (0, import_react7.useEffect)(() => {
    let active = true;
    const controller = new AbortController();
    const seq = ++requestSeq.current;
    setLoading(true);
    setLoadingMore(false);
    setError("");
    apiGetLibrary(filters, 1, PAGE_SIZE, controller.signal).then((state) => {
      if (!active || seq !== requestSeq.current) return;
      setData(state);
      setItems(state.items);
      setPage(1);
    }).catch((fetchError) => {
      if (!active || seq !== requestSeq.current || fetchError?.name === "AbortError") return;
      setError(fetchError?.message || t("libraryErrorTitle"));
    }).finally(() => {
      if (active && seq === requestSeq.current) setLoading(false);
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, [filters, reloadKey, t]);
  (0, import_react7.useEffect)(() => {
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
  (0, import_react7.useEffect)(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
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
  const handleLoadMore = (0, import_react7.useCallback)(async () => {
    if (loadingMore || loading || !data?.hasMore) return;
    const seq = requestSeq.current;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const next = await apiGetLibrary(filters, nextPage, PAGE_SIZE);
      if (seq !== requestSeq.current) return;
      setData((previous) => previous ? { ...previous, ...next, items: previous.items } : next);
      setItems((previous) => [...previous, ...next.items]);
      setPage(nextPage);
    } catch (loadError) {
      if (seq !== requestSeq.current) return;
      showToast(loadError?.message || t("libraryErrorTitle"), "error");
    } finally {
      if (seq === requestSeq.current) setLoadingMore(false);
    }
  }, [data, filters, loading, loadingMore, page, showToast, t]);
  const handleCopy = (0, import_react7.useCallback)(async (item) => {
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
  const handleToggleFavorite = (0, import_react7.useCallback)(async (item) => {
    try {
      const result = await apiUpdateLibraryItem(item.id, { favorite: !item.favorite });
      setItems((previous) => previous.map((entry) => entry.id === item.id ? result.item : entry));
      setData((previous) => previous ? {
        ...previous,
        items: previous.items.map((entry) => entry.id === item.id ? result.item : entry),
        stats: {
          ...previous.stats,
          favorites: Math.max(0, previous.stats.favorites + (result.item.favorite ? 1 : -1))
        }
      } : previous);
      if (favoriteOnly) setReloadKey((key) => key + 1);
    } catch (favoriteError) {
      showToast(favoriteError?.message || t("saveFailed"), "error");
    }
  }, [favoriteOnly, showToast, t]);
  const handleDelete = (0, import_react7.useCallback)(async (item) => {
    try {
      await apiDeleteLibraryItem(item.id);
      setReloadKey((key) => key + 1);
      showToast(t("libraryDeletedToast"), "success");
    } catch (deleteError) {
      showToast(deleteError?.message || t("libraryDeleteFailed"), "error");
    }
  }, [showToast, t]);
  const handleUpdateFromPack = (0, import_react7.useCallback)(async (item) => {
    try {
      const result = await apiLibraryFromPack(item.sourcePack.id, [item.sourcePack.itemId], true);
      setReloadKey((key) => key + 1);
      if (result.updated > 0) showToast(t("packUpdateDone"), "success");
      else if (result.edited > 0) showToast(t("packUpdateEdited"), "error");
      else showToast(t("packAlreadyCurrent"), "success");
    } catch (updateError) {
      showToast(updateError?.message || t("packUpdateFailed"), "error");
    }
  }, [showToast, t]);
  const handleEditorSaved = (0, import_react7.useCallback)((item, mode) => {
    setEditor(null);
    setReloadKey((key) => key + 1);
    showToast(mode === "created" ? t("libraryCreatedToast") : t("libraryUpdatedToast"), "success");
  }, [showToast, t]);
  const handleExport = (0, import_react7.useCallback)(async (format) => {
    try {
      const content = await apiExportLibrary(filters, format);
      downloadText(
        `dsh-my-prompt-library-${fileTimestamp()}.${format === "json" ? "json" : "md"}`,
        content,
        format === "json" ? "application/json;charset=utf-8" : "text/markdown;charset=utf-8"
      );
      showToast(t("exportDone"), "success");
    } catch (exportError) {
      showToast(exportError?.message || t("exportFailed"), "error");
    }
  }, [filters, showToast, t]);
  const importDoneMessage = (0, import_react7.useCallback)((result) => t("libraryImportDone").replace("{imported}", String(result.imported)).replace("{skipped}", String(result.skipped)), [t]);
  const finishImport = (0, import_react7.useCallback)(async (payload, onConflict) => {
    setImportBusy(true);
    try {
      const result = await apiImportLibrary(payload, onConflict);
      if (result.needsConflictChoice) {
        setImportState({ payload, conflicts: result.conflicts, total: result.total });
        return;
      }
      setImportState(null);
      setReloadKey((key) => key + 1);
      showToast(importDoneMessage(result), "success");
    } catch (importError) {
      showToast(importError?.message || t("libraryImportFailed"), "error");
    } finally {
      setImportBusy(false);
    }
  }, [importDoneMessage, showToast, t]);
  async function handleImportFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    let payload;
    try {
      payload = JSON.parse(await file.text());
    } catch {
      showToast(t("libraryImportInvalid"), "error");
      return;
    }
    await finishImport(payload, null);
  }
  async function resolveImport(choice) {
    if (!importState || importBusy) return;
    await finishImport(importState.payload, choice);
  }
  const clearFilters = (0, import_react7.useCallback)(() => {
    setQueryInput("");
    setQuery("");
    setCategory("");
    setTag("");
    setFavoriteOnly(false);
    setScope("all");
  }, []);
  function clearSearch() {
    setQueryInput("");
    setQuery("");
    searchRef.current?.focus();
  }
  const stats = data?.stats || EMPTY_STATS;
  const categories = data?.categories || [];
  const tagCounts = data?.tagCounts || [];
  const categoryOptions = category && !categories.some((option) => option.name === category) ? [{ name: category, count: 0 }, ...categories] : categories;
  const tagOptions = tag && !tagCounts.some((option) => option.tag === tag) ? [{ tag, count: 0 }, ...tagCounts] : tagCounts;
  const terms = (0, import_react7.useMemo)(() => parseTerms(query), [query]);
  const placeholder = scope === "text" ? t("searchScopeTextPlaceholder") : scope === "note" ? t("searchScopeNotePlaceholder") : scope === "tags" ? t("searchScopeTagsPlaceholder") : t("librarySearchPlaceholder");
  const hasItems = items.length > 0;
  const showInitialLoading = loading && !data;
  const showErrorState = error !== "" && !hasItems;
  const showEmptyState = !loading && !error && !hasItems && data !== null;
  const libraryEmpty = showEmptyState && data.total === 0 && !hasActiveFilters;
  const storageAvailable = data?.storageAvailable !== false;
  (0, import_react7.useEffect)(() => {
    if (data) onCountChange?.(data.total);
  }, [data, onCountChange]);
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-library-view" }, view === "library" ? /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-library-actions" }, /* @__PURE__ */ import_react7.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      onClick: () => setReloadKey((key) => key + 1),
      title: t("refresh")
    },
    /* @__PURE__ */ import_react7.default.createElement(RefreshIcon, { size: 17, className: loading && data ? "mp-spin" : "" }),
    /* @__PURE__ */ import_react7.default.createElement("span", null, t("refresh"))
  ), /* @__PURE__ */ import_react7.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-primary",
      onClick: () => setEditor({ item: null }),
      disabled: !storageAvailable,
      title: storageAvailable ? t("libraryNew") : t("storageUnavailableTitle")
    },
    /* @__PURE__ */ import_react7.default.createElement(PlusIcon, { size: 17 }),
    /* @__PURE__ */ import_react7.default.createElement("span", null, t("libraryNew"))
  ), /* @__PURE__ */ import_react7.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      onClick: () => fileInputRef.current?.click(),
      disabled: !storageAvailable,
      title: storageAvailable ? t("libraryImport") : t("storageUnavailableTitle")
    },
    /* @__PURE__ */ import_react7.default.createElement(UploadIcon, { size: 17 }),
    /* @__PURE__ */ import_react7.default.createElement("span", null, t("libraryImport"))
  ), /* @__PURE__ */ import_react7.default.createElement("details", { className: "mp-export" }, /* @__PURE__ */ import_react7.default.createElement("summary", { className: "mp-btn mp-btn-ghost" }, /* @__PURE__ */ import_react7.default.createElement(DownloadIcon, { size: 17 }), /* @__PURE__ */ import_react7.default.createElement("span", null, t("export"))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-export-menu" }, /* @__PURE__ */ import_react7.default.createElement(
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
  ), /* @__PURE__ */ import_react7.default.createElement(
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
  ))), /* @__PURE__ */ import_react7.default.createElement(
    "input",
    {
      ref: fileInputRef,
      type: "file",
      accept: "application/json,.json",
      hidden: true,
      "aria-label": t("libraryImport"),
      onChange: handleImportFile
    }
  )), /* @__PURE__ */ import_react7.default.createElement("section", { className: "mp-stats mp-stats-4", "aria-label": t("libraryTitle") }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-stat" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "mp-stat-label" }, t("libraryStatsTotal")), /* @__PURE__ */ import_react7.default.createElement("strong", { className: "mp-stat-value" }, stats.total)), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-stat" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "mp-stat-label" }, t("statsStarred")), /* @__PURE__ */ import_react7.default.createElement("strong", { className: "mp-stat-value" }, stats.favorites)), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-stat" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "mp-stat-label" }, t("libraryStatsCategories")), /* @__PURE__ */ import_react7.default.createElement("strong", { className: "mp-stat-value" }, stats.categories)), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-stat" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "mp-stat-label" }, t("statsTags")), /* @__PURE__ */ import_react7.default.createElement("strong", { className: "mp-stat-value" }, stats.tags))), /* @__PURE__ */ import_react7.default.createElement("section", { className: "mp-toolbar", "aria-label": t("librarySearchAria") }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-search-row" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-search-wrap" }, /* @__PURE__ */ import_react7.default.createElement(SearchIcon, { size: 18, className: "mp-search-icon" }), /* @__PURE__ */ import_react7.default.createElement(
    "input",
    {
      ref: searchRef,
      className: "mp-search-input",
      type: "search",
      value: queryInput,
      onChange: (event) => setQueryInput(event.target.value),
      placeholder,
      "aria-label": t("librarySearchAria"),
      autoComplete: "off",
      spellCheck: "false"
    }
  ), queryInput !== "" ? /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-search-clear", onClick: clearSearch, "aria-label": t("clearSearch"), title: t("clearSearch") }, /* @__PURE__ */ import_react7.default.createElement(XIcon, { size: 15 })) : null, /* @__PURE__ */ import_react7.default.createElement("kbd", { className: "mp-kbd", "aria-hidden": "true" }, shortcutLabel())), /* @__PURE__ */ import_react7.default.createElement("label", { className: "mp-sort" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "mp-sr-only" }, t("sort")), /* @__PURE__ */ import_react7.default.createElement("select", { className: "mp-select", value: sort, onChange: (event) => setSort(event.target.value), "aria-label": t("sort") }, /* @__PURE__ */ import_react7.default.createElement("option", { value: "newest" }, t("sortNewest")), /* @__PURE__ */ import_react7.default.createElement("option", { value: "oldest" }, t("sortOldest")), /* @__PURE__ */ import_react7.default.createElement("option", { value: "title" }, t("librarySortTitle"))))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-filter-row" }, /* @__PURE__ */ import_react7.default.createElement(
    "select",
    {
      className: "mp-select mp-select-wide",
      value: category,
      onChange: (event) => setCategory(event.target.value),
      "aria-label": t("libraryCategory")
    },
    /* @__PURE__ */ import_react7.default.createElement("option", { value: "" }, t("libraryAllCategories")),
    categoryOptions.map((option) => /* @__PURE__ */ import_react7.default.createElement("option", { key: option.name, value: option.name }, option.name, " (", option.count, ")"))
  ), /* @__PURE__ */ import_react7.default.createElement(
    "select",
    {
      className: "mp-select",
      value: tag,
      onChange: (event) => setTag(event.target.value),
      "aria-label": t("tagsFilter")
    },
    /* @__PURE__ */ import_react7.default.createElement("option", { value: "" }, t("allTags")),
    tagOptions.map((option) => /* @__PURE__ */ import_react7.default.createElement("option", { key: option.tag, value: option.tag }, option.tag, " (", option.count, ")"))
  ), /* @__PURE__ */ import_react7.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-chip${favoriteOnly ? " is-active" : ""}`,
      "aria-pressed": favoriteOnly,
      onClick: () => setFavoriteOnly((value) => !value)
    },
    /* @__PURE__ */ import_react7.default.createElement(StarIcon, { size: 15, filled: favoriteOnly }),
    /* @__PURE__ */ import_react7.default.createElement("span", null, t("onlyStarred"))
  ), /* @__PURE__ */ import_react7.default.createElement("label", { className: "mp-scope-filter" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "mp-scope-label" }, t("searchScope")), /* @__PURE__ */ import_react7.default.createElement(
    "select",
    {
      className: "mp-select mp-scope-select",
      value: scope,
      onChange: (event) => setScope(event.target.value),
      "aria-label": t("searchScope"),
      title: t("searchScopeHint")
    },
    /* @__PURE__ */ import_react7.default.createElement("option", { value: "all" }, t("scopeAll")),
    /* @__PURE__ */ import_react7.default.createElement("option", { value: "text" }, t("scopeText")),
    /* @__PURE__ */ import_react7.default.createElement("option", { value: "note" }, t("scopeNote")),
    /* @__PURE__ */ import_react7.default.createElement("option", { value: "tags" }, t("scopeTags"))
  )), hasActiveFilters ? /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-link-btn", onClick: clearFilters }, t("clearFilters")) : null), /* @__PURE__ */ import_react7.default.createElement("p", { className: "mp-query-help" }, t("queryHintLibrary"))), data && data.storageAvailable === false ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-banner mp-banner-warn", role: "status" }, /* @__PURE__ */ import_react7.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("strong", null, t("storageUnavailableTitle")), /* @__PURE__ */ import_react7.default.createElement("p", null, t("libraryStorageUnavailableBody").replace("{detail}", data.storageError || "")))) : null, error !== "" && hasItems ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-banner mp-banner-error", role: "status" }, /* @__PURE__ */ import_react7.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("strong", null, t("libraryErrorTitle")), /* @__PURE__ */ import_react7.default.createElement("p", null, error)), /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setReloadKey((key) => key + 1) }, t("retry"))) : null, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-main-head" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-main-heading" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-kicker" }, t("libraryKicker")), /* @__PURE__ */ import_react7.default.createElement("h2", { className: "mp-main-title" }, hasActiveFilters ? t("libraryFilteredTitle") : t("libraryAllTitle"))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-result-meta", "aria-live": "polite" }, loading && data ? /* @__PURE__ */ import_react7.default.createElement("span", { className: "mp-loading-dot", "aria-hidden": "true" }) : null, /* @__PURE__ */ import_react7.default.createElement("span", null, !data ? t("loading") : hasActiveFilters ? t("matchedCount").replace("{n}", String(data.total)) : t("promptsCount").replace("{n}", String(data.total))))), showInitialLoading ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-muted mp-library-loading" }, t("loading")) : null, showErrorState ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-empty", role: "alert" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-empty-icon" }, /* @__PURE__ */ import_react7.default.createElement(AlertIcon, { size: 24 })), /* @__PURE__ */ import_react7.default.createElement("h3", { className: "mp-empty-title" }, t("libraryErrorTitle")), /* @__PURE__ */ import_react7.default.createElement("p", { className: "mp-empty-body" }, error || t("libraryErrorBody")), /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => setReloadKey((key) => key + 1) }, t("retry"))) : null, showEmptyState ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-empty" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-empty-icon" }, libraryEmpty ? /* @__PURE__ */ import_react7.default.createElement(InboxIcon, { size: 26 }) : /* @__PURE__ */ import_react7.default.createElement(LibraryIcon, { size: 26 })), /* @__PURE__ */ import_react7.default.createElement("h3", { className: "mp-empty-title" }, libraryEmpty ? t("libraryEmptyTitle") : t("libraryEmptyFilteredTitle")), /* @__PURE__ */ import_react7.default.createElement("p", { className: "mp-empty-body" }, libraryEmpty ? t("libraryEmptyBody") : t("libraryEmptyFilteredBody")), libraryEmpty ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-empty-actions" }, /* @__PURE__ */ import_react7.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-primary",
      onClick: () => setEditor({ item: null }),
      disabled: !storageAvailable
    },
    /* @__PURE__ */ import_react7.default.createElement(PlusIcon, { size: 16 }),
    /* @__PURE__ */ import_react7.default.createElement("span", null, t("libraryNew"))
  ), /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => onNavigate?.("archive") }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("libraryEmptyGoHistory"))), /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => onNavigate?.("packs") }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("libraryEmptyBrowsePacks")))) : /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: clearFilters }, t("clearFilters"))) : null, hasItems ? /* @__PURE__ */ import_react7.default.createElement("div", { className: `mp-card-list mp-card-grid-saved${loading ? " is-refreshing" : ""}` }, items.map((item) => /* @__PURE__ */ import_react7.default.createElement(
    LibraryCard,
    {
      key: item.id,
      item,
      t,
      terms,
      scope,
      copied: copiedId === item.id,
      storageAvailable,
      onCopy: handleCopy,
      onToggleFavorite: handleToggleFavorite,
      onEdit: (entry) => setEditor({ item: entry }),
      onDelete: handleDelete,
      onUpdateFromPack: handleUpdateFromPack,
      onOpenSession,
      onTagClick: (nextTag) => setTag((current) => current === nextTag ? "" : nextTag),
      onCategoryClick: (nextCategory) => setCategory((current) => current === nextCategory ? "" : nextCategory)
    }
  ))) : null, hasItems && data?.hasMore ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-load-more-wrap" }, /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn mp-load-more", onClick: () => void handleLoadMore(), disabled: loadingMore || loading }, loadingMore ? t("loadingMore") : t("loadMore"))) : null, hasItems && data && !data.hasMore && !loading ? /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-end" }, t("endOfList")) : null) : /* @__PURE__ */ import_react7.default.createElement(
    PackBrowser,
    {
      t,
      showToast,
      onLibraryChanged: () => setReloadKey((key) => key + 1),
      onCountChange: onPackCountChange
    }
  ), editor ? /* @__PURE__ */ import_react7.default.createElement(
    LibraryEditor,
    {
      key: editor.item?.id || "new",
      t,
      item: editor.item,
      categories,
      tagCounts,
      onClose: () => setEditor(null),
      onSaved: handleEditorSaved
    }
  ) : null, importState ? /* @__PURE__ */ import_react7.default.createElement(
    "div",
    {
      className: "mp-modal-backdrop",
      onMouseDown: (event) => {
        if (!importBusy && event.target === event.currentTarget) setImportState(null);
      }
    },
    /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-modal mp-import-conflict", role: "dialog", "aria-modal": "true", "aria-label": t("libraryImportConflictTitle") }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-modal-head" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-modal-head-main" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-modal-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react7.default.createElement(UploadIcon, { size: 22 })), /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("h2", { className: "mp-modal-title" }, t("libraryImportConflictTitle")), /* @__PURE__ */ import_react7.default.createElement("p", { className: "mp-modal-subtitle" }, t("libraryImportConflictHint")))), /* @__PURE__ */ import_react7.default.createElement(
      "button",
      {
        type: "button",
        className: "mp-btn mp-btn-ghost",
        onClick: () => setImportState(null),
        disabled: importBusy,
        "aria-label": t("close"),
        title: t("close")
      },
      /* @__PURE__ */ import_react7.default.createElement(XIcon, { size: 17 })
    )), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-modal-body" }, /* @__PURE__ */ import_react7.default.createElement("p", { className: "mp-library-conflict-copy" }, t("libraryImportConflictBody").replace("{n}", String(importState.conflicts.length))), /* @__PURE__ */ import_react7.default.createElement("ul", { className: "mp-library-conflict-list" }, importState.conflicts.map((conflict) => /* @__PURE__ */ import_react7.default.createElement("li", { key: conflict.id }, /* @__PURE__ */ import_react7.default.createElement("span", null, conflict.title)))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mp-editor-actions" }, /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn", disabled: importBusy, onClick: () => void resolveImport("skip") }, t("libraryImportSkip")), /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", disabled: importBusy, onClick: () => void resolveImport("overwrite") }, t("libraryImportOverwrite")), /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "mp-btn mp-btn-ghost", disabled: importBusy, onClick: () => setImportState(null) }, t("cancel")))))
  ) : null, toast ? /* @__PURE__ */ import_react7.default.createElement("div", { className: `mp-toast mp-toast-${toast.tone}`, role: toast.tone === "error" ? "alert" : "status", "aria-live": "polite" }, toast.tone === "success" ? /* @__PURE__ */ import_react7.default.createElement(CheckIcon, { size: 17 }) : /* @__PURE__ */ import_react7.default.createElement(AlertIcon, { size: 17 }), /* @__PURE__ */ import_react7.default.createElement("span", null, toast.message)) : null);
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
  max-width: 1380px;
  margin: 0 auto;
  padding: 20px 26px 40px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.mp-sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
.mp-muted { color: var(--dsw-alias-label-secondary); }

.mp-hero {
  display: flex; justify-content: space-between; align-items: center;
  gap: 18px; flex-wrap: wrap;
  padding: 16px 20px;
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
.mp-title { margin: 0; font-size: 22px; line-height: 1.3; font-weight: 680; letter-spacing: -0.01em; }
.mp-subtitle { margin: 5px 0 0; font-size: 13px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.mp-hero-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.mp-stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 11px; }
.mp-stat {
  display: flex; align-items: baseline; justify-content: space-between; gap: 8px;
  padding: 8px 13px; border-radius: 13px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.mp-stat-button { font: inherit; color: inherit; text-align: left; cursor: pointer; appearance: none; transition: border-color .14s ease, background-color .14s ease; }
.mp-stat-button:hover { border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
.mp-stats-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.mp-stats-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.mp-stat-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-stat-value { font-size: 20px; line-height: 1.1; font-weight: 680; font-variant-numeric: tabular-nums; }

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
.mp-scope-filter { display: inline-flex; align-items: center; gap: 6px; }
.mp-scope-label { font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.mp-query-help { margin: 0; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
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

.mp-layout { display: grid; grid-template-columns: 252px minmax(0, 1fr); gap: 16px; align-items: start; }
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

.mp-card-list { column-gap: 14px; transition: opacity .15s ease; }
.mp-card-grid-saved { column-count: 3; }
.mp-card-grid-history { column-count: 2; }
.mp-card-grid-pack { column-count: 2; }
.mp-card-list .mp-card { break-inside: avoid; margin-bottom: 14px; }
.mp-card-list.is-refreshing { opacity: .76; }
.mp-card {
  display: flex; flex-direction: column; gap: 9px;
  padding: 13px 15px 12px; border-radius: 16px;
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
.mp-card-head-badges { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.mp-dup-badge {
  padding: 2px 8px; border-radius: 999px; border: 1px solid var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary);
  font-size: 11px; line-height: 1.55; white-space: nowrap;
}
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
.mp-duplicates { display: flex; flex-direction: column; align-items: flex-start; gap: 7px; }
.mp-dup-toggle { display: inline-flex; align-items: center; gap: 4px; }
.mp-occ-panel {
  width: 100%; box-sizing: border-box; display: flex; flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
  background: var(--dsw-alias-bg-base); overflow: hidden;
}
.mp-occ-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding: 8px 10px; }
.mp-occ-item + .mp-occ-item { border-top: 1px solid var(--dsw-alias-border-l1); }
.mp-occ-item.is-primary { background: var(--dsw-alias-bg-layer-2); }
.mp-occ-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; min-width: 0; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.mp-occ-session { color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: min(240px, 100%); }
.mp-occ-primary {
  padding: 1px 6px; border-radius: 999px; border: 1px solid var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-brand-primary); font-size: 10px; white-space: nowrap;
}
.mp-occ-saved { display: inline-flex; align-items: center; gap: 3px; color: var(--dsw-alias-state-warn-primary); font-size: 10.5px; white-space: nowrap; }
.mp-occ-actions { display: flex; align-items: center; gap: 4px; flex: none; margin-left: auto; }
.mp-occ-actions .mp-btn { display: inline-flex; align-items: center; gap: 4px; min-height: 28px; padding: 4px 8px; font-size: 11.5px; }
.mp-card-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; padding-top: 1px; margin-top: auto; }
.mp-card-actions .mp-btn { padding-left: 8px; padding-right: 8px; }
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
.mp-pack-more { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 10px 0 4px; }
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

.mp-btn-danger { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
.mp-btn-danger:hover { border-color: var(--dsw-alias-state-error-primary); background: var(--dsw-alias-bg-layer-2); }
.mp-library-card { gap: 10px; }
.mp-library-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.mp-library-badges { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.mp-library-badge {
  display: inline-flex; align-items: center; gap: 4px; padding: 2px 9px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.55;
}
button.mp-library-badge { cursor: pointer; }
button.mp-library-badge:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.mp-library-category { color: var(--dsw-alias-brand-primary); }
.mp-library-favorite { color: var(--dsw-alias-state-warn-primary); }
.mp-library-title { margin: 0; font-size: 16px; line-height: 1.45; font-weight: 660; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
.mp-library-source { display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 100%; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-library-source-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 260px; }
.mp-library-confirm {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 10px;
  border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 10px;
  background: var(--dsw-alias-bg-base); font-size: 12px; color: var(--dsw-alias-label-secondary);
}
.mp-library-loading { padding: 24px 2px; }
.mp-library-form { gap: 12px; }
.mp-library-form .mp-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.mp-field-label { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
.mp-input-block { width: 100%; min-width: 0; }
.mp-library-textarea { min-height: 180px; resize: vertical; }
.mp-form-row { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 12px; align-items: end; }
.mp-library-suggestions { display: flex; flex-direction: column; gap: 5px; padding-top: 2px; }
button.mp-library-suggestion { cursor: pointer; border-style: dashed; color: var(--dsw-alias-label-secondary); background: transparent; }
button.mp-library-suggestion:hover { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.mp-library-editor-actions { justify-content: flex-end; padding-top: 4px; }
.mp-library-conflict-copy { margin: 0; font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-primary); }
.mp-library-conflict-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; max-height: 220px; overflow-y: auto; }
.mp-library-conflict-list li {
  padding: 7px 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
  background: var(--dsw-alias-bg-base); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere;
}
.mp-import-conflict { width: min(560px, 100%); }
.mp-tabs {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px;
  width: 100%; padding: 0; border: none; background: transparent; overflow: visible;
}
.mp-tab {
  display: flex; align-items: center; gap: 12px; min-height: 70px;
  padding: 12px 15px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary);
  font-size: 15px; font-weight: 650; text-align: left; cursor: pointer; white-space: normal;
  transition: border-color .14s ease, background-color .14s ease, color .14s ease, box-shadow .14s ease, transform .14s ease;
}
.mp-tab:hover {
  color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2); transform: translateY(-1px);
}
.mp-tab.is-active {
  color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-base);
  box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary), 0 6px 18px rgba(0, 0, 0, .10);
}
.mp-tab-icon {
  flex: none; width: 42px; height: 42px; display: grid; place-items: center;
  border-radius: 12px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
  transition: background-color .14s ease, color .14s ease, border-color .14s ease;
}
.mp-tab:hover .mp-tab-icon { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.mp-tab.is-active .mp-tab-icon {
  background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: #fff;
}
.mp-tab-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.mp-tab-label { font-size: 15px; line-height: 1.3; font-weight: 680; color: var(--dsw-alias-label-primary); }
.mp-tab.is-active .mp-tab-label { color: var(--dsw-alias-brand-primary); }
.mp-tab-desc { font-size: 11.5px; line-height: 1.4; font-weight: 450; color: var(--dsw-alias-label-secondary); }
.mp-tab-count {
  flex: none; min-width: 28px; text-align: center; padding: 3px 8px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.35; font-variant-numeric: tabular-nums;
}
.mp-tab.is-active .mp-tab-count { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); color: #fff; }
.mp-pack-browser { display: flex; flex-direction: column; gap: 14px; }
.mp-library-view { display: flex; flex-direction: column; gap: 12px; }
.mp-library-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
.mp-empty-actions { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; }
.mp-pack-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.mp-pack-card {
  height: 100%;
  display: flex; flex-direction: column; gap: 10px; padding: 15px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px; background: var(--dsw-alias-bg-layer-1);
}
.mp-pack-card-head { display: flex; align-items: flex-start; gap: 12px; }
.mp-pack-icon {
  flex: none; width: 42px; height: 42px; display: grid; place-items: center; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-brand-primary);
}
.mp-pack-card-main { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.mp-pack-title { margin: 0; font-size: 17px; line-height: 1.4; font-weight: 660; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
.mp-pack-desc { margin: 0; font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.mp-pack-detail-desc { max-width: 860px; }
.mp-pack-detail-tags { margin-top: -6px; }
.mp-pack-back { align-self: flex-start; margin-bottom: 2px; padding-left: 0; }
.mp-pack-count { font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.mp-pack-source, .mp-library-pack-source {
  display: flex; flex-wrap: wrap; align-items: center; gap: 4px;
  font-size: 11.5px; line-height: 1.45; color: var(--dsw-alias-label-secondary);
}
.mp-pack-source a, .mp-library-pack-source a {
  color: var(--dsw-alias-brand-primary); text-decoration: none; overflow-wrap: anywhere;
}
.mp-pack-source a:hover, .mp-library-pack-source a:hover { text-decoration: underline; }
.mp-library-pack-badge { color: var(--dsw-alias-brand-primary); }
.mp-library-pack-update {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  padding: 8px 10px; border: 1px solid var(--dsw-alias-brand-primary); border-radius: 10px;
  background: var(--dsw-alias-bg-base); font-size: 12px; color: var(--dsw-alias-label-primary);
}
.mp-library-pack-edited {
  padding: 7px 10px; border: 1px dashed var(--dsw-alias-border-l2); border-radius: 10px;
  background: var(--dsw-alias-bg-base); font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary);
}
.mp-spin { animation: mp-spin .85s linear infinite; }
.mp-loading-dot { flex: none; }

@keyframes mp-spin { to { transform: rotate(360deg); } }
@keyframes mp-pulse { 0%, 100% { opacity: .4; } 50% { opacity: 1; } }

@media (max-width: 1200px) {
  .mp-card-grid-saved { column-count: 2; }
  .mp-pack-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 1000px) {
  .mp-layout { grid-template-columns: 1fr; }
  .mp-sessions { position: static; max-height: none; }
  .mp-session-list { max-height: 230px; overflow-y: auto; }
  .mp-toolbar { top: 0; }
}
@media (max-width: 760px) {
  .mp-shell { padding: 14px 14px 32px; gap: 12px; }
  .mp-tabs { grid-template-columns: 1fr; gap: 8px; }
  .mp-tab { min-height: 58px; padding: 10px 12px; }
  .mp-tab-icon { width: 36px; height: 36px; border-radius: 10px; }
  .mp-card-grid-saved, .mp-card-grid-history, .mp-card-grid-pack { column-count: 1; }
  .mp-pack-grid { grid-template-columns: 1fr; }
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
  .mp-form-row { grid-template-columns: 1fr; }
  .mp-library-source-title { max-width: 170px; }
  .mp-library-actions { justify-content: flex-start; }
  .mp-stats-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (prefers-reduced-motion: reduce) {
  .mp-page *, .mp-page *::before, .mp-page *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

/* ---- composer prompt optimizer ------------------------------------------ */
.mp-opt-anchor { display: inline-flex; align-items: center; }
.mp-opt-trigger, .mp-pick-trigger {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  height: 30px; padding: 0 9px; border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; font-weight: 650;
  cursor: pointer; white-space: nowrap; transition: border-color .14s ease, color .14s ease, background-color .14s ease;
}
.mp-opt-trigger:hover:not(:disabled), .mp-pick-trigger:hover:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2);
}
.mp-opt-trigger:disabled, .mp-pick-trigger:disabled { opacity: .42; cursor: not-allowed; }
.mp-opt-overlay {
  position: fixed; inset: 0; z-index: 10000; box-sizing: border-box;
  display: flex; align-items: center; justify-content: center; padding: 24px;
  background: rgba(15, 23, 42, .42); backdrop-filter: blur(2px);
}
.mp-opt-panel {
  box-sizing: border-box; width: min(1000px, 100%); max-height: calc(100vh - 48px); overflow: auto;
  padding: 18px 20px 16px; border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary); box-shadow: 0 24px 70px rgba(15, 23, 42, .28);
  font-family: inherit; font-size: 13px; line-height: 1.55;
}
.mp-opt-panel *, .mp-opt-panel *::before, .mp-opt-panel *::after { box-sizing: border-box; }
.mp-opt-panel button { font-family: inherit; }
.mp-opt-inline {
  box-sizing: border-box; width: 100%; padding: 14px 16px 12px;
  max-height: min(72vh, 680px); overflow: auto;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: 0 6px 24px rgba(15, 23, 42, .06);
  font-family: inherit; font-size: 13px; line-height: 1.55;
}
.mp-opt-inline *, .mp-opt-inline *::before, .mp-opt-inline *::after { box-sizing: border-box; }
.mp-opt-inline button { font-family: inherit; }
.mp-opt-inline .mp-opt-head { margin-bottom: 10px; }
.mp-opt-inline .mp-opt-text { max-height: 220px; }
.mp-opt-inline .mp-opt-actions {
  position: sticky; bottom: -12px; z-index: 3;
  margin: 12px -16px -12px; padding: 10px 16px 12px;
  background: var(--dsw-alias-bg-layer-1);
  border-top: 1px solid var(--dsw-alias-border-l1);
  border-radius: 0 0 14px 14px;
}
.mp-opt-inline-notice { margin-right: auto; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-opt-rounds { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0 0 10px; }
.mp-opt-round-chip {
  display: inline-flex; align-items: center; gap: 5px; min-height: 28px; padding: 3px 9px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer;
}
.mp-opt-round-chip:hover { border-color: var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary); }
.mp-opt-round-chip.is-active {
  border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2);
}
.mp-opt-round-dir { font-size: 10px; font-weight: 500; opacity: .8; }
.mp-opt-round-loading { display: inline-flex; align-items: center; gap: 5px; margin-left: 2px; font-size: 11.5px; color: var(--dsw-alias-brand-primary); }
.mp-opt-original { margin: 8px 0; font-size: 12px; }
.mp-opt-original summary {
  cursor: pointer; color: var(--dsw-alias-brand-primary); font-weight: 600; font-size: 11.5px;
}
.mp-opt-original .mp-opt-text {
  margin-top: 8px; padding: 10px 12px; border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px; background: var(--dsw-alias-bg-base); max-height: 200px;
}
.mp-opt-result-panel {
  margin: 10px 0 8px; border: 1px solid var(--dsw-alias-brand-primary); border-radius: 12px;
  background: var(--dsw-alias-bg-base); overflow: hidden;
}
.mp-opt-result-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.mp-opt-result-head .mp-opt-label { margin: 0; color: var(--dsw-alias-label-primary); }
.mp-opt-result-panel .mp-opt-result-text { padding: 11px 12px; max-height: 260px; overflow: auto; }
.mp-opt-more { margin: 8px 0; font-size: 12px; }
.mp-opt-more > summary { cursor: pointer; color: var(--dsw-alias-brand-primary); font-weight: 600; font-size: 11.5px; }
.mp-opt-more .mp-opt-diff { margin-top: 8px; }
.mp-opt-notes-details .mp-opt-notes-grid { margin-top: 10px; }
.mp-opt-notes-details > .mp-opt-notes { margin-top: 10px; }
.mp-opt-diff {
  margin-top: 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
  overflow: hidden; background: var(--dsw-alias-bg-base);
}
.mp-opt-diff-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.mp-opt-diff-head .mp-opt-label { margin: 0; }
.mp-opt-diff-stats { font-size: 11px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.mp-opt-diff-body {
  max-height: 260px; overflow: auto; padding: 6px 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px; line-height: 1.55;
}
.mp-opt-diff-line { display: flex; gap: 8px; padding: 0 12px; white-space: pre-wrap; overflow-wrap: anywhere; }
.mp-opt-diff-sign { flex: none; width: 10px; opacity: .7; }
.mp-opt-diff-line.is-add { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent); }
.mp-opt-diff-line.is-del { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); color: var(--dsw-alias-label-secondary); }
.mp-opt-diff-line.is-same { color: var(--dsw-alias-label-secondary); }
.mp-opt-no-diff { padding: 12px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-opt-notes-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 10px; }
.mp-opt-notes-grid .mp-opt-notes { margin-top: 0; }
.mp-opt-directions { margin-top: 10px; }
.mp-opt-direction-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.mp-opt-direction {
  display: inline-flex; align-items: center; min-height: 28px; padding: 3px 10px;
  border: 1px dashed var(--dsw-alias-border-l2); border-radius: 999px;
  background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer;
}
.mp-opt-direction:hover:not(:disabled) {
  border-style: solid; border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2);
}
.mp-opt-direction:disabled { opacity: .45; cursor: not-allowed; }
.mp-opt-direction.is-pending { border-style: solid; border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }

/* ---- composer saved-prompt picker --------------------------------------- */
.mp-pick-anchor { display: inline-flex; align-items: center; }
.mp-pick-popover {
  position: fixed; z-index: 10000; box-sizing: border-box;
  width: min(640px, calc(100vw - 24px)); overflow: auto;
  display: flex; flex-direction: column; gap: 10px; padding: 14px 14px 12px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: 0 18px 50px rgba(15, 23, 42, .22);
  font-family: inherit; font-size: 13px; line-height: 1.5;
}
.mp-pick-popover *, .mp-pick-popover *::before, .mp-pick-popover *::after { box-sizing: border-box; }
.mp-pick-popover button, .mp-pick-popover input, .mp-pick-popover select { font-family: inherit; }
.mp-pick-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.mp-pick-heading { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
.mp-pick-icon {
  flex: none; width: 36px; height: 36px; display: grid; place-items: center; border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-brand-primary);
}
.mp-pick-title { margin: 0; font-size: 16px; line-height: 1.3; font-weight: 680; }
.mp-pick-sub { margin: 3px 0 0; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-pick-branches {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; padding: 4px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-base);
}
.mp-pick-branch {
  display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 32px; padding: 4px 8px;
  border: 1px solid transparent; border-radius: 9px; background: transparent;
  color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; font-weight: 650; cursor: pointer;
}
.mp-pick-branch:hover { color: var(--dsw-alias-label-primary); }
.mp-pick-branch.is-active {
  border-color: var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-brand-primary);
}
.mp-pick-search {
  display: flex; align-items: center; gap: 8px; padding: 7px 10px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-base);
}
.mp-pick-search:focus-within { border-color: var(--dsw-alias-brand-primary); }
.mp-pick-search-input {
  flex: 1; min-width: 0; border: 0; outline: 0; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 12.5px;
}
.mp-pick-search-input::-webkit-search-cancel-button,
.mp-search-input::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; }
.mp-pick-filters { display: grid; grid-template-columns: 1.05fr .85fr .8fr .95fr; gap: 6px; }
@media (max-width: 520px) {
  .mp-pick-filters { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.mp-pick-select {
  min-width: 0; height: 30px; padding: 0 6px; border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 11.5px;
}
.mp-pick-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-pick-refresh { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; font-size: 11px; }
.mp-pick-list { display: flex; flex-direction: column; gap: 8px; }
.mp-pick-item { padding: 10px 11px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 11px; background: var(--dsw-alias-bg-base); }
.mp-pick-item-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.mp-pick-item-title { margin: 0; font-size: 13px; line-height: 1.4; font-weight: 650; }
.mp-pick-star { flex: none; margin-top: 2px; color: var(--dsw-alias-state-warn-primary); }
.mp-pick-item-source { margin-top: 2px; font-size: 10.5px; color: var(--dsw-alias-label-secondary); }
.mp-pick-item-excerpt {
  margin: 5px 0 0; font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.mp-pick-item-excerpt.is-curated { -webkit-line-clamp: 3; margin-top: 4px; }
.mp-pick-item-full {
  margin: 6px 0 0; padding: 8px 10px; max-height: 220px; overflow: auto; white-space: pre-wrap;
  overflow-wrap: anywhere; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font-family: inherit; font-size: 11.5px; line-height: 1.6;
}
.mp-pick-item-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
.mp-pick-item-tags .mp-tag { padding: 1px 6px; font-size: 10px; cursor: default; }
.mp-pick-item-note { margin-top: 5px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-pick-item-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; justify-content: flex-end; margin-top: 8px; }
.mp-pick-preview-toggle { margin-right: auto; font-size: 11px; }
.mp-pick-item-actions .mp-btn { min-height: 28px; padding: 4px 8px; font-size: 11.5px; }
.mp-pick-list.is-refreshing { opacity: .65; }
.mp-pick-section-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.mp-pick-section-title { font-size: 11.5px; font-weight: 650; color: var(--dsw-alias-label-secondary); letter-spacing: .02em; }
.mp-pick-section-hint { font-size: 10.5px; color: var(--dsw-alias-label-secondary); }
.mp-pick-scenes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.mp-pick-scene {
  display: flex; flex-direction: column; gap: 4px; min-height: 72px; padding: 9px 11px; text-align: left;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 11px;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; cursor: pointer;
}
.mp-pick-scene:hover { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); }
.mp-pick-scene-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.mp-pick-scene-name { font-size: 12.5px; font-weight: 680; line-height: 1.4; }
.mp-pick-scene-count { flex: none; padding-top: 1px; font-size: 10.5px; color: var(--dsw-alias-label-secondary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.mp-pick-scene-desc {
  font-size: 11px; line-height: 1.45; color: var(--dsw-alias-label-secondary);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.mp-pick-more { display: flex; flex-direction: column; gap: 5px; }
.mp-pick-collection {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 11.5px; cursor: pointer; text-align: left;
}
.mp-pick-collection:hover { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-base); }
.mp-pick-collection-name { font-weight: 600; }
.mp-pick-collection-count { flex: none; color: var(--dsw-alias-label-secondary); font-size: 10.5px; }
.mp-pick-detail-head { display: flex; flex-direction: column; gap: 4px; }
.mp-pick-back { align-self: flex-start; font-size: 11.5px; }
.mp-pick-detail-title-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.mp-pick-detail-title { margin: 0; font-size: 14px; line-height: 1.4; font-weight: 680; }
.mp-pick-detail-count { flex: none; font-size: 11px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.mp-pick-detail-desc { margin: 0; font-size: 11.5px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.mp-pick-cats { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
.mp-pick-cat {
  padding: 3px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px;
  background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 10.5px; cursor: pointer;
}
.mp-pick-cat:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-brand-primary); }
.mp-pick-cat.is-active {
  border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); font-weight: 650;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
.mp-pick-related {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 6px 9px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-base);
}
.mp-pick-related-label { flex: none; font-size: 10.5px; font-weight: 650; color: var(--dsw-alias-label-secondary); }
.mp-pick-related-list { display: flex; flex-wrap: wrap; gap: 5px; min-width: 0; }
.mp-pick-related-chip {
  display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 11px; cursor: pointer;
}
.mp-pick-related-chip:hover {
  border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent);
}
.mp-pick-related-name { font-weight: 650; }
.mp-pick-related-count { font-size: 10px; color: var(--dsw-alias-label-secondary); }
.mp-pick-suggest { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 5px; margin-top: 8px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-pick-suggest-chip {
  padding: 3px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 11px; cursor: pointer;
}
.mp-pick-suggest-chip:hover { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
.mp-pick-footer { display: flex; align-items: center; gap: 8px; justify-content: space-between; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.mp-pick-hint { flex: 1; min-width: 0; }
.mp-pick-state, .mp-pick-empty { padding: 18px 10px; text-align: center; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-pick-empty-title { font-size: 13px; font-weight: 650; color: var(--dsw-alias-label-primary); }
.mp-pick-empty-hint { margin-top: 4px; }
.mp-pick-error {
  display: flex; align-items: center; gap: 7px; padding: 8px 10px;
  border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 9px;
  color: var(--dsw-alias-state-error-primary); font-size: 12px;
}
.mp-pick-error .mp-btn { flex: none; margin-left: auto; }
.mp-pick-outdated {
  display: flex; align-items: flex-start; gap: 9px; padding: 10px 12px;
  border: 1px solid var(--dsw-alias-state-warn-primary); border-radius: 11px;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
}
.mp-pick-outdated > svg { flex: none; margin-top: 1px; color: var(--dsw-alias-state-warn-primary); }
.mp-pick-outdated strong { display: block; font-size: 12.5px; line-height: 1.45; }
.mp-pick-outdated span { display: block; margin-top: 3px; font-size: 11.5px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
@media (max-width: 460px) {
  .mp-pick-scenes { grid-template-columns: 1fr; }
  .mp-pick-popover { padding: 12px 12px 10px; }
}
.mp-opt-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 14px; }
.mp-opt-heading { display: flex; align-items: flex-start; gap: 11px; min-width: 0; }
.mp-opt-icon {
  flex: none; width: 38px; height: 38px; display: grid; place-items: center; border-radius: 11px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-brand-primary);
}
.mp-opt-title { margin: 0; font-size: 17px; line-height: 1.3; font-weight: 680; letter-spacing: -0.01em; }
.mp-opt-sub { margin: 4px 0 0; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mp-opt-close {
  flex: none; width: 30px; height: 30px; display: grid; place-items: center; padding: 0;
  border: 1px solid transparent; border-radius: 9px; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
}
.mp-opt-close:hover { border-color: var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.mp-opt-meta { display: flex; justify-content: flex-end; margin: -4px 0 8px; font-size: 11px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.mp-opt-columns { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; }
.mp-opt-section { min-width: 0; padding: 11px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-base); }
.mp-opt-section-result { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-1); }
.mp-opt-label { margin: 0 0 7px; font-size: 11.5px; font-weight: 650; color: var(--dsw-alias-label-secondary); letter-spacing: .02em; }
.mp-opt-text {
  margin: 0; max-height: 300px; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere;
  font-family: inherit; font-size: 12.5px; line-height: 1.65; color: var(--dsw-alias-label-primary);
}
.mp-opt-notes { margin-top: 12px; padding: 10px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-base); }
.mp-opt-list { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--dsw-alias-label-primary); }
.mp-opt-list li::marker { color: var(--dsw-alias-label-secondary); }
.mp-opt-command { display: inline-block; margin-left: 6px; padding: 1px 5px; border-radius: 5px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; }
.mp-opt-loading { padding: 4px 0; }
.mp-opt-loading-head { display: flex; align-items: center; gap: 7px; margin-bottom: 10px; color: var(--dsw-alias-brand-primary); font-size: 12.5px; font-weight: 600; }
.mp-opt-loading .mp-opt-text { padding: 11px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-base); }
.mp-opt-error {
  display: flex; align-items: flex-start; gap: 9px; padding: 10px 12px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-state-error-primary); background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-state-error-primary);
}
.mp-opt-error > svg { flex: none; margin-top: 1px; }
.mp-opt-error strong { display: block; font-size: 12.5px; margin-bottom: 2px; }
.mp-opt-error p { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; overflow-wrap: anywhere; }
.mp-opt-actions { display: flex; align-items: center; justify-content: flex-end; gap: 7px; flex-wrap: wrap; margin-top: 14px; }
.mp-opt-actions .mp-btn { font-size: 12px; }
.mp-opt-notice {
  position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); z-index: 10001;
  padding: 8px 14px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: 0 10px 30px rgba(15, 23, 42, .18); font-size: 12px; font-weight: 600; pointer-events: none;
}
@media (max-width: 760px) {
  .mp-opt-overlay { padding: 10px; align-items: flex-end; }
  .mp-opt-panel { max-height: calc(100vh - 20px); padding: 14px; border-radius: 16px; }
  .mp-opt-columns { grid-template-columns: 1fr; }
  .mp-opt-notes-grid { grid-template-columns: 1fr; }
  .mp-opt-text { max-height: 180px; }
  .mp-opt-actions { justify-content: stretch; }
  .mp-opt-actions .mp-btn { flex: 1 1 auto; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  .mp-opt-trigger { transition: none; }
}
`;

// src/client/App.jsx
var PAGE_SIZE2 = 40;
var EMPTY_STATS2 = { totalPrompts: 0, totalSessions: 0, favorites: 0, tags: 0, hiddenPrompts: 0, hiddenSessions: 0 };
function markSaved(entry, promptId, savedItemId) {
  const next = entry.id === promptId ? { ...entry, saved: true, savedItemId } : entry;
  if (!Array.isArray(entry.occurrences)) return next;
  return {
    ...next,
    occurrences: entry.occurrences.map((occurrence) => occurrence.id === promptId ? { ...occurrence, saved: true, savedItemId } : occurrence)
  };
}
function StatCard({ label, value }) {
  return /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-stat" }, /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-stat-label" }, label), /* @__PURE__ */ import_react8.default.createElement("strong", { className: "mp-stat-value" }, value));
}
function SkeletonCards({ t }) {
  return /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-skeletons", "aria-label": t("loadingHistory"), "aria-busy": "true" }, [0, 1, 2].map((index) => /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-skeleton-card", key: index }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-meta" }), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-wide" }), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-mid" }), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-skeleton-line mp-skeleton-short" }))));
}
function App({ t, openSession, initialView = "library" }) {
  const [queryInput, setQueryInput] = (0, import_react8.useState)("");
  const [query, setQuery] = (0, import_react8.useState)("");
  const [sessionId, setSessionId] = (0, import_react8.useState)(null);
  const [workspace, setWorkspace] = (0, import_react8.useState)("");
  const [days, setDays] = (0, import_react8.useState)("0");
  const [dedupe, setDedupe] = (0, import_react8.useState)(false);
  const [sort, setSort] = (0, import_react8.useState)("newest");
  const [data, setData] = (0, import_react8.useState)(null);
  const [items, setItems] = (0, import_react8.useState)([]);
  const [page, setPage] = (0, import_react8.useState)(1);
  const [loading, setLoading] = (0, import_react8.useState)(true);
  const [loadingMore, setLoadingMore] = (0, import_react8.useState)(false);
  const [refreshing, setRefreshing] = (0, import_react8.useState)(false);
  const [error, setError] = (0, import_react8.useState)("");
  const [reloadKey, setReloadKey] = (0, import_react8.useState)(0);
  const [toast, setToast] = (0, import_react8.useState)(null);
  const [copiedId, setCopiedId] = (0, import_react8.useState)(null);
  const [hiddenOpen, setHiddenOpen] = (0, import_react8.useState)(false);
  const [view, setView] = (0, import_react8.useState)(initialView);
  const [libraryCount, setLibraryCount] = (0, import_react8.useState)(null);
  const [packCount, setPackCount] = (0, import_react8.useState)(null);
  const searchRef = (0, import_react8.useRef)(null);
  const requestSeq = (0, import_react8.useRef)(0);
  const copiedTimer = (0, import_react8.useRef)(null);
  const toastTimer = (0, import_react8.useRef)(null);
  const sseTimer = (0, import_react8.useRef)(null);
  (0, import_react8.useEffect)(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 220);
    return () => clearTimeout(timer);
  }, [queryInput]);
  (0, import_react8.useEffect)(() => () => {
    clearTimeout(copiedTimer.current);
    clearTimeout(toastTimer.current);
    clearTimeout(sseTimer.current);
  }, []);
  (0, import_react8.useEffect)(() => {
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
  const showToast = (0, import_react8.useCallback)((message, tone = "success", action = null) => {
    setToast({ message, tone, action });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), action ? 6500 : 2600);
  }, []);
  const filters = (0, import_react8.useMemo)(() => ({
    q: query,
    sessionId,
    workspace,
    days,
    dedupe,
    sort
  }), [query, sessionId, workspace, days, dedupe, sort]);
  const hasActiveFilters = query !== "" || sessionId !== null || workspace !== "" || days !== "0";
  (0, import_react8.useEffect)(() => {
    let active = true;
    const controller = new AbortController();
    const seq = ++requestSeq.current;
    setLoading(true);
    setLoadingMore(false);
    setError("");
    apiGetState(filters, 1, PAGE_SIZE2, controller.signal).then((state) => {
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
  (0, import_react8.useEffect)(() => {
    if (!data || sessionId === null) return;
    if (!data.sessions.some((session) => session.id === sessionId)) setSessionId(null);
  }, [data, sessionId]);
  (0, import_react8.useEffect)(() => {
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
  const handleLoadMore = (0, import_react8.useCallback)(async () => {
    if (loadingMore || loading || !data?.hasMore) return;
    const seq = requestSeq.current;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const next = await apiGetState(filters, nextPage, PAGE_SIZE2);
      if (seq !== requestSeq.current) return;
      setData((previous) => previous ? { ...previous, ...next, items: previous.items } : next);
      setItems((previous) => [...previous, ...next.items]);
      setPage(nextPage);
    } catch (loadError) {
      if (seq !== requestSeq.current) return;
      showToast(loadError?.message || t("errorTitle"), "error");
    } finally {
      if (seq === requestSeq.current) setLoadingMore(false);
    }
  }, [data, filters, loading, loadingMore, page, showToast, t]);
  const handleRefresh = (0, import_react8.useCallback)(async () => {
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
  const handleUnhidePrompt = (0, import_react8.useCallback)(async (id) => {
    try {
      await apiUpdateAnnotation(id, { hidden: false });
      setReloadKey((key) => key + 1);
      showToast(t("unhideLayerDone"), "success");
    } catch (unhideError) {
      showToast(unhideError?.message || t("saveFailed"), "error");
    }
  }, [showToast, t]);
  const handleHidePrompt = (0, import_react8.useCallback)(async (item) => {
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
  const handleUnhideSession = (0, import_react8.useCallback)(async (id) => {
    try {
      await apiHiddenSession(id, false);
      setReloadKey((key) => key + 1);
      showToast(t("unhideSessionDone"), "success");
    } catch (unhideError) {
      showToast(unhideError?.message || t("saveFailed"), "error");
    }
  }, [showToast, t]);
  const handleHideSession = (0, import_react8.useCallback)(async (id) => {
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
  const handleSaveToLibrary = (0, import_react8.useCallback)(async (item) => {
    try {
      const result = await apiLibraryFromPrompt(item.id);
      const savedItemId = result.item?.id ?? item.savedItemId ?? null;
      setItems((previous) => previous.map((entry) => markSaved(entry, item.id, savedItemId)));
      setData((previous) => previous ? {
        ...previous,
        items: previous.items.map((entry) => markSaved(entry, item.id, savedItemId))
      } : previous);
      showToast(result.created ? t("savedToLibrary") : t("alreadyInLibrary"), "success");
    } catch (libraryError) {
      showToast(libraryError?.message || t("saveToLibraryFailed"), "error");
    }
  }, [showToast, t]);
  const handleCopy = (0, import_react8.useCallback)(async (item) => {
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
  const handleOpen = (0, import_react8.useCallback)((item) => {
    try {
      const opened = typeof openSession === "function" ? openSession(item.sessionId) : false;
      if (!opened) showToast(t("openSessionFailed"), "error");
    } catch {
      showToast(t("openSessionFailed"), "error");
    }
  }, [openSession, showToast, t]);
  const handleExport = (0, import_react8.useCallback)(async (format) => {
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
  const clearFilters = (0, import_react8.useCallback)(() => {
    setQueryInput("");
    setQuery("");
    setSessionId(null);
    setWorkspace("");
    setDays("0");
  }, []);
  function clearSearch() {
    setQueryInput("");
    setQuery("");
    searchRef.current?.focus();
  }
  const stats = data?.stats || EMPTY_STATS2;
  const sessions = data?.sessions || [];
  const workspaces = data?.workspaces || [];
  const visibleSessions = sessions.filter((session) => !hasActiveFilters || session.matchedCount > 0 || session.id === sessionId);
  const selectedSession = sessionId ? sessions.find((session) => session.id === sessionId) || null : null;
  const selectedTitle = sessionId ? selectedSession?.title || t("untitledSession") : t("allSessions");
  const workspaceOptions = workspace && !workspaces.some((option) => option.path === workspace) ? [{ path: workspace, count: 0 }, ...workspaces] : workspaces;
  const hasItems = items.length > 0;
  const showInitialLoading = loading && !data;
  const showErrorState = error !== "" && !hasItems;
  const showEmptyState = !loading && !error && !hasItems && data !== null;
  const allHidden = showEmptyState && !hasActiveFilters && data.stats.totalPrompts === 0 && (data.stats.hiddenPrompts || 0) > 0;
  const archiveEmpty = showEmptyState && data.stats.totalPrompts === 0 && !hasActiveFilters && !allHidden;
  return /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-page" }, /* @__PURE__ */ import_react8.default.createElement("style", null, CSS), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-shell" }, /* @__PURE__ */ import_react8.default.createElement("header", { className: "mp-hero" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-hero-main" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-hero-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react8.default.createElement(SparkIcon, { size: 26 })), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-hero-copy" }, /* @__PURE__ */ import_react8.default.createElement("h1", { className: "mp-title" }, t("title")), /* @__PURE__ */ import_react8.default.createElement("p", { className: "mp-subtitle" }, t("workspaceSubtitle")))), view === "archive" ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-hero-actions" }, /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      onClick: handleRefresh,
      disabled: refreshing,
      title: t("refresh")
    },
    /* @__PURE__ */ import_react8.default.createElement(RefreshIcon, { size: 17, className: refreshing ? "mp-spin" : "" }),
    /* @__PURE__ */ import_react8.default.createElement("span", null, refreshing ? t("refreshing") : t("refresh"))
  ), /* @__PURE__ */ import_react8.default.createElement("details", { className: "mp-export" }, /* @__PURE__ */ import_react8.default.createElement("summary", { className: "mp-btn mp-btn-ghost" }, /* @__PURE__ */ import_react8.default.createElement(DownloadIcon, { size: 17 }), /* @__PURE__ */ import_react8.default.createElement("span", null, t("export"))), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-export-menu" }, /* @__PURE__ */ import_react8.default.createElement(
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
  ), /* @__PURE__ */ import_react8.default.createElement(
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
  )))) : null), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-tabs", role: "tablist", "aria-label": t("workspaceTabsAria") }, /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": view === "library",
      className: `mp-tab${view === "library" ? " is-active" : ""}`,
      onClick: () => setView("library")
    },
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react8.default.createElement(LibraryIcon, { size: 21 })),
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-copy" }, /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-label" }, t("libraryTabMine")), /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-desc" }, t("libraryTabMineHint"))),
    libraryCount !== null ? /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-count" }, libraryCount) : null
  ), /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": view === "archive",
      className: `mp-tab${view === "archive" ? " is-active" : ""}`,
      onClick: () => setView("archive")
    },
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react8.default.createElement(InboxIcon, { size: 21 })),
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-copy" }, /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-label" }, t("archiveTab")), /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-desc" }, t("archiveTabHint"))),
    data ? /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-count" }, data.stats.totalPrompts) : null
  ), /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": view === "packs",
      className: `mp-tab${view === "packs" ? " is-active" : ""}`,
      onClick: () => setView("packs")
    },
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react8.default.createElement(SparkIcon, { size: 21 })),
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-copy" }, /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-label" }, t("libraryTabPacks")), /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-desc" }, t("libraryTabPacksHint"))),
    packCount !== null ? /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-tab-count" }, packCount) : null
  )), view === "archive" ? /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement("section", { className: "mp-stats mp-stats-3", "aria-label": t("title") }, /* @__PURE__ */ import_react8.default.createElement(StatCard, { label: t("statsPrompts"), value: stats.totalPrompts }), /* @__PURE__ */ import_react8.default.createElement(StatCard, { label: t("statsSessions"), value: stats.totalSessions }), /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-stat mp-stat-button",
      onClick: () => setHiddenOpen(true),
      title: t("hiddenStatsHint")
    },
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-stat-label" }, t("statsHidden")),
    /* @__PURE__ */ import_react8.default.createElement("strong", { className: "mp-stat-value" }, stats.hiddenPrompts || 0)
  )), /* @__PURE__ */ import_react8.default.createElement("section", { className: "mp-toolbar", "aria-label": t("searchAria") }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-search-row" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-search-wrap" }, /* @__PURE__ */ import_react8.default.createElement(SearchIcon, { size: 18, className: "mp-search-icon" }), /* @__PURE__ */ import_react8.default.createElement(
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
  ), queryInput !== "" ? /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-search-clear", onClick: clearSearch, "aria-label": t("clearSearch"), title: t("clearSearch") }, /* @__PURE__ */ import_react8.default.createElement(XIcon, { size: 15 })) : null, /* @__PURE__ */ import_react8.default.createElement("kbd", { className: "mp-kbd", "aria-hidden": "true" }, shortcutLabel())), /* @__PURE__ */ import_react8.default.createElement("label", { className: "mp-sort" }, /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-sr-only" }, t("sort")), /* @__PURE__ */ import_react8.default.createElement("select", { className: "mp-select", value: sort, onChange: (event) => setSort(event.target.value), "aria-label": t("sort") }, /* @__PURE__ */ import_react8.default.createElement("option", { value: "newest" }, t("sortNewest")), /* @__PURE__ */ import_react8.default.createElement("option", { value: "oldest" }, t("sortOldest")), /* @__PURE__ */ import_react8.default.createElement("option", { value: "relevance" }, t("sortRelevance"))))), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-filter-row" }, /* @__PURE__ */ import_react8.default.createElement(
    "select",
    {
      className: "mp-select mp-select-wide",
      value: workspace,
      onChange: (event) => setWorkspace(event.target.value),
      "aria-label": t("workspace")
    },
    /* @__PURE__ */ import_react8.default.createElement("option", { value: "" }, t("allWorkspaces")),
    workspaceOptions.map((option) => /* @__PURE__ */ import_react8.default.createElement("option", { key: option.path, value: option.path }, shortWorkspace(option.path, t), " (", option.count, ")"))
  ), /* @__PURE__ */ import_react8.default.createElement("select", { className: "mp-select", value: days, onChange: (event) => setDays(event.target.value), "aria-label": t("time") }, /* @__PURE__ */ import_react8.default.createElement("option", { value: "0" }, t("allTime")), /* @__PURE__ */ import_react8.default.createElement("option", { value: "7" }, t("last7")), /* @__PURE__ */ import_react8.default.createElement("option", { value: "30" }, t("last30")), /* @__PURE__ */ import_react8.default.createElement("option", { value: "90" }, t("last90"))), /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-chip mp-merge-toggle${dedupe ? " is-active" : ""}`,
      "aria-pressed": dedupe,
      onClick: () => setDedupe((value) => !value),
      title: t("mergeDuplicatesHint")
    },
    /* @__PURE__ */ import_react8.default.createElement(MergeIcon, { size: 15 }),
    /* @__PURE__ */ import_react8.default.createElement("span", null, t("mergeDuplicates"))
  ), hasActiveFilters ? /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-link-btn", onClick: clearFilters }, t("clearFilters")) : null), /* @__PURE__ */ import_react8.default.createElement("p", { className: "mp-query-help" }, t("queryHintHistory"))), data && data.storageAvailable === false ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-banner mp-banner-warn", role: "status" }, /* @__PURE__ */ import_react8.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react8.default.createElement("div", null, /* @__PURE__ */ import_react8.default.createElement("strong", null, t("storageUnavailableTitle")), /* @__PURE__ */ import_react8.default.createElement("p", null, t("storageUnavailableBody").replace("{detail}", data.storageError || "")))) : null, data?.syncError ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-banner mp-banner-error", role: "status" }, /* @__PURE__ */ import_react8.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react8.default.createElement("div", null, /* @__PURE__ */ import_react8.default.createElement("strong", null, t("syncErrorTitle")), /* @__PURE__ */ import_react8.default.createElement("p", null, t("syncErrorBody").replace("{detail}", data.syncError))), /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-btn", onClick: handleRefresh, disabled: refreshing }, t("retry"))) : null, error !== "" && hasItems ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-banner mp-banner-error", role: "status" }, /* @__PURE__ */ import_react8.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react8.default.createElement("div", null, /* @__PURE__ */ import_react8.default.createElement("strong", null, t("errorTitle")), /* @__PURE__ */ import_react8.default.createElement("p", null, error)), /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setReloadKey((key) => key + 1) }, t("retry"))) : null, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-layout" }, /* @__PURE__ */ import_react8.default.createElement("aside", { className: "mp-sessions", "aria-label": t("sessions") }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-panel-head" }, /* @__PURE__ */ import_react8.default.createElement("span", null, t("sessions")), hasActiveFilters ? /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-panel-hint" }, t("matchedSessionsHint")) : null), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-session-list" }, /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: `mp-session-item mp-session-all${sessionId === null ? " is-active" : ""}`,
      onClick: () => setSessionId(null),
      "aria-pressed": sessionId === null
    },
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-session-main" }, /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-session-title" }, t("allSessions"))),
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-count-badge" }, data ? data.allMatchedTotal : "—")
  ), visibleSessions.map((session) => /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      key: session.id,
      className: `mp-session-item${sessionId === session.id ? " is-active" : ""}`,
      onClick: () => setSessionId(session.id),
      "aria-pressed": sessionId === session.id,
      title: session.cwd ? `${session.title || t("untitledSession")} — ${session.cwd}` : session.title || t("untitledSession")
    },
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-session-main" }, /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-session-title" }, session.title || t("untitledSession")), /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-session-meta" }, shortWorkspace(session.cwd, t), " · ", formatRelative(session.lastAt, t))),
    /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-count-badge" }, session.matchedCount)
  )), data && sessions.length === 0 ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-side-empty" }, allHidden ? t("allHiddenSide") : t("emptyTitle")) : null, data && sessions.length > 0 && visibleSessions.length === 0 ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-side-empty" }, t("noSessionMatches")) : null)), /* @__PURE__ */ import_react8.default.createElement("main", { className: "mp-main" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-main-head" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-main-heading" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-kicker" }, sessionId ? t("sessionLabel") : t("archiveKicker")), /* @__PURE__ */ import_react8.default.createElement("h2", { className: "mp-main-title", title: selectedTitle }, selectedTitle), selectedSession?.cwd ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-workspace", title: selectedSession.cwd }, /* @__PURE__ */ import_react8.default.createElement(FolderIcon, { size: 14 }), /* @__PURE__ */ import_react8.default.createElement("span", null, selectedSession.cwd)) : null), /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-main-head-side" }, selectedSession ? /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-btn mp-btn-ghost",
      onClick: () => void handleHideSession(selectedSession.id),
      disabled: data?.storageAvailable === false,
      title: data?.storageAvailable === false ? t("storageUnavailableTitle") : t("hideSession")
    },
    /* @__PURE__ */ import_react8.default.createElement(EyeOffIcon, { size: 16 }),
    /* @__PURE__ */ import_react8.default.createElement("span", null, t("hideSession"))
  ) : null, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-result-meta", "aria-live": "polite" }, loading && data ? /* @__PURE__ */ import_react8.default.createElement("span", { className: "mp-loading-dot", "aria-hidden": "true" }) : null, /* @__PURE__ */ import_react8.default.createElement("span", null, !data ? t("loadingHistory") : data.merged === true ? hasActiveFilters ? t("matchedCountMerged").replace("{groups}", String(data.total)).replace("{n}", String(data.occurrenceTotal)) : t("promptsCountMerged").replace("{groups}", String(data.total)).replace("{n}", String(data.occurrenceTotal)) : hasActiveFilters ? t("matchedCount").replace("{n}", String(data.total)) : t("promptsCount").replace("{n}", String(data.total)))))), showInitialLoading ? /* @__PURE__ */ import_react8.default.createElement(SkeletonCards, { t }) : null, showErrorState ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-empty", role: "alert" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-empty-icon" }, /* @__PURE__ */ import_react8.default.createElement(AlertIcon, { size: 24 })), /* @__PURE__ */ import_react8.default.createElement("h3", { className: "mp-empty-title" }, t("errorTitle")), /* @__PURE__ */ import_react8.default.createElement("p", { className: "mp-empty-body" }, error || t("errorBody")), /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => setReloadKey((key) => key + 1) }, t("retry"))) : null, showEmptyState ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-empty" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-empty-icon" }, allHidden ? /* @__PURE__ */ import_react8.default.createElement(EyeOffIcon, { size: 26 }) : /* @__PURE__ */ import_react8.default.createElement(InboxIcon, { size: 26 })), /* @__PURE__ */ import_react8.default.createElement("h3", { className: "mp-empty-title" }, allHidden ? t("allHiddenTitle") : archiveEmpty ? t("emptyTitle") : t("emptyFilteredTitle")), /* @__PURE__ */ import_react8.default.createElement("p", { className: "mp-empty-body" }, allHidden ? t("allHiddenBody").replace("{n}", String(stats.hiddenPrompts || 0)) : archiveEmpty ? t("emptyBody") : t("emptyFilteredBody")), allHidden ? /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => setHiddenOpen(true) }, t("openHiddenManager")) : !archiveEmpty ? /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: clearFilters }, t("clearFilters")) : /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: handleRefresh, disabled: refreshing }, refreshing ? t("refreshing") : t("refresh"))) : null, hasItems ? /* @__PURE__ */ import_react8.default.createElement("div", { className: `mp-card-list mp-card-grid-history${loading ? " is-refreshing" : ""}` }, items.map((item) => /* @__PURE__ */ import_react8.default.createElement(
    PromptCard,
    {
      key: item.id,
      item,
      t,
      terms: data?.terms || [],
      copied: copiedId === item.id,
      copiedId,
      storageAvailable: data?.storageAvailable !== false,
      onCopy: handleCopy,
      onFavorite: handleSaveToLibrary,
      onShowSaved: () => setView("library"),
      onHide: handleHidePrompt,
      onOpen: handleOpen
    }
  ))) : null, hasItems && data?.hasMore ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-load-more-wrap" }, /* @__PURE__ */ import_react8.default.createElement("button", { type: "button", className: "mp-btn mp-load-more", onClick: () => void handleLoadMore(), disabled: loadingMore || loading }, loadingMore ? t("loadingMore") : t("loadMore"))) : null, hasItems && data && !data.hasMore && !loading ? /* @__PURE__ */ import_react8.default.createElement("div", { className: "mp-end" }, t("endOfList")) : null))) : /* @__PURE__ */ import_react8.default.createElement(
    LibraryApp,
    {
      t,
      view,
      onNavigate: setView,
      onOpenSession: openSession,
      onCountChange: setLibraryCount,
      onPackCountChange: setPackCount
    }
  ), /* @__PURE__ */ import_react8.default.createElement("footer", { className: "mp-footer" }, view === "archive" ? t("archiveFooter") : view === "packs" ? t("packsFooter") : t("libraryFooter"))), toast ? /* @__PURE__ */ import_react8.default.createElement("div", { className: `mp-toast mp-toast-${toast.tone}`, role: toast.tone === "error" ? "alert" : "status", "aria-live": "polite" }, toast.tone === "success" ? /* @__PURE__ */ import_react8.default.createElement(CheckIcon, { size: 17 }) : /* @__PURE__ */ import_react8.default.createElement(AlertIcon, { size: 17 }), /* @__PURE__ */ import_react8.default.createElement("span", null, toast.message), toast.action ? /* @__PURE__ */ import_react8.default.createElement(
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
  ) : null) : null, /* @__PURE__ */ import_react8.default.createElement(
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

// src/client/OptimizeInput.jsx
var import_react10 = __toESM(require("react"), 1);

// src/client/diff.js
function diffLines(before, after) {
  const a = String(before ?? "").split(/\r?\n/);
  const b = String(after ?? "").split(/\r?\n/);
  const n = a.length;
  const m = b.length;
  if (n * m > 25e4) {
    return [
      ...a.map((text) => ({ type: "del", text })),
      ...b.map((text) => ({ type: "add", text }))
    ];
  }
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i2 = n - 1; i2 >= 0; i2 -= 1) {
    for (let j2 = m - 1; j2 >= 0; j2 -= 1) {
      dp[i2][j2] = a[i2] === b[j2] ? dp[i2 + 1][j2 + 1] + 1 : Math.max(dp[i2 + 1][j2], dp[i2][j2 + 1]);
    }
  }
  const out = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      out.push({ type: "same", text: a[i] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: "del", text: a[i] });
      i += 1;
    } else {
      out.push({ type: "add", text: b[j] });
      j += 1;
    }
  }
  while (i < n) out.push({ type: "del", text: a[i++] });
  while (j < m) out.push({ type: "add", text: b[j++] });
  return out;
}

// src/client/optimizeStore.js
var import_react9 = require("react");
var IDLE = Object.freeze({
  phase: "idle",
  source: "",
  rounds: [],
  error: "",
  pendingDirection: null
});
var states = /* @__PURE__ */ new Map();
var controllers = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
var PromptOptimizeInteraction = class {
  constructor(sessionId) {
    this.kind = "my-prompt-optimize";
    this.key = `my-prompt-optimize:${sessionId}`;
    this.sessionId = sessionId;
  }
  static keyOf(sessionId) {
    return `my-prompt-optimize:${sessionId}`;
  }
};
function emit() {
  for (const listener of [...listeners]) listener();
}
function setState(sessionId, patch) {
  states.set(sessionId, { ...states.get(sessionId) ?? IDLE, ...patch });
  emit();
}
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function getOptimizeState(sessionId) {
  if (typeof sessionId !== "string" || sessionId === "") return IDLE;
  return states.get(sessionId) ?? IDLE;
}
function useOptimizeState(sessionId) {
  return (0, import_react9.useSyncExternalStore)(
    subscribe,
    () => getOptimizeState(sessionId),
    () => getOptimizeState(sessionId)
  );
}
function resetOptimize(sessionId) {
  if (typeof sessionId !== "string" || sessionId === "") return;
  controllers.get(sessionId)?.abort();
  controllers.delete(sessionId);
  if (states.delete(sessionId)) emit();
}
async function requestRound(sessionId, text, previousAttempts, direction, rounds) {
  controllers.get(sessionId)?.abort();
  const controller = new AbortController();
  controllers.set(sessionId, controller);
  setState(sessionId, {
    phase: "loading",
    source: text,
    rounds,
    error: "",
    pendingDirection: direction
  });
  try {
    const result = await apiOptimizePrompt(sessionId, text, {
      previousAttempts,
      direction,
      signal: controller.signal
    });
    if (controllers.get(sessionId) !== controller) return;
    const round = {
      ...result,
      round: rounds.length + 1,
      direction: result.direction ?? direction ?? null
    };
    setState(sessionId, {
      phase: "ready",
      rounds: [...rounds, round],
      error: "",
      pendingDirection: null
    });
  } catch (failure) {
    if (controller.signal.aborted) return;
    setState(sessionId, {
      phase: "error",
      error: failure?.message || "",
      pendingDirection: null
    });
  } finally {
    if (controllers.get(sessionId) === controller) controllers.delete(sessionId);
  }
}
async function runOptimize(sessionId, text) {
  if (typeof sessionId !== "string" || sessionId === "") return;
  await requestRound(sessionId, text, [], null, []);
}
async function runNextRound(sessionId, direction = null) {
  if (typeof sessionId !== "string" || sessionId === "") return;
  const state = getOptimizeState(sessionId);
  if (state.phase === "loading" || state.source === "") return;
  const previousAttempts = state.rounds.map((round) => round.optimizedText).filter(Boolean);
  await requestRound(sessionId, state.source, previousAttempts, direction, state.rounds);
}
function resetAllOptimizeStates() {
  for (const controller of controllers.values()) controller.abort();
  controllers.clear();
  if (states.size > 0) {
    states.clear();
    emit();
  }
}

// src/client/OptimizeInput.jsx
var DIRECTIONS = [
  { id: "tight", key: "optimizeDirectionTight" },
  { id: "concrete", key: "optimizeDirectionConcrete" },
  { id: "verify", key: "optimizeDirectionVerify" }
];
var DIRECTION_KEYS = Object.fromEntries(DIRECTIONS.map((item) => [item.id, item.key]));
function directionLabel(t, id) {
  return DIRECTION_KEYS[id] ? t(DIRECTION_KEYS[id]) : id;
}
function deriveTitle(text) {
  const first = text.split(/\r?\n/).map((line) => line.replace(/^#+\s*/, "").replace(/[*`>#]/g, "").trim()).find((line) => line !== "");
  const title = (first || "优化后的提示词").replace(/\s+/g, " ").slice(0, 60);
  return title || "优化后的提示词";
}
function OptimizeInput({ sessionId, useInput, openPanel, t: translate }) {
  const t = typeof translate === "function" ? translate : (key) => key;
  const rawDraft = typeof useInput === "function" ? useInput((input) => input.draft) : "";
  const draft = typeof rawDraft === "string" ? rawDraft : "";
  const state = useOptimizeState(sessionId);
  const busy = state.phase === "loading";
  const disabled = draft.trim() === "" || busy;
  function start() {
    if (disabled) return;
    openPanel?.(sessionId);
    void runOptimize(sessionId, draft);
  }
  return /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("style", null, CSS), /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-anchor" }, /* @__PURE__ */ import_react10.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-opt-trigger",
      disabled,
      onClick: start,
      title: draft.trim() === "" ? t("optimizeEmpty") : t("optimizeTitle"),
      "aria-label": t("optimizeTitle")
    },
    busy ? /* @__PURE__ */ import_react10.default.createElement(RefreshIcon, { size: 15, className: "mp-spin" }) : /* @__PURE__ */ import_react10.default.createElement(SparkIcon, { size: 15 }),
    /* @__PURE__ */ import_react10.default.createElement("span", null, busy ? t("optimizeRunning") : t("optimizeButton"))
  )));
}
function OptimizeComposerPanel({ matched, inputActions, closePanel, t: translate }) {
  const t = typeof translate === "function" ? translate : (key) => key;
  const sessionId = matched?.sessionId;
  const state = useOptimizeState(sessionId);
  const rounds = state.rounds;
  const [selectedIndex, setSelectedIndex] = (0, import_react10.useState)(0);
  const [copied, setCopied] = (0, import_react10.useState)(false);
  const [saved, setSaved] = (0, import_react10.useState)(false);
  const [saving, setSaving] = (0, import_react10.useState)(false);
  const [notice, setNotice] = (0, import_react10.useState)("");
  (0, import_react10.useEffect)(() => {
    if (rounds.length > 0) setSelectedIndex(rounds.length - 1);
  }, [rounds.length]);
  (0, import_react10.useEffect)(() => {
    setCopied(false);
    setSaved(false);
    setSaving(false);
    setNotice("");
  }, [selectedIndex, rounds.length]);
  const activeIndex = Math.min(selectedIndex, Math.max(0, rounds.length - 1));
  const active = rounds[activeIndex];
  const previousText = activeIndex === 0 ? state.source : rounds[activeIndex - 1]?.optimizedText ?? "";
  const diff = (0, import_react10.useMemo)(
    () => active ? diffLines(previousText, active.optimizedText) : [],
    [active, previousText]
  );
  const added = diff.filter((line) => line.type === "add").length;
  const removed = diff.filter((line) => line.type === "del").length;
  const hasDiff = added > 0 || removed > 0;
  if (state.phase === "idle") return null;
  const busy = state.phase === "loading";
  const initialLoading = busy && rounds.length === 0;
  const ready = active !== void 0;
  function close() {
    closePanel?.(sessionId);
  }
  function retry() {
    if (busy) return;
    if (rounds.length === 0) {
      void runOptimize(sessionId, state.source);
      return;
    }
    void runNextRound(sessionId, null);
  }
  function applyResult() {
    if (!ready) return;
    inputActions?.setDraft?.(active.optimizedText);
    close();
  }
  async function copyResult() {
    if (!ready) return;
    try {
      await copyText(active.optimizedText);
      setCopied(true);
      setNotice(t("optimizeCopyNotice"));
    } catch {
      setNotice(t("optimizeCopyFailed"));
    }
  }
  async function saveResult() {
    if (!ready || saving || saved) return;
    setSaving(true);
    try {
      await apiCreateLibraryItem({
        title: deriveTitle(active.optimizedText),
        text: active.optimizedText,
        category: "优化",
        tags: ["优化", ...active.direction ? [directionLabel(t, active.direction)] : []],
        note: `输入框优化 · 第 ${active.round ?? activeIndex + 1} 轮${active.direction ? ` · ${directionLabel(t, active.direction)}` : ""}`
      });
      setSaved(true);
      setNotice(t("optimizeSavedNotice"));
    } catch (failure) {
      setNotice(failure?.message || t("optimizeSavingFailed"));
    } finally {
      setSaving(false);
    }
  }
  function runDirection(direction) {
    if (busy) return;
    void runNextRound(sessionId, direction);
  }
  const activeChanges = Array.isArray(active?.changes) ? active.changes : [];
  const activeCritique = Array.isArray(active?.critique) ? active.critique : [];
  const activeAcceptance = Array.isArray(active?.acceptance) ? active.acceptance : [];
  const totalNotes = activeChanges.length + activeCritique.length + activeAcceptance.length;
  return /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-inline", role: "region", "aria-label": t("optimizeTitle") }, /* @__PURE__ */ import_react10.default.createElement("style", null, CSS), /* @__PURE__ */ import_react10.default.createElement("header", { className: "mp-opt-head" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-heading" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react10.default.createElement(SparkIcon, { size: 19 })), /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement("h2", { className: "mp-opt-title" }, t("optimizeTitle")), /* @__PURE__ */ import_react10.default.createElement("p", { className: "mp-opt-sub" }, t("optimizeSubtitle")))), /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "mp-opt-close", onClick: close, "aria-label": t("close"), title: t("close") }, /* @__PURE__ */ import_react10.default.createElement(XIcon, { size: 17 }))), initialLoading ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-loading", role: "status" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-loading-head" }, /* @__PURE__ */ import_react10.default.createElement(RefreshIcon, { size: 16, className: "mp-spin" }), /* @__PURE__ */ import_react10.default.createElement("span", null, t("optimizeRunning"))), /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-label" }, t("optimizeOriginal")), /* @__PURE__ */ import_react10.default.createElement("pre", { className: "mp-opt-text" }, state.source)) : null, state.phase === "error" ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-error", role: "alert" }, /* @__PURE__ */ import_react10.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement("strong", null, t("optimizeErrorTitle")), /* @__PURE__ */ import_react10.default.createElement("p", null, state.error || t("optimizeErrorTitle")))) : null, rounds.length > 0 ? /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-rounds", role: "tablist", "aria-label": t("optimizeRounds") }, rounds.map((round, index) => /* @__PURE__ */ import_react10.default.createElement(
    "button",
    {
      key: round.round ?? index,
      type: "button",
      role: "tab",
      "aria-selected": index === activeIndex,
      className: `mp-opt-round-chip${index === activeIndex ? " is-active" : ""}`,
      onClick: () => setSelectedIndex(index)
    },
    /* @__PURE__ */ import_react10.default.createElement("span", null, t("optimizeRound").replace("{n}", String(index + 1))),
    round.direction ? /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-round-dir" }, directionLabel(t, round.direction)) : null
  )), busy ? /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-round-loading", role: "status" }, /* @__PURE__ */ import_react10.default.createElement(RefreshIcon, { size: 14, className: "mp-spin" }), /* @__PURE__ */ import_react10.default.createElement("span", null, t("optimizeRunningNext"))) : null), /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-directions" }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-label" }, t("optimizeDirections")), /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-direction-chips" }, DIRECTIONS.map((direction) => /* @__PURE__ */ import_react10.default.createElement(
    "button",
    {
      key: direction.id,
      type: "button",
      className: `mp-opt-direction${state.pendingDirection === direction.id && busy ? " is-pending" : ""}`,
      disabled: busy,
      onClick: () => runDirection(direction.id)
    },
    t(direction.key)
  )))), active ? /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("section", { className: "mp-opt-result-panel", "aria-label": t("optimizeResult") }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-result-head" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "mp-opt-label" }, t("optimizeResult")), /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-diff-stats" }, "+", added, " −", removed)), /* @__PURE__ */ import_react10.default.createElement("pre", { className: "mp-opt-text mp-opt-result-text" }, active.optimizedText)), /* @__PURE__ */ import_react10.default.createElement("details", { className: "mp-opt-more mp-opt-diff-details" }, /* @__PURE__ */ import_react10.default.createElement("summary", null, t("optimizeShowDiff").replace("{added}", String(added)).replace("{removed}", String(removed))), /* @__PURE__ */ import_react10.default.createElement("section", { className: "mp-opt-diff", "aria-label": t("optimizeDiffAria") }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-diff-head" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "mp-opt-label" }, activeIndex === 0 ? t("optimizeDiffOriginal") : t("optimizeDiffPrevious")), /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-diff-stats" }, "+", added, " −", removed)), hasDiff ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-diff-body" }, diff.map((line, index) => /* @__PURE__ */ import_react10.default.createElement("div", { key: `${index}-${line.type}`, className: `mp-opt-diff-line is-${line.type}` }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-diff-sign", "aria-hidden": "true" }, line.type === "add" ? "+" : line.type === "del" ? "−" : " "), /* @__PURE__ */ import_react10.default.createElement("span", null, line.text === "" ? " " : line.text)))) : /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-no-diff" }, t("optimizeNoDiff")))), totalNotes > 0 ? /* @__PURE__ */ import_react10.default.createElement("details", { className: "mp-opt-more mp-opt-notes-details" }, /* @__PURE__ */ import_react10.default.createElement("summary", null, t("optimizeNotesDetails").replace("{n}", String(totalNotes))), /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-notes-grid" }, activeChanges.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("section", { className: "mp-opt-notes" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "mp-opt-label" }, t("optimizeRewriteChanges")), /* @__PURE__ */ import_react10.default.createElement("ul", { className: "mp-opt-list" }, activeChanges.map((change, index) => /* @__PURE__ */ import_react10.default.createElement("li", { key: `${index}-${change}` }, change)))) : null, activeCritique.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("section", { className: "mp-opt-notes" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "mp-opt-label" }, t("optimizeSelfReview")), /* @__PURE__ */ import_react10.default.createElement("ul", { className: "mp-opt-list" }, activeCritique.map((change, index) => /* @__PURE__ */ import_react10.default.createElement("li", { key: `${index}-${change}` }, change)))) : null), activeAcceptance.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("section", { className: "mp-opt-notes" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "mp-opt-label" }, t("optimizeAcceptance")), /* @__PURE__ */ import_react10.default.createElement("ul", { className: "mp-opt-list" }, activeAcceptance.map((criterion, index) => /* @__PURE__ */ import_react10.default.createElement("li", { key: `${index}-${criterion.text}` }, criterion.text, criterion.command ? /* @__PURE__ */ import_react10.default.createElement("code", { className: "mp-opt-command" }, criterion.command) : null)))) : null) : null, /* @__PURE__ */ import_react10.default.createElement("details", { className: "mp-opt-more mp-opt-original" }, /* @__PURE__ */ import_react10.default.createElement("summary", null, t("optimizeOriginal")), /* @__PURE__ */ import_react10.default.createElement("pre", { className: "mp-opt-text" }, state.source)), /* @__PURE__ */ import_react10.default.createElement("div", { className: "mp-opt-meta" }, /* @__PURE__ */ import_react10.default.createElement("span", null, t("optimizeModel"), ": ", active.provider, "/", active.model))) : null) : null, /* @__PURE__ */ import_react10.default.createElement("footer", { className: "mp-opt-actions" }, notice !== "" ? /* @__PURE__ */ import_react10.default.createElement("span", { className: "mp-opt-inline-notice", role: "status" }, notice) : null, /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "mp-btn", onClick: close }, t("cancel")), ready ? /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "mp-btn", onClick: retry, disabled: busy }, /* @__PURE__ */ import_react10.default.createElement(RefreshIcon, { size: 15 }), /* @__PURE__ */ import_react10.default.createElement("span", null, t("optimizeRetry"))), /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => void copyResult() }, copied ? /* @__PURE__ */ import_react10.default.createElement(CheckIcon, { size: 15 }) : /* @__PURE__ */ import_react10.default.createElement(CopyIcon, { size: 15 }), /* @__PURE__ */ import_react10.default.createElement("span", null, copied ? t("copied") : t("optimizeCopy"))), /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => void saveResult(), disabled: saving || saved }, saved ? /* @__PURE__ */ import_react10.default.createElement(CheckIcon, { size: 15 }) : null, /* @__PURE__ */ import_react10.default.createElement("span", null, saved ? t("optimizeSaved") : saving ? t("optimizeSaving") : t("optimizeSaveLibrary"))), /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: applyResult, disabled: busy }, /* @__PURE__ */ import_react10.default.createElement(CheckIcon, { size: 15 }), /* @__PURE__ */ import_react10.default.createElement("span", null, t("optimizeApply")))) : null, state.phase === "error" ? /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: retry, disabled: busy }, /* @__PURE__ */ import_react10.default.createElement(RefreshIcon, { size: 15 }), /* @__PURE__ */ import_react10.default.createElement("span", null, t("retry"))) : null));
}

// src/client/PromptPicker.jsx
var import_react11 = __toESM(require("react"), 1);
var PAGE_SIZE3 = 60;
var CURATED_PAGE_SIZE = 30;
var CURATED_SEARCH_VERSION = 2;
function excerpt(text, max = 180) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean;
}
function promptKey(item) {
  return `${item.packId ?? "saved"}:${item.id}`;
}
function sceneShortName(name) {
  return String(name ?? "").split(" · ")[0];
}
var SEARCH_SUGGESTION_KEYS = [
  "pickerSuggestWrite",
  "pickerSuggestDesign",
  "pickerSuggestPlan",
  "pickerSuggestBrainstorm",
  "pickerSuggestAnalyze",
  "pickerSuggestCode"
];
function CuratedPromptCard({ item, t, expanded, showSource, onToggle, onInsert }) {
  const text = typeof item.text === "string" ? item.text : "";
  const isLong = text.length > 280 || text.split("\n").length > 5;
  const tags = Array.isArray(item.tags) ? item.tags : [];
  return /* @__PURE__ */ import_react11.default.createElement("article", { className: "mp-pick-item mp-pick-item-curated" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-head" }, /* @__PURE__ */ import_react11.default.createElement("h3", { className: "mp-pick-item-title" }, item.title || t("pickerUntitled"))), showSource && item.packName ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-source" }, t("packFromBadge"), " · ", item.packName) : null, expanded ? /* @__PURE__ */ import_react11.default.createElement("pre", { className: "mp-pick-item-full" }, text) : /* @__PURE__ */ import_react11.default.createElement("p", { className: "mp-pick-item-excerpt is-curated" }, excerpt(text, 250)), item.category || tags.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-tags" }, item.category ? /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-tag" }, item.category) : null, tags.slice(0, 4).map((name) => /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-tag", key: name }, name))) : null, item.note ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-note" }, t("pickerNote"), ": ", excerpt(item.note, 140)) : null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-actions" }, isLong ? /* @__PURE__ */ import_react11.default.createElement(
    "button",
    {
      type: "button",
      className: "mp-link-btn mp-pick-preview-toggle",
      onClick: onToggle,
      "aria-expanded": expanded
    },
    expanded ? t("collapse") : t("expand")
  ) : null, /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => onInsert(item, true) }, t("pickerAppend")), /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => onInsert(item, false) }, t("pickerReplace"))));
}
function PromptPicker({ useInput, inputActions, useDocumentPortal, t: translate }) {
  const t = typeof translate === "function" ? translate : (key) => key;
  const rawDraft = typeof useInput === "function" ? useInput((input) => input.draft) : "";
  const draft = typeof rawDraft === "string" ? rawDraft : "";
  const DocumentPortal = typeof useDocumentPortal === "function" ? useDocumentPortal() : null;
  const buttonRef = (0, import_react11.useRef)(null);
  const popoverRef = (0, import_react11.useRef)(null);
  const savedSeq = (0, import_react11.useRef)(0);
  const searchSeq = (0, import_react11.useRef)(0);
  const packSeq = (0, import_react11.useRef)(0);
  const [open, setOpen] = (0, import_react11.useState)(false);
  const [branch, setBranch] = (0, import_react11.useState)("curated");
  const [anchor, setAnchor] = (0, import_react11.useState)(null);
  const [expandedKeys, setExpandedKeys] = (0, import_react11.useState)(() => /* @__PURE__ */ new Set());
  const [queryInput, setQueryInput] = (0, import_react11.useState)("");
  const [query, setQuery] = (0, import_react11.useState)("");
  const [category, setCategory] = (0, import_react11.useState)("");
  const [tag, setTag] = (0, import_react11.useState)("");
  const [scope, setScope] = (0, import_react11.useState)("all");
  const [sort, setSort] = (0, import_react11.useState)("newest");
  const [items, setItems] = (0, import_react11.useState)([]);
  const [total, setTotal] = (0, import_react11.useState)(0);
  const [hasMore, setHasMore] = (0, import_react11.useState)(false);
  const [page, setPage] = (0, import_react11.useState)(1);
  const [categories, setCategories] = (0, import_react11.useState)([]);
  const [tagCounts, setTagCounts] = (0, import_react11.useState)([]);
  const [loading, setLoading] = (0, import_react11.useState)(false);
  const [loadingMore, setLoadingMore] = (0, import_react11.useState)(false);
  const [error, setError] = (0, import_react11.useState)("");
  const [reloadKey, setReloadKey] = (0, import_react11.useState)(0);
  const [packs, setPacks] = (0, import_react11.useState)([]);
  const [packsLoading, setPacksLoading] = (0, import_react11.useState)(false);
  const [packsError, setPacksError] = (0, import_react11.useState)("");
  const [packsReloadKey, setPacksReloadKey] = (0, import_react11.useState)(0);
  const [hostOutdated, setHostOutdated] = (0, import_react11.useState)(false);
  const [activePackId, setActivePackId] = (0, import_react11.useState)(null);
  const [packDetail, setPackDetail] = (0, import_react11.useState)(null);
  const [packCategory, setPackCategory] = (0, import_react11.useState)("");
  const [packLoading, setPackLoading] = (0, import_react11.useState)(false);
  const [packLoadingMore, setPackLoadingMore] = (0, import_react11.useState)(false);
  const [packError, setPackError] = (0, import_react11.useState)("");
  const [packReloadKey, setPackReloadKey] = (0, import_react11.useState)(0);
  const [curatedQueryInput, setCuratedQueryInput] = (0, import_react11.useState)("");
  const [curatedQuery, setCuratedQuery] = (0, import_react11.useState)("");
  const [searchItems, setSearchItems] = (0, import_react11.useState)([]);
  const [searchScenes, setSearchScenes] = (0, import_react11.useState)([]);
  const [searchTotal, setSearchTotal] = (0, import_react11.useState)(0);
  const [searchPage, setSearchPage] = (0, import_react11.useState)(1);
  const [searchHasMore, setSearchHasMore] = (0, import_react11.useState)(false);
  const [searchLoading, setSearchLoading] = (0, import_react11.useState)(false);
  const [searchLoadingMore, setSearchLoadingMore] = (0, import_react11.useState)(false);
  const [searchError, setSearchError] = (0, import_react11.useState)("");
  const [searchReloadKey, setSearchReloadKey] = (0, import_react11.useState)(0);
  (0, import_react11.useEffect)(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 220);
    return () => clearTimeout(timer);
  }, [queryInput]);
  (0, import_react11.useEffect)(() => {
    const timer = setTimeout(() => setCuratedQuery(curatedQueryInput.trim()), 220);
    return () => clearTimeout(timer);
  }, [curatedQueryInput]);
  (0, import_react11.useEffect)(() => {
    if (!open || branch !== "saved") return void 0;
    let active = true;
    const controller = new AbortController();
    const seq = ++savedSeq.current;
    setLoading(true);
    setError("");
    setLoadingMore(false);
    apiGetLibrary({ q: query, category, tag, scope, sort }, 1, PAGE_SIZE3, controller.signal).then((result) => {
      if (!active || seq !== savedSeq.current) return;
      setItems(result.items || []);
      setTotal(result.total || 0);
      setHasMore(result.hasMore === true);
      setPage(result.page || 1);
      setCategories(result.categories || []);
      setTagCounts(result.tagCounts || []);
    }).catch((failure) => {
      if (!active || controller.signal.aborted || seq !== savedSeq.current) return;
      setError(failure?.message || t("pickerError"));
    }).finally(() => {
      if (active && seq === savedSeq.current) setLoading(false);
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, [open, branch, query, category, tag, scope, sort, reloadKey, t]);
  (0, import_react11.useEffect)(() => {
    if (!open || branch !== "curated") return void 0;
    let active = true;
    setPacksLoading(true);
    setPacksError("");
    apiGetPacks().then((result) => {
      if (!active) return;
      setPacks(result.packs || []);
      setHostOutdated(result.searchVersion !== CURATED_SEARCH_VERSION);
    }).catch((failure) => {
      if (active) setPacksError(failure?.message || t("pickerCuratedError"));
    }).finally(() => {
      if (active) setPacksLoading(false);
    });
    return () => {
      active = false;
    };
  }, [open, branch, packsReloadKey, t]);
  (0, import_react11.useEffect)(() => {
    if (!open || branch !== "curated" || curatedQuery === "" || hostOutdated) {
      setSearchItems([]);
      setSearchScenes([]);
      setSearchTotal(0);
      setSearchPage(1);
      setSearchHasMore(false);
      setSearchLoading(false);
      setSearchLoadingMore(false);
      setSearchError("");
      return void 0;
    }
    let active = true;
    const controller = new AbortController();
    const seq = ++searchSeq.current;
    setSearchLoading(true);
    setSearchError("");
    setSearchLoadingMore(false);
    apiSearchPacks(curatedQuery, 1, CURATED_PAGE_SIZE, controller.signal).then((result) => {
      if (!active || seq !== searchSeq.current) return;
      setSearchItems(result.items || []);
      setSearchScenes(result.scenes || []);
      setSearchTotal(result.total || 0);
      setSearchPage(result.page || 1);
      setSearchHasMore(result.hasMore === true);
    }).catch((failure) => {
      if (!active || controller.signal.aborted || seq !== searchSeq.current) return;
      if (failure?.status === 404 && failure?.code === "not_found") {
        setHostOutdated(true);
        setSearchError("");
        return;
      }
      setSearchError(failure?.message || t("pickerCuratedError"));
    }).finally(() => {
      if (active && seq === searchSeq.current) setSearchLoading(false);
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, [open, branch, curatedQuery, searchReloadKey, hostOutdated, t]);
  (0, import_react11.useEffect)(() => {
    if (!open || branch !== "curated" || activePackId === null || curatedQuery !== "") return void 0;
    let active = true;
    const seq = ++packSeq.current;
    setPackLoading(true);
    setPackLoadingMore(false);
    setPackError("");
    apiGetPack(activePackId, { category: packCategory, page: 1, pageSize: CURATED_PAGE_SIZE }).then((result) => {
      if (active && seq === packSeq.current) setPackDetail(result);
    }).catch((failure) => {
      if (active && seq === packSeq.current) setPackError(failure?.message || t("pickerCuratedError"));
    }).finally(() => {
      if (active && seq === packSeq.current) setPackLoading(false);
    });
    return () => {
      active = false;
    };
  }, [open, branch, activePackId, packCategory, curatedQuery, packReloadKey, t]);
  (0, import_react11.useEffect)(() => {
    if (!open) return void 0;
    function place() {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;
      const width = popoverRef.current?.offsetWidth || Math.min(640, Math.max(0, window.innerWidth - 24));
      const right = Math.min(Math.max(12, window.innerWidth - rect.right), Math.max(12, window.innerWidth - width - 12));
      setAnchor({
        right,
        bottom: Math.max(12, window.innerHeight - rect.top + 8),
        maxHeight: Math.max(240, Math.min(600, rect.top - 24))
      });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);
  (0, import_react11.useEffect)(() => {
    if (!open) return void 0;
    function onPointerDown(event) {
      if (popoverRef.current?.contains(event.target) || buttonRef.current?.contains(event.target)) return;
      setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  function resetCuratedView() {
    setExpandedKeys(/* @__PURE__ */ new Set());
    setHostOutdated(false);
    setActivePackId(null);
    setPackDetail(null);
    setPackCategory("");
    setPackError("");
    setPackLoadingMore(false);
    setCuratedQueryInput("");
    setCuratedQuery("");
    setSearchItems([]);
    setSearchScenes([]);
    setSearchTotal(0);
    setSearchPage(1);
    setSearchHasMore(false);
    setSearchError("");
    setSearchLoadingMore(false);
  }
  function toggle() {
    if (open) {
      setOpen(false);
      return;
    }
    setBranch("curated");
    setExpandedKeys(/* @__PURE__ */ new Set());
    setPacksError("");
    resetCuratedView();
    setQueryInput("");
    setQuery("");
    setCategory("");
    setTag("");
    setScope("all");
    setSort("newest");
    setError("");
    setItems([]);
    setTotal(0);
    setHasMore(false);
    setPage(1);
    setOpen(true);
  }
  function switchBranch(next) {
    if (next === branch) return;
    setBranch(next);
    setExpandedKeys(/* @__PURE__ */ new Set());
    setError("");
    setQueryInput("");
    setQuery("");
    setCategory("");
    setTag("");
    setScope("all");
    setSort("newest");
    resetCuratedView();
  }
  function openPack(packId) {
    setExpandedKeys(/* @__PURE__ */ new Set());
    setActivePackId(packId);
    setPackDetail(null);
    setPackCategory("");
    setPackError("");
    setPackLoadingMore(false);
  }
  function backToScenes() {
    setExpandedKeys(/* @__PURE__ */ new Set());
    setActivePackId(null);
    setPackDetail(null);
    setPackCategory("");
    setPackError("");
    setPackLoadingMore(false);
  }
  function openRelatedScene(packId) {
    setExpandedKeys(/* @__PURE__ */ new Set());
    setCuratedQueryInput("");
    setCuratedQuery("");
    setSearchItems([]);
    setSearchScenes([]);
    setSearchTotal(0);
    setSearchPage(1);
    setSearchHasMore(false);
    setSearchError("");
    setSearchLoadingMore(false);
    setActivePackId(packId);
    setPackDetail(null);
    setPackCategory("");
    setPackError("");
    setPackLoadingMore(false);
  }
  function applyCuratedSuggestion(value) {
    setCuratedQueryInput(value);
    setCuratedQuery(value);
  }
  function toggleExpanded(key) {
    setExpandedKeys((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }
  function insert(item, append) {
    const text = typeof item.text === "string" ? item.text : "";
    if (text === "") return;
    if (append) {
      const current = draft.replace(/\s+$/, "");
      inputActions?.setDraft?.(current === "" ? text : `${current}

${text}`);
    } else {
      inputActions?.setDraft?.(text);
    }
    setOpen(false);
  }
  async function loadMoreSaved() {
    if (loadingMore || !hasMore) return;
    const seq = savedSeq.current;
    setLoadingMore(true);
    try {
      const result = await apiGetLibrary({ q: query, category, tag, scope, sort }, page + 1, PAGE_SIZE3);
      if (seq !== savedSeq.current) return;
      setItems((current) => [...current, ...result.items || []]);
      setTotal(result.total || 0);
      setHasMore(result.hasMore === true);
      setPage(result.page || page + 1);
      setCategories(result.categories || []);
      setTagCounts(result.tagCounts || []);
    } catch (failure) {
      if (seq === savedSeq.current) setError(failure?.message || t("pickerError"));
    } finally {
      setLoadingMore(false);
    }
  }
  async function loadMoreSearch() {
    if (searchLoadingMore || !searchHasMore) return;
    const seq = searchSeq.current;
    setSearchLoadingMore(true);
    try {
      const result = await apiSearchPacks(curatedQuery, searchPage + 1, CURATED_PAGE_SIZE);
      if (seq !== searchSeq.current) return;
      setSearchItems((current) => [...current, ...result.items || []]);
      setSearchTotal(result.total || 0);
      setSearchPage(result.page || searchPage + 1);
      setSearchHasMore(result.hasMore === true);
    } catch (failure) {
      if (seq === searchSeq.current) setSearchError(failure?.message || t("pickerCuratedError"));
    } finally {
      setSearchLoadingMore(false);
    }
  }
  async function loadMorePack() {
    if (!activePackId || packLoadingMore || !packDetail?.hasMore) return;
    const seq = packSeq.current;
    const currentDetail = packDetail;
    setPackLoadingMore(true);
    try {
      const next = await apiGetPack(activePackId, {
        category: packCategory,
        page: currentDetail.page + 1,
        pageSize: CURATED_PAGE_SIZE
      });
      if (seq !== packSeq.current) return;
      setPackDetail((current) => current && current.page === currentDetail.page ? { ...next, items: [...current.items, ...next.items || []] } : current);
    } catch (failure) {
      if (seq === packSeq.current) setPackError(failure?.message || t("pickerCuratedError"));
    } finally {
      setPackLoadingMore(false);
    }
  }
  const placeholder = scope === "text" ? t("searchScopeTextPlaceholder") : scope === "note" ? t("searchScopeNotePlaceholder") : scope === "tags" ? t("searchScopeTagsPlaceholder") : t("pickerSearch");
  const scenePacks = packs.filter((pack) => pack.order < 100);
  const morePacks = packs.filter((pack) => pack.order >= 100);
  const activePackSummary = packs.find((pack) => pack.id === activePackId) || null;
  const curatedSearchActive = curatedQuery !== "";
  const packCategoryOptions = packDetail?.categories || [];
  const packTotal = packDetail?.total || 0;
  function renderCuratedItems(list, showSource, footer) {
    return /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, list.map((item) => {
      const key = promptKey(item);
      return /* @__PURE__ */ import_react11.default.createElement(
        CuratedPromptCard,
        {
          key,
          item,
          t,
          expanded: expandedKeys.has(key),
          showSource,
          onToggle: () => toggleExpanded(key),
          onInsert: insert
        }
      );
    }), footer);
  }
  function renderCuratedBranch() {
    if (hostOutdated) return null;
    if (curatedSearchActive) {
      return /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-meta" }, /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerCount").replace("{n}", String(searchTotal))), searchItems.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerShown").replace("{shown}", String(searchItems.length)).replace("{total}", String(searchTotal))) : null, /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          className: "mp-link-btn mp-pick-refresh",
          onClick: () => setSearchReloadKey((key) => key + 1),
          title: t("refresh")
        },
        /* @__PURE__ */ import_react11.default.createElement(RefreshIcon, { size: 14, className: searchLoading ? "mp-spin" : "" }),
        /* @__PURE__ */ import_react11.default.createElement("span", null, t("refresh"))
      )), searchError !== "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-error", role: "alert" }, /* @__PURE__ */ import_react11.default.createElement(AlertIcon, { size: 17 }), /* @__PURE__ */ import_react11.default.createElement("span", null, searchError), /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setSearchReloadKey((key) => key + 1) }, t("retry"))) : null, searchScenes.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-related", "aria-label": t("pickerRelatedScenes") }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-related-label" }, t("pickerRelatedScenes")), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-related-list" }, searchScenes.map((scene) => /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          key: scene.id,
          className: "mp-pick-related-chip",
          "data-scene-id": scene.id,
          onClick: () => openRelatedScene(scene.id)
        },
        /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-related-name" }, sceneShortName(scene.name)),
        /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-related-count" }, t("pickerSceneCount").replace("{n}", String(scene.itemCount)))
      )))) : null, searchLoading && searchItems.length === 0 && searchError === "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-state" }, t("loading")) : null, !searchLoading && searchError === "" && searchItems.length === 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-title" }, t("pickerCuratedEmpty")), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-hint" }, t("pickerCuratedEmptyHint")), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-suggest" }, /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerSuggestPrefix")), SEARCH_SUGGESTION_KEYS.map((key) => /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          key,
          className: "mp-pick-suggest-chip",
          onClick: () => applyCuratedSuggestion(t(key))
        },
        t(key)
      )))) : null, searchItems.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-list" }, renderCuratedItems(searchItems, true, null)) : null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-footer" }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-hint" }, t("pickerCuratedFooter")), searchHasMore ? /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => void loadMoreSearch(), disabled: searchLoadingMore }, searchLoadingMore ? t("loadingMore") : t("loadMore")) : null));
    }
    if (activePackId !== null) {
      return /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-detail-head" }, /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-link-btn mp-pick-back", onClick: backToScenes }, "← ", t("pickerBackScenes")), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-detail-title-row" }, /* @__PURE__ */ import_react11.default.createElement("h3", { className: "mp-pick-detail-title" }, packDetail?.name || activePackSummary?.name || t("loading")), packDetail ? /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-detail-count" }, t("pickerCount").replace("{n}", String(packTotal))) : null), activePackSummary?.description || packDetail?.description ? /* @__PURE__ */ import_react11.default.createElement("p", { className: "mp-pick-detail-desc" }, packDetail?.description || activePackSummary.description) : null, packDetail && packCategoryOptions.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-cats", "aria-label": t("packAllCategories") }, /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          className: `mp-pick-cat${packCategory === "" ? " is-active" : ""}`,
          onClick: () => setPackCategory("")
        },
        t("packAllCategories")
      ), packCategoryOptions.map((option) => /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          key: option.name,
          className: `mp-pick-cat${packCategory === option.name ? " is-active" : ""}`,
          onClick: () => setPackCategory((current) => current === option.name ? "" : option.name)
        },
        option.name,
        " (",
        option.count,
        ")"
      ))) : null), packError !== "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-error", role: "alert" }, /* @__PURE__ */ import_react11.default.createElement(AlertIcon, { size: 17 }), /* @__PURE__ */ import_react11.default.createElement("span", null, packError), /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setPackReloadKey((key) => key + 1) }, t("retry"))) : null, packLoading && packDetail === null && packError === "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-state" }, t("loading")) : null, !packLoading && packError === "" && packDetail !== null && packDetail.total === 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-title" }, t("pickerCuratedEmpty")), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-hint" }, t("pickerCuratedEmptyHint"))) : null, packDetail && packDetail.items.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: `mp-pick-list${packLoading ? " is-refreshing" : ""}` }, renderCuratedItems(packDetail.items, false, null)) : null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-footer" }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-hint" }, t("pickerCuratedFooter")), packDetail?.hasMore ? /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => void loadMorePack(), disabled: packLoadingMore }, packLoadingMore ? t("loadingMore") : t("loadMore")) : null));
    }
    return /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, packsError !== "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-error", role: "alert" }, /* @__PURE__ */ import_react11.default.createElement(AlertIcon, { size: 17 }), /* @__PURE__ */ import_react11.default.createElement("span", null, packsError), /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setPacksReloadKey((key) => key + 1) }, t("retry"))) : null, packsLoading && packs.length === 0 && packsError === "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-state" }, t("loading")) : null, !packsLoading && packsError === "" && packs.length === 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-title" }, t("pickerCuratedEmpty")), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-hint" }, t("pickerCuratedEmptyHint"))) : null, packs.length > 0 ? /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-section-head" }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-section-title" }, t("pickerScenesTitle")), /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-section-hint" }, t("pickerScenesHint"))), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-scenes" }, scenePacks.map((pack) => /* @__PURE__ */ import_react11.default.createElement(
      "button",
      {
        type: "button",
        key: pack.id,
        className: "mp-pick-scene",
        "data-pack-id": pack.id,
        onClick: () => openPack(pack.id)
      },
      /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-scene-top" }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-scene-name" }, pack.name), /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-scene-count" }, t("pickerSceneCount").replace("{n}", String(pack.itemCount)))),
      /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-scene-desc" }, pack.description)
    ))), morePacks.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-more" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-section-title" }, t("pickerMoreCollections")), morePacks.map((pack) => /* @__PURE__ */ import_react11.default.createElement(
      "button",
      {
        type: "button",
        key: pack.id,
        className: "mp-pick-collection",
        "data-pack-id": pack.id,
        onClick: () => openPack(pack.id)
      },
      /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-collection-name" }, pack.name),
      /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-collection-count" }, t("pickerSceneCount").replace("{n}", String(pack.itemCount)), " ›")
    ))) : null) : null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-footer" }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-hint" }, t("pickerCuratedFooter"))));
  }
  return /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, /* @__PURE__ */ import_react11.default.createElement("style", null, CSS), /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-anchor" }, /* @__PURE__ */ import_react11.default.createElement(
    "button",
    {
      ref: buttonRef,
      type: "button",
      className: "mp-pick-trigger",
      onClick: toggle,
      "aria-haspopup": "dialog",
      "aria-expanded": open,
      title: t("pickerButtonTitle")
    },
    /* @__PURE__ */ import_react11.default.createElement(LibraryIcon, { size: 15 }),
    /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerButton"))
  )), open ? (() => {
    const popover = /* @__PURE__ */ import_react11.default.createElement(
      "div",
      {
        ref: popoverRef,
        className: "mp-pick-popover",
        role: "dialog",
        "aria-label": t("pickerTitle"),
        style: anchor ? { right: anchor.right, bottom: anchor.bottom, maxHeight: anchor.maxHeight } : void 0
      },
      /* @__PURE__ */ import_react11.default.createElement("header", { className: "mp-pick-head" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-heading" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react11.default.createElement(LibraryIcon, { size: 18 })), /* @__PURE__ */ import_react11.default.createElement("div", null, /* @__PURE__ */ import_react11.default.createElement("h2", { className: "mp-pick-title" }, t("pickerTitle")), /* @__PURE__ */ import_react11.default.createElement("p", { className: "mp-pick-sub" }, branch === "curated" ? t("pickerCuratedSubtitle") : t("pickerSubtitle")))), /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-opt-close", onClick: () => setOpen(false), "aria-label": t("close"), title: t("close") }, /* @__PURE__ */ import_react11.default.createElement(XIcon, { size: 17 }))),
      /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-branches", role: "tablist", "aria-label": t("pickerBranchAria") }, /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": branch === "curated",
          className: `mp-pick-branch${branch === "curated" ? " is-active" : ""}`,
          "data-branch": "curated",
          onClick: () => switchBranch("curated")
        },
        /* @__PURE__ */ import_react11.default.createElement(SparkIcon, { size: 15 }),
        /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerBranchCurated"))
      ), /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": branch === "saved",
          className: `mp-pick-branch${branch === "saved" ? " is-active" : ""}`,
          "data-branch": "saved",
          onClick: () => switchBranch("saved")
        },
        /* @__PURE__ */ import_react11.default.createElement(StarIcon, { size: 15 }),
        /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerBranchSaved"))
      )),
      branch === "saved" ? /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-search" }, /* @__PURE__ */ import_react11.default.createElement(SearchIcon, { size: 17, className: "mp-search-icon" }), /* @__PURE__ */ import_react11.default.createElement(
        "input",
        {
          className: "mp-pick-search-input",
          type: "search",
          value: queryInput,
          onChange: (event) => setQueryInput(event.target.value),
          placeholder,
          "aria-label": placeholder,
          autoComplete: "off",
          spellCheck: "false"
        }
      ), queryInput !== "" ? /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          className: "mp-search-clear",
          onClick: () => {
            setQueryInput("");
            setQuery("");
          },
          "aria-label": t("clearSearch"),
          title: t("clearSearch")
        },
        /* @__PURE__ */ import_react11.default.createElement(XIcon, { size: 15 })
      ) : null), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-filters" }, /* @__PURE__ */ import_react11.default.createElement(
        "select",
        {
          className: "mp-pick-select",
          value: category,
          onChange: (event) => setCategory(event.target.value),
          "aria-label": t("libraryCategory")
        },
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "" }, t("pickerAllCategories")),
        categories.map((option) => /* @__PURE__ */ import_react11.default.createElement("option", { key: option.name, value: option.name }, option.name, " (", option.count, ")"))
      ), /* @__PURE__ */ import_react11.default.createElement(
        "select",
        {
          className: "mp-pick-select",
          value: tag,
          onChange: (event) => setTag(event.target.value),
          "aria-label": t("pickerTagFilter")
        },
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "" }, t("pickerAllTags")),
        tagCounts.map((option) => /* @__PURE__ */ import_react11.default.createElement("option", { key: option.tag, value: option.tag }, option.tag, " (", option.count, ")"))
      ), /* @__PURE__ */ import_react11.default.createElement(
        "select",
        {
          className: "mp-pick-select mp-pick-sort",
          value: sort,
          onChange: (event) => setSort(event.target.value),
          "aria-label": t("pickerSort")
        },
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "newest" }, t("pickerSortNewest")),
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "oldest" }, t("pickerSortOldest")),
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "title" }, t("pickerSortTitle"))
      ), /* @__PURE__ */ import_react11.default.createElement(
        "select",
        {
          className: "mp-pick-select mp-pick-scope",
          value: scope,
          onChange: (event) => setScope(event.target.value),
          "aria-label": t("searchScope"),
          title: t("searchScopeHint")
        },
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "all" }, t("scopeAll")),
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "text" }, t("scopeText")),
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "note" }, t("scopeNote")),
        /* @__PURE__ */ import_react11.default.createElement("option", { value: "tags" }, t("scopeTags"))
      )), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-meta" }, /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerCount").replace("{n}", String(total))), items.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerShown").replace("{shown}", String(items.length)).replace("{total}", String(total))) : null, /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-link-btn mp-pick-refresh", onClick: () => setReloadKey((key) => key + 1), title: t("refresh") }, /* @__PURE__ */ import_react11.default.createElement(RefreshIcon, { size: 14, className: loading ? "mp-spin" : "" }), /* @__PURE__ */ import_react11.default.createElement("span", null, t("refresh")))), error !== "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-error", role: "alert" }, /* @__PURE__ */ import_react11.default.createElement(AlertIcon, { size: 17 }), /* @__PURE__ */ import_react11.default.createElement("span", null, error), /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => setReloadKey((key) => key + 1) }, t("retry"))) : null, loading && items.length === 0 && error === "" ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-state" }, t("loading")) : null, !loading && error === "" && items.length === 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-title" }, t("pickerEmpty")), /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-empty-hint" }, t("pickerEmptyHint"))) : null, items.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-list" }, items.map((item) => /* @__PURE__ */ import_react11.default.createElement("article", { key: item.id, className: "mp-pick-item" }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-head" }, /* @__PURE__ */ import_react11.default.createElement("h3", { className: "mp-pick-item-title" }, item.title || t("pickerUntitled")), item.favorite === true ? /* @__PURE__ */ import_react11.default.createElement(StarIcon, { filled: true, size: 14, className: "mp-pick-star" }) : null), item.sourcePackName ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-source" }, t("packFromBadge"), " · ", item.sourcePackName) : null, /* @__PURE__ */ import_react11.default.createElement("p", { className: "mp-pick-item-excerpt" }, excerpt(item.text)), item.category || Array.isArray(item.tags) && item.tags.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-tags" }, item.category ? /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-tag" }, item.category) : null, Array.isArray(item.tags) ? item.tags.slice(0, 4).map((name) => /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-tag", key: name }, name)) : null) : null, item.note ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-note" }, t("pickerNote"), ": ", excerpt(item.note, 120)) : null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-item-actions" }, /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn mp-btn-primary", onClick: () => insert(item, false) }, t("pickerReplace")), /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => insert(item, true) }, t("pickerAppend")))))) : null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-footer" }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "mp-pick-hint" }, t("pickerFooter")), hasMore ? /* @__PURE__ */ import_react11.default.createElement("button", { type: "button", className: "mp-btn", onClick: () => void loadMoreSaved(), disabled: loadingMore }, loadingMore ? t("loadingMore") : t("loadMore")) : null)) : /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-search" }, /* @__PURE__ */ import_react11.default.createElement(SearchIcon, { size: 17, className: "mp-search-icon" }), /* @__PURE__ */ import_react11.default.createElement(
        "input",
        {
          className: "mp-pick-search-input",
          type: "search",
          value: curatedQueryInput,
          onChange: (event) => setCuratedQueryInput(event.target.value),
          placeholder: t("pickerCuratedSearch"),
          "aria-label": t("pickerCuratedSearch"),
          autoComplete: "off",
          spellCheck: "false"
        }
      ), curatedQueryInput !== "" ? /* @__PURE__ */ import_react11.default.createElement(
        "button",
        {
          type: "button",
          className: "mp-search-clear",
          onClick: () => {
            setCuratedQueryInput("");
            setCuratedQuery("");
          },
          "aria-label": t("clearSearch"),
          title: t("clearSearch")
        },
        /* @__PURE__ */ import_react11.default.createElement(XIcon, { size: 15 })
      ) : null), hostOutdated ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "mp-pick-outdated", role: "alert" }, /* @__PURE__ */ import_react11.default.createElement(AlertIcon, { size: 18 }), /* @__PURE__ */ import_react11.default.createElement("div", null, /* @__PURE__ */ import_react11.default.createElement("strong", null, t("pickerHostOutdatedTitle")), /* @__PURE__ */ import_react11.default.createElement("span", null, t("pickerHostOutdatedHint")))) : null, renderCuratedBranch())
    );
    return DocumentPortal ? import_react11.default.createElement(DocumentPortal, null, popover) : popover;
  })() : null);
}

// src/client/locales.js
var zh = {
  optimizeButton: "优化",
  optimizeRunning: "改写 → 自审中…",
  optimizeTitle: "优化输入框提示词",
  optimizeSubtitle: "把草稿升级成可直接执行的提示词：保留事实，补全目标、步骤、输出与验收。",
  optimizeRounds: "优化轮次",
  optimizeRound: "第 {n} 轮",
  optimizeRunningNext: "正在生成下一轮：改写 → 自审…",
  optimizeDiffAria: "逐轮差异",
  optimizeDiffOriginal: "与原始草稿的差异",
  optimizeDiffPrevious: "与上一轮的差异",
  optimizeNoDiff: "这一轮与上一轮没有文本差异",
  optimizeRewriteChanges: "改写说明",
  optimizeSelfReview: "自审修订",
  optimizeDirections: "选个方向再优化一轮",
  optimizeDirectionTight: "更精简",
  optimizeDirectionConcrete: "更具体",
  optimizeDirectionVerify: "强化验收",
  pickerButton: "提示词",
  pickerButtonTitle: "从我的收藏或精选场景中选一条提示词",
  pickerTitle: "选择提示词",
  pickerSubtitle: "从你收藏的提示词中搜索、筛选并填入输入框。",
  pickerCuratedSubtitle: "按场景找，2–3 次点击就能填入；也可以搜设计、计划、头脑风暴、grill-me 等。",
  pickerBranchAria: "提示词来源",
  pickerBranchCurated: "精选提示词",
  pickerBranchSaved: "我的收藏",
  pickerCuratedSearch: "搜索场景、标题、正文或标签…（如 设计、计划、头脑风暴、grill-me）",
  pickerScenesTitle: "常用场景",
  pickerScenesHint: "先选场景，再选提示词",
  pickerMoreCollections: "更多合集",
  pickerBackScenes: "返回场景",
  pickerSceneCount: "{n} 条",
  pickerCuratedEmpty: "没有匹配的精选提示词",
  pickerCuratedEmptyHint: "换个关键词，或清空搜索后按场景浏览。",
  pickerCuratedError: "加载精选提示词失败",
  pickerHostOutdatedTitle: "需要重启 DSH 才能使用新版搜索",
  pickerHostOutdatedHint: "当前 DSH 仍在运行旧版插件宿主：界面已更新，后台代码尚未重新加载。请完全退出 DSH（包括托盘/后台进程）后重新打开，再点“提示词”搜索。",
  pickerCuratedFooter: "精选提示词随插件内置、只读、离线可用；收藏后可在「我的提示词」里编辑。",
  pickerRelatedScenes: "相关场景",
  pickerSuggestPrefix: "也可以试试：",
  pickerSuggestWrite: "写需求",
  pickerSuggestDesign: "做设计",
  pickerSuggestPlan: "做计划",
  pickerSuggestBrainstorm: "头脑风暴",
  pickerSuggestAnalyze: "分析决策",
  pickerSuggestCode: "代码审查",
  pickerSearch: "搜索标题、正文、备注、标签或分类…（支持 -词、tag:标签）",
  pickerAllCategories: "全部类别",
  pickerAllTags: "全部标签",
  pickerTagFilter: "按标签筛选",
  pickerSort: "排序",
  pickerSortNewest: "最新优先",
  pickerSortOldest: "最早优先",
  pickerSortTitle: "标题排序",
  pickerCount: "共 {n} 条",
  pickerShown: "已显示 {shown} / {total} 条",
  pickerEmpty: "没有匹配的已收藏提示词",
  pickerEmptyHint: "换个关键词，或到「我的提示词」里收藏/新建。",
  pickerReplace: "替换草稿",
  pickerAppend: "追加到草稿",
  pickerNote: "备注",
  pickerFooter: "选择一条提示词，替换或追加到当前输入框。",
  pickerError: "加载我的提示词失败",
  pickerUntitled: "未命名提示词",
  optimizeOriginal: "原始草稿",
  optimizeResult: "优化后的提示词",
  optimizeShowDiff: "查看逐轮差异（+{added} −{removed}）",
  optimizeNotesDetails: "优化说明（{n} 项）",
  optimizeChanges: "改动说明",
  optimizeAcceptance: "验收标准",
  optimizeRetry: "重新优化",
  optimizeCopy: "复制结果",
  optimizeSaveLibrary: "保存到我的提示词",
  optimizeSaved: "已保存",
  optimizeApply: "替换草稿",
  optimizeSavedNotice: "已保存到我的提示词",
  optimizeCopyNotice: "已复制优化结果",
  optimizeEmpty: "请先输入要优化的提示词",
  optimizeErrorTitle: "优化失败",
  optimizeModel: "模型",
  optimizeSaving: "保存中…",
  optimizeSavingFailed: "保存失败",
  optimizeCopyFailed: "复制失败",
  panel: "我的提示词",
  title: "我的提示词",
  archiveKicker: "提示词档案",
  subtitle: "按会话归档你发过的每一条提示词，本地保存，一键复制。",
  workspaceSubtitle: "管理你收藏的提示词，搜索过往对话，或从精选提示词里找灵感。",
  archiveTab: "历史提示词",
  workspaceTabsAria: "我的提示词、历史提示词与精选提示词",
  libraryTabMineHint: "收藏、分类、整理",
  archiveTabHint: "搜索你发过的提示词",
  libraryTabPacksHint: "浏览内置中文模板",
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
  queryHintHistory: '语法：空格 = 同时包含 · "短语" · -词 = 排除 · session:会话 · after:YYYY-MM-DD / before:YYYY-MM-DD',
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
  mergeDuplicates: "合并重复",
  mergeDuplicatesHint: "把规范化正文相同的提示词折叠为一条，保留每一处出现位置；默认关闭",
  promptsCountMerged: "已合并为 {groups} 组 · {n} 条提示词",
  matchedCountMerged: "匹配 {groups} 组 · {n} 条",
  occurrencesBadge: "重复 {n} 处",
  expandOccurrences: "查看全部 {n} 处位置",
  collapseOccurrences: "收起出现位置",
  occurrencesListAria: "相同提示词的出现位置",
  primaryOccurrence: "本卡片",
  copyOccurrenceAria: "复制“{session}”第 {seq} 条原文",
  openOccurrenceAria: "打开“{session}”第 {seq} 条的原会话",
  packShownCount: "已显示 {shown} / {total} 条",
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
  addFavorite: "收藏到我的提示词",
  removeFavorite: "取消收藏",
  star: "星标",
  starred: "已星标",
  addStar: "设为星标",
  removeStar: "取消星标",
  statsStarred: "星标",
  onlyStarred: "只看星标",
  savedToLibraryHint: "已收藏，点击查看我的提示词",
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
  close: "关闭",
  libraryPanel: "我的提示词",
  libraryTitle: "我的提示词",
  librarySubtitle: "收藏和整理值得留下的提示词：新建、编辑、分类、打标签，也可以从历史提示词或精选提示词里收藏。",
  libraryNew: "新建提示词",
  libraryImport: "导入",
  libraryStatsTotal: "已收藏",
  libraryStatsCategories: "分类",
  libraryKicker: "我的收藏",
  libraryAllTitle: "全部提示词",
  libraryFilteredTitle: "筛选结果",
  librarySearchPlaceholder: "搜索标题、正文、备注、标签或分类…",
  searchScope: "搜索范围",
  searchScopeHint: "搜索范围：全部 = 标题、正文、备注、标签、分类；原文 = 仅提示词正文；备注 = 仅备注；标签 = 仅标签。关键词与排除词按范围匹配，tag:、session:、日期等过滤器和下拉筛选始终生效。",
  scopeAll: "全部",
  scopeText: "原文",
  scopeNote: "备注",
  scopeTags: "标签",
  searchScopeTextPlaceholder: "搜索提示词原文…",
  searchScopeNotePlaceholder: "搜索备注…",
  searchScopeTagsPlaceholder: "搜索标签…",
  queryHintLibrary: '语法：空格 = 同时包含 · "短语" · -词 = 排除 · tag:标签 · session:会话 · after:YYYY-MM-DD / before:YYYY-MM-DD',
  librarySearchAria: "搜索我的提示词",
  libraryCategory: "分类",
  libraryAllCategories: "全部分类",
  librarySortTitle: "按标题",
  libraryEmptyTitle: "还没有收藏提示词",
  libraryEmptyBody: "可以从历史提示词里收藏，或浏览精选提示词；也可以自己新建一条。",
  libraryEmptyGoHistory: "去历史提示词收藏",
  libraryEmptyBrowsePacks: "浏览精选提示词",
  libraryEmptyFilteredTitle: "没有符合条件的收藏提示词",
  libraryEmptyFilteredBody: "换个关键词，或清空筛选再看看。",
  libraryErrorTitle: "加载我的提示词失败",
  libraryErrorBody: "请检查本地服务是否正常，然后重试。",
  libraryStorageUnavailableBody: "本地存储不可用，我的提示词暂时无法读取或保存。{detail}",
  libraryFooter: "你收藏和整理的提示词保存在本机，独立于会话历史；编辑不会影响历史原文。",
  libraryCreatedToast: "已保存到我的提示词",
  libraryUpdatedToast: "已更新我的提示词",
  libraryDeletedToast: "已从我的提示词删除",
  libraryDeleteFailed: "删除失败，请稍后重试。",
  libraryImportDone: "导入完成：新增 {imported} 条，跳过 {skipped} 条",
  libraryImportInvalid: "这个文件不是有效的提示词备份 JSON。",
  libraryImportFailed: "导入失败，请检查文件后重试。",
  libraryImportConflictTitle: "已有相同条目",
  libraryImportConflictHint: "同一条目 ID 已在我的提示词中。",
  libraryImportConflictBody: "有 {n} 条与已有条目 ID 相同。要跳过它们，还是用文件里的内容覆盖？",
  libraryImportSkip: "跳过已有条目",
  libraryImportOverwrite: "覆盖已有条目",
  libraryFromSession: "来自会话",
  libraryCreateTitle: "新建提示词",
  libraryCreateSubtitle: "保存到本机我的提示词，独立于会话历史。",
  libraryEditTitle: "编辑提示词",
  libraryEditSubtitle: "修改只影响我的提示词里的这一条，不会改动历史原文。",
  libraryTitleLabel: "标题",
  libraryTitlePlaceholder: "给这条提示词起个名字",
  libraryTextLabel: "正文",
  libraryTextPlaceholder: "写下要保存的提示词…",
  libraryCategoryLabel: "分类",
  libraryCategoryPlaceholder: "例如：写作、周报（可留空）",
  libraryFavoriteLabel: "星标",
  libraryTagsLabel: "标签",
  libraryTagInputPlaceholder: "输入标签后回车，或点下方已有标签",
  libraryTagEditorHint: "回车或点“添加”；点 × 移除；保存后生效。",
  libraryTagSuggestions: "已有标签",
  libraryNoteLabel: "备注",
  libraryNotePlaceholder: "什么时候用、怎么改…（可留空）",
  libraryTitleRequired: "请填写标题。",
  libraryTextRequired: "请填写正文。",
  libraryEdit: "编辑",
  libraryDelete: "删除",
  libraryDeleteConfirm: "确定删除这条收藏提示词吗？",
  libraryFilterCategory: "筛选分类“{category}”",
  saveToLibrary: "收藏到我的提示词",
  savedToLibrary: "已收藏到我的提示词",
  alreadyInLibrary: "这条已经收藏过了",
  saveToLibraryFailed: "收藏失败，请重试。",
  openSourceSession: "来源会话",
  libraryTabsAria: "我的词库与精选提示词包",
  backToArchive: "返回历史档案",
  libraryTabMine: "我的提示词",
  libraryTabPacks: "精选提示词",
  packsTitle: "精选提示词",
  packsSubtitle: "随插件内置的中文精选提示词：只读、离线可用。可以浏览、复制，或收藏到“我的提示词”成为可编辑副本。",
  packsFooter: "精选提示词随插件发布，不联网；收藏后可在“我的提示词”里自由编辑。",
  packsListTitle: "全部精选提示词",
  packCount: "{n} 个提示词包",
  packItemCount: "{n} 条提示词",
  packVersion: "版本 {version}",
  packOpen: "查看",
  packBack: "返回全部精选提示词",
  packImportAll: "全部收藏",
  packImportFiltered: "收藏当前结果",
  packImportOne: "收藏",
  packImporting: "收藏中…",
  packSearchPlaceholder: "搜索包内标题、正文、备注、标签或分类…",
  packSearchAria: "搜索精选提示词",
  packAllCategories: "全部分类",
  packEmptyTitle: "还没有精选提示词",
  packEmptyBody: "随插件发布的中文精选提示词会出现在这里。",
  packErrorTitle: "加载精选提示词失败",
  packNoMatchesTitle: "这个包里没有符合条件的提示词",
  packNoMatchesBody: "换个关键词，或清空分类筛选。",
  packImportedCreated: "已收藏 {n} 条到我的提示词",
  packImportedUpdated: "已更新 {n} 条",
  packImportedEdited: "有 {n} 条已修改，未覆盖",
  packImportedSkipped: "已收藏过，跳过 {n} 条",
  packImportedNothing: "没有新增收藏",
  packImportFailed: "收藏精选提示词失败，请稍后重试。",
  packFromBadge: "精选提示词",
  packSourceLabel: "来源",
  packSourceUpstream: "上游",
  packUpdateAvailable: "精选提示词有更新，可更新这一条",
  packUpdateAction: "更新到新版",
  packUpdateDone: "已更新这条我的提示词",
  packUpdateEdited: "这条已被你修改，保留当前内容，不覆盖",
  packAlreadyCurrent: "这条已经是最新版",
  packUpdateFailed: "更新失败，请稍后重试。",
  packEditedNotice: "精选提示词已更新；你改过这条，当前内容不会被覆盖"
};
var en = {
  optimizeButton: "Optimize",
  optimizeRunning: "Rewrite → self-review…",
  optimizeTitle: "Optimize input prompt",
  optimizeSubtitle: "Upgrade the draft into an executable prompt: keep the facts, make the goal, steps, output and checks explicit.",
  optimizeRounds: "Rounds",
  optimizeRound: "Round {n}",
  optimizeRunningNext: "Next round: rewrite → self-review…",
  optimizeDiffAria: "Per-round diff",
  optimizeDiffOriginal: "Diff vs original draft",
  optimizeDiffPrevious: "Diff vs previous round",
  optimizeNoDiff: "No text changes from the previous round",
  optimizeRewriteChanges: "Rewrite changes",
  optimizeSelfReview: "Self-review edits",
  optimizeDirections: "Pick a direction for the next round",
  optimizeDirectionTight: "Tighten",
  optimizeDirectionConcrete: "Make concrete",
  optimizeDirectionVerify: "Verify",
  pickerButton: "Prompts",
  pickerButtonTitle: "Pick a saved prompt or a curated scenario prompt",
  pickerTitle: "Choose a prompt",
  pickerSubtitle: "Search and filter your saved prompts, then put one into the composer.",
  pickerCuratedSubtitle: "Find by scenario in 2–3 clicks, or search by task such as design, planning, brainstorming or grill-me.",
  pickerBranchAria: "Prompt source",
  pickerBranchCurated: "Curated",
  pickerBranchSaved: "My prompts",
  pickerCuratedSearch: "Search scenarios, titles, text or tags… (e.g. design, planning, brainstorm, grill-me)",
  pickerScenesTitle: "Scenarios",
  pickerScenesHint: "Pick a scenario, then a prompt",
  pickerMoreCollections: "More collections",
  pickerBackScenes: "Back to scenarios",
  pickerSceneCount: "{n} prompts",
  pickerCuratedEmpty: "No curated prompts match",
  pickerCuratedEmptyHint: "Try another keyword, or clear the search to browse by scenario.",
  pickerCuratedError: "Could not load curated prompts",
  pickerHostOutdatedTitle: "Restart DSH to use the updated search",
  pickerHostOutdatedHint: "DSH is still running the previous plugin host: the interface updated, but the backend did not reload. Fully quit DSH (including tray/background processes), reopen it, then open Prompts and search again.",
  pickerCuratedFooter: "Curated prompts are bundled, read-only and offline; save a copy to edit it in My prompts.",
  pickerRelatedScenes: "Related scenarios",
  pickerSuggestPrefix: "Try:",
  pickerSuggestWrite: "Write requirements",
  pickerSuggestDesign: "Design",
  pickerSuggestPlan: "Plan",
  pickerSuggestBrainstorm: "Brainstorm",
  pickerSuggestAnalyze: "Analysis",
  pickerSuggestCode: "Code review",
  pickerSearch: "Search title, text, notes, tags or category… (supports -word, tag:name)",
  pickerAllCategories: "All categories",
  pickerAllTags: "All tags",
  pickerTagFilter: "Filter by tag",
  pickerSort: "Sort",
  pickerSortNewest: "Newest first",
  pickerSortOldest: "Oldest first",
  pickerSortTitle: "Title",
  pickerCount: "{n} prompts",
  pickerShown: "Showing {shown} of {total}",
  pickerEmpty: "No saved prompts match",
  pickerEmptyHint: "Try another keyword, or save/create prompts in My prompts.",
  pickerReplace: "Replace draft",
  pickerAppend: "Append",
  pickerNote: "Note",
  pickerFooter: "Pick a prompt to replace or append to the current draft.",
  pickerError: "Could not load saved prompts",
  pickerUntitled: "Untitled prompt",
  optimizeOriginal: "Original draft",
  optimizeResult: "Optimized prompt",
  optimizeShowDiff: "View line diff (+{added} −{removed})",
  optimizeNotesDetails: "Optimization notes ({n})",
  optimizeChanges: "What changed",
  optimizeAcceptance: "Acceptance criteria",
  optimizeRetry: "Retry",
  optimizeCopy: "Copy result",
  optimizeSaveLibrary: "Save to My prompts",
  optimizeSaved: "Saved",
  optimizeApply: "Replace draft",
  optimizeSavedNotice: "Saved to My prompts",
  optimizeCopyNotice: "Optimized prompt copied",
  optimizeEmpty: "Type a prompt to optimize first",
  optimizeErrorTitle: "Optimization failed",
  optimizeModel: "Model",
  optimizeSaving: "Saving…",
  optimizeSavingFailed: "Save failed",
  optimizeCopyFailed: "Copy failed",
  panel: "My prompts",
  title: "My prompts",
  archiveKicker: "Prompt archive",
  subtitle: "Every prompt you have sent, grouped by session and kept on this machine. Copy any prompt in one click.",
  workspaceSubtitle: "Manage saved prompts, search past conversations, or find inspiration in curated prompts.",
  archiveTab: "Prompt history",
  workspaceTabsAria: "My prompts, prompt history and curated prompts",
  libraryTabMineHint: "Save, tag, organize",
  archiveTabHint: "Search what you sent",
  libraryTabPacksHint: "Browse built-in Chinese prompts",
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
  queryHintHistory: 'Syntax: space = AND · "phrase" · -word excludes · session:name · after:YYYY-MM-DD / before:YYYY-MM-DD',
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
  mergeDuplicates: "Merge duplicates",
  mergeDuplicatesHint: "Fold prompts with the same normalized text into one entry and keep every occurrence; off by default",
  promptsCountMerged: "{groups} groups · {n} prompts",
  matchedCountMerged: "{groups} matches · {n} prompts",
  occurrencesBadge: "{n} occurrences",
  expandOccurrences: "View all {n} occurrences",
  collapseOccurrences: "Hide occurrences",
  occurrencesListAria: "Occurrences of the same prompt",
  primaryOccurrence: "On this card",
  copyOccurrenceAria: "Copy occurrence {seq} from {session}",
  openOccurrenceAria: "Open source session {session} for occurrence {seq}",
  packShownCount: "Showing {shown} of {total}",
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
  favorited: "Saved",
  addFavorite: "Save to My prompts",
  removeFavorite: "Remove from favorites",
  star: "Star",
  starred: "Starred",
  addStar: "Star this prompt",
  removeStar: "Remove star",
  statsStarred: "Starred",
  onlyStarred: "Starred only",
  savedToLibraryHint: "Saved — open My prompts",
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
  close: "Close",
  libraryPanel: "My prompts",
  libraryTitle: "My prompts",
  librarySubtitle: "Keep and organize prompts worth reusing: create, edit, categorize and tag them, or save them from History or curated prompts.",
  libraryNew: "New prompt",
  libraryImport: "Import",
  libraryStatsTotal: "Saved",
  libraryStatsCategories: "Categories",
  libraryKicker: "Saved prompts",
  libraryAllTitle: "All saved prompts",
  libraryFilteredTitle: "Filtered prompts",
  librarySearchPlaceholder: "Search title, text, notes, tags or category…",
  searchScope: "Search scope",
  searchScopeHint: "Search scope: All fields = title, text, notes, tags and category; Original text = prompt text only; Notes = notes only; Tags = tags only. Terms and exclusions use this scope; tag:, session:, date filters and dropdown filters still apply.",
  scopeAll: "All fields",
  scopeText: "Original text",
  scopeNote: "Notes",
  scopeTags: "Tags",
  searchScopeTextPlaceholder: "Search prompt text…",
  searchScopeNotePlaceholder: "Search notes…",
  searchScopeTagsPlaceholder: "Search tags…",
  queryHintLibrary: 'Syntax: space = AND · "phrase" · -word excludes · tag:name · session:name · after:YYYY-MM-DD / before:YYYY-MM-DD',
  librarySearchAria: "Search my prompts",
  libraryCategory: "Category",
  libraryAllCategories: "All categories",
  librarySortTitle: "Title A–Z",
  libraryEmptyTitle: "No saved prompts yet",
  libraryEmptyBody: "Save one from History, browse curated prompts, or create your own.",
  libraryEmptyGoHistory: "Go to History",
  libraryEmptyBrowsePacks: "Browse curated prompts",
  libraryEmptyFilteredTitle: "No saved prompts match",
  libraryEmptyFilteredBody: "Try another keyword or clear the filters.",
  libraryErrorTitle: "Could not load your saved prompts",
  libraryErrorBody: "Check that the local service is available, then retry.",
  libraryStorageUnavailableBody: "Local storage is unavailable, so your saved prompts cannot be read or saved right now. {detail}",
  libraryFooter: "Your saved prompts live on this machine, separate from session history; editing them never changes the original archive.",
  libraryCreatedToast: "Saved to My prompts",
  libraryUpdatedToast: "Saved prompt updated",
  libraryDeletedToast: "Removed from My prompts",
  libraryDeleteFailed: "Could not delete. Please try again.",
  libraryImportDone: "Import finished: {imported} added, {skipped} skipped",
  libraryImportInvalid: "This file is not a valid prompt backup JSON.",
  libraryImportFailed: "Import failed. Check the file and try again.",
  libraryImportConflictTitle: "Some items already exist",
  libraryImportConflictHint: "The same item IDs are already in My prompts.",
  libraryImportConflictBody: "{n} items have the same ID as existing saved prompts. Skip them, or overwrite with the file’s content?",
  libraryImportSkip: "Skip existing",
  libraryImportOverwrite: "Overwrite existing",
  libraryFromSession: "From session",
  libraryCreateTitle: "New prompt",
  libraryCreateSubtitle: "Saved on this machine, separate from session history.",
  libraryEditTitle: "Edit prompt",
  libraryEditSubtitle: "Changes affect only this saved copy; the original archive stays untouched.",
  libraryTitleLabel: "Title",
  libraryTitlePlaceholder: "Give this prompt a title",
  libraryTextLabel: "Prompt text",
  libraryTextPlaceholder: "Write the prompt you want to keep…",
  libraryCategoryLabel: "Category",
  libraryCategoryPlaceholder: "e.g. Writing, Weekly report (optional)",
  libraryFavoriteLabel: "Star",
  libraryTagsLabel: "Tags",
  libraryTagInputPlaceholder: "Type a tag and press Enter, or pick an existing tag below",
  libraryTagEditorHint: "Press Enter or Add; click × to remove; saved with the prompt.",
  libraryTagSuggestions: "Existing tags",
  libraryNoteLabel: "Note",
  libraryNotePlaceholder: "When to use it, how to adapt it… (optional)",
  libraryTitleRequired: "Title is required.",
  libraryTextRequired: "Prompt text is required.",
  libraryEdit: "Edit",
  libraryDelete: "Delete",
  libraryDeleteConfirm: "Delete this saved prompt?",
  libraryFilterCategory: "Filter by category “{category}”",
  saveToLibrary: "Save to My prompts",
  savedToLibrary: "Saved to My prompts",
  alreadyInLibrary: "This prompt is already saved",
  saveToLibraryFailed: "Could not save. Please try again.",
  openSourceSession: "Source chat",
  libraryTabsAria: "Library and curated prompts",
  backToArchive: "Back to archive",
  libraryTabMine: "My prompts",
  libraryTabPacks: "Curated",
  packsTitle: "Curated prompts",
  packsSubtitle: "Chinese curated prompts bundled with the plugin: read-only and offline. Browse, copy, or save them to My prompts as editable copies.",
  packsFooter: "Curated prompts ship with the plugin and need no network. Saved copies can be edited freely in My prompts.",
  packsListTitle: "All curated prompts",
  packCount: "{n} packs",
  packItemCount: "{n} prompts",
  packVersion: "Version {version}",
  packOpen: "Open",
  packBack: "Back to all curated prompts",
  packImportAll: "Save all",
  packImportFiltered: "Save current results",
  packImportOne: "Save",
  packImporting: "Saving…",
  packSearchPlaceholder: "Search title, text, notes, tags or category in this pack…",
  packSearchAria: "Search curated prompts",
  packAllCategories: "All categories",
  packEmptyTitle: "No curated prompts yet",
  packEmptyBody: "Chinese curated prompts shipped with the plugin will appear here.",
  packErrorTitle: "Could not load curated prompts",
  packNoMatchesTitle: "No prompts in this pack match",
  packNoMatchesBody: "Try another keyword or clear the category filter.",
  packImportedCreated: "{n} saved to My prompts",
  packImportedUpdated: "{n} updated",
  packImportedEdited: "{n} edited copies were not overwritten",
  packImportedSkipped: "{n} already saved, skipped",
  packImportedNothing: "Nothing new was saved",
  packImportFailed: "Could not save the curated prompts. Please try again.",
  packFromBadge: "Curated",
  packSourceLabel: "Source",
  packSourceUpstream: "Upstream",
  packUpdateAvailable: "This curated prompt has an update",
  packUpdateAction: "Update to latest",
  packUpdateDone: "Prompt updated from the curated pack",
  packUpdateEdited: "You edited this copy; current content was kept",
  packAlreadyCurrent: "This copy is already up to date",
  packUpdateFailed: "Update failed. Please try again.",
  packEditedNotice: "The curated prompt was updated; your edited copy was not overwritten"
};

// src/client/index.jsx
var NS = "myPrompt";
var PANEL_ID = "my-prompt";
var plugin = {
  inject: ["slots", "locale", "uiSession"],
  apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-my-prompt: locale");
    const translate = ctx.locale.bind(NS);
    const optimizePreviews = /* @__PURE__ */ new Map();
    const registerOptimizeInteraction = ctx.uiSession.registerPendingInteraction(() => 0);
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
    function closeOptimizePanel(sessionId) {
      optimizePreviews.get(sessionId)?.();
      optimizePreviews.delete(sessionId);
      resetOptimize(sessionId);
    }
    function openOptimizePanel(sessionId) {
      if (typeof sessionId !== "string" || sessionId === "") return;
      optimizePreviews.get(sessionId)?.();
      const preview = new PromptOptimizeInteraction(sessionId);
      optimizePreviews.set(sessionId, registerOptimizeInteraction(preview, () => {
        optimizePreviews.delete(sessionId);
        resetOptimize(sessionId);
        return Promise.resolve();
      }));
    }
    ctx.effect(() => () => {
      for (const unpublish of optimizePreviews.values()) unpublish();
      optimizePreviews.clear();
      resetAllOptimizeStates();
    }, "dsh-my-prompt: optimizer cleanup");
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
    ctx.slots.inject("conversation.input.right", () => ctx.slots.register({
      name: "conversation.input.right",
      id: "my-prompt-optimize",
      locale: NS,
      inject: () => ({ t, openPanel: openOptimizePanel })
    }, OptimizeInput));
    ctx.slots.inject("conversation.input.right", () => ctx.slots.register({
      name: "conversation.input.right",
      id: "my-prompt-picker",
      order: -5,
      locale: NS,
      inject: () => ({ t })
    }, PromptPicker));
    ctx.slots.inject("conversation.composer", () => ctx.slots.register({
      name: "conversation.composer",
      select: ({ pendingInteraction }) => pendingInteraction instanceof PromptOptimizeInteraction ? pendingInteraction : null,
      locale: NS,
      inject: () => ({ t, closePanel: closeOptimizePanel })
    }, OptimizeComposerPanel));
  }
};
var index_default = plugin;
    return module.exports.default ?? module.exports;
  },
});
