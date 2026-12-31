export const CSS = `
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

/* ======================================================================
   V2 visual system — rail navigation, clearer hierarchy, theme-aware
   surfaces. Every color derives from DSH surface/text/brand/state tokens
   so light and dark themes stay legible without separate overrides.
   ====================================================================== */
.mp-page {
  background:
    radial-gradient(1100px 480px at 88% -12%, color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent), transparent 62%),
    var(--dsw-alias-bg-base);
}
.mp-shell {
  max-width: 1480px;
  padding: 18px 22px 34px;
  gap: 0;
}
.mp-app {
  display: grid;
  grid-template-columns: 252px minmax(0, 1fr);
  gap: 22px;
  align-items: start;
}
.mp-rail {
  position: sticky;
  top: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: min(740px, calc(100vh - 52px));
  max-height: calc(100vh - 36px);
  overflow-y: auto;
  padding: 16px 13px 13px;
  border-radius: 24px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, var(--dsw-alias-brand-primary) 6%) 0%,
    var(--dsw-alias-bg-layer-1) 32%,
    var(--dsw-alias-bg-layer-1) 100%);
  box-shadow: 0 22px 50px -34px rgba(0, 0, 0, .42);
}
.mp-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 4px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.mp-brand-mark {
  flex: none;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: #fff;
  background: linear-gradient(145deg,
    var(--dsw-alias-brand-primary),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, #22d3ee 28%));
  box-shadow: 0 10px 20px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 75%, transparent);
}
.mp-brand-copy { min-width: 0; flex: 1; }
.mp-brand-name {
  font-size: 15px;
  line-height: 1.3;
  font-weight: 760;
  letter-spacing: -0.015em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-brand-tag {
  margin-top: 2px;
  font-size: 10px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-rail .mp-tabs {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  overflow: visible;
}
.mp-rail .mp-tab {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 52px;
  padding: 8px 10px;
  border: 1px solid transparent;
  border-radius: 14px;
  background: transparent;
  text-align: left;
}
.mp-rail .mp-tab:hover {
  border-color: transparent;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, transparent);
  transform: none;
}
.mp-rail .mp-tab.is-active {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 34%, transparent);
  background: linear-gradient(135deg,
    color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-layer-1)),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-1)));
  box-shadow: 0 10px 22px -16px color-mix(in srgb, var(--dsw-alias-brand-primary) 65%, transparent);
}
.mp-rail .mp-tab.is-active::before {
  content: '';
  position: absolute;
  left: -1px;
  top: 13px;
  bottom: 13px;
  width: 3px;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary);
}
.mp-rail .mp-tab-icon {
  flex: none;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  border: 1px solid transparent;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, transparent);
  color: var(--dsw-alias-label-secondary);
}
.mp-rail .mp-tab:hover .mp-tab-icon {
  color: var(--dsw-alias-brand-primary);
  border-color: transparent;
}
.mp-rail .mp-tab.is-active .mp-tab-icon {
  border-color: transparent;
  color: #fff;
  background: linear-gradient(145deg,
    var(--dsw-alias-brand-primary),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 74%, #22d3ee 26%));
  box-shadow: 0 6px 14px -7px color-mix(in srgb, var(--dsw-alias-brand-primary) 75%, transparent);
}
.mp-rail .mp-tab-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.mp-rail .mp-tab-label {
  font-size: 13px;
  line-height: 1.35;
  font-weight: 680;
  color: var(--dsw-alias-label-primary);
}
.mp-rail .mp-tab.is-active .mp-tab-label { color: var(--dsw-alias-brand-primary); }
.mp-rail .mp-tab-desc {
  font-size: 10px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-rail .mp-tab-count {
  flex: none;
  min-width: 24px;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 10.5px;
  line-height: 1.4;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.mp-rail .mp-tab.is-active .mp-tab-count {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-brand-primary);
  color: #fff;
}
.mp-rail .mp-tab-system {
  margin-top: 6px;
}
.mp-rail .mp-tab-system::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  top: -4px;
  height: 1px;
  background: var(--dsw-alias-border-l1);
  pointer-events: none;
}
.mp-rail-foot {
  margin-top: auto;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px;
  border-radius: 14px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary) 22%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 6%, var(--dsw-alias-bg-layer-1));
}
.mp-rail-foot-icon {
  flex: none;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  color: var(--dsw-alias-state-success-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
}
.mp-rail-foot strong {
  display: block;
  font-size: 11px;
  line-height: 1.4;
  font-weight: 680;
}
.mp-rail-foot span {
  display: block;
  margin-top: 2px;
  font-size: 9.5px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary);
}
.mp-stage {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.mp-view-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 6px 2px 2px;
}
.mp-view-title { min-width: 0; max-width: 780px; }
.mp-view-title-main {
  margin: 0;
  font-size: clamp(24px, 2.35vw, 30px);
  line-height: 1.2;
  font-weight: 760;
  letter-spacing: -0.025em;
  overflow-wrap: anywhere;
}
.mp-view-sub {
  margin: 7px 0 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
}
.mp-page .mp-kicker {
  margin-bottom: 6px;
  font-size: 10.5px;
  font-weight: 720;
  letter-spacing: 0.12em;
  color: var(--dsw-alias-brand-primary);
}
.mp-hero-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

/* buttons */
.mp-page .mp-btn {
  min-height: 36px;
  padding: 7px 13px;
  gap: 6px;
  border-radius: 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  line-height: 1.3;
  font-weight: 560;
  transition: background-color .16s ease, border-color .16s ease, color .16s ease, box-shadow .16s ease, transform .16s ease;
}
.mp-page .mp-btn:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, var(--dsw-alias-bg-layer-1));
  transform: translateY(-1px);
}
.mp-page .mp-btn-ghost {
  background: transparent;
  border-color: color-mix(in srgb, var(--dsw-alias-border-l1) 82%, transparent);
}
.mp-page .mp-btn-ghost:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, transparent);
  border-color: var(--dsw-alias-border-l2);
}
.mp-page .mp-btn-primary {
  border-color: transparent;
  color: #fff;
  font-weight: 660;
  background: linear-gradient(135deg,
    var(--dsw-alias-brand-primary),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 82%, var(--dsw-alias-label-primary)));
  box-shadow: 0 9px 20px -11px color-mix(in srgb, var(--dsw-alias-brand-primary) 80%, transparent);
}
.mp-page .mp-btn-primary:hover:not(:disabled) {
  border-color: transparent;
  color: #fff;
  filter: brightness(1.06);
  background: linear-gradient(135deg,
    var(--dsw-alias-brand-primary),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 82%, var(--dsw-alias-label-primary)));
  box-shadow: 0 12px 24px -11px color-mix(in srgb, var(--dsw-alias-brand-primary) 85%, transparent);
}
.mp-page .mp-btn-primary.is-copied {
  color: #fff;
  border-color: transparent;
  background: var(--dsw-alias-state-success-primary);
}
.mp-page .mp-btn-danger,
.mp-page .mp-sys-delete-btn {
  color: var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 32%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
}
.mp-page .mp-btn-danger:hover:not(:disabled),
.mp-page .mp-sys-delete-btn:hover:not(:disabled) {
  color: var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent);
}
.mp-page .mp-btn-danger-solid {
  color: #fff;
  border-color: transparent;
  background: linear-gradient(135deg,
    var(--dsw-alias-state-error-primary),
    color-mix(in srgb, var(--dsw-alias-state-error-primary) 78%, #000));
  box-shadow: 0 9px 20px -11px color-mix(in srgb, var(--dsw-alias-state-error-primary) 75%, transparent);
}
.mp-page .mp-btn-danger-solid:hover:not(:disabled) {
  color: #fff;
  border-color: transparent;
  background: linear-gradient(135deg,
    var(--dsw-alias-state-error-primary),
    color-mix(in srgb, var(--dsw-alias-state-error-primary) 78%, #000));
  filter: brightness(1.06);
}
.mp-sys-delete-btn { min-height: 30px !important; padding: 4px 9px !important; font-size: 11px !important; }
.mp-page .mp-link-btn { font-weight: 560; border-radius: 8px; padding: 4px 7px; }
.mp-page .mp-link-btn:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); }

/* KPI cards */
.mp-stats { gap: 12px; }
.mp-stat {
  flex-direction: column-reverse;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 5px;
  padding: 14px 16px;
  border-radius: 16px;
  border-color: var(--dsw-alias-border-l1);
  background: linear-gradient(160deg,
    var(--dsw-alias-bg-layer-1),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 92%, var(--dsw-alias-brand-primary) 8%));
  box-shadow: 0 12px 26px -24px rgba(0, 0, 0, .45);
  transition: border-color .16s ease, transform .16s ease, box-shadow .16s ease;
}
.mp-stat-button:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, var(--dsw-alias-border-l1));
  background: linear-gradient(160deg,
    var(--dsw-alias-bg-layer-1),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 88%, var(--dsw-alias-brand-primary) 12%));
  transform: translateY(-1px);
}
.mp-stat-label {
  font-size: 10.5px;
  font-weight: 660;
  letter-spacing: .05em;
  color: var(--dsw-alias-label-secondary);
}
.mp-stat-value {
  font-size: 27px;
  line-height: 1.05;
  font-weight: 770;
  letter-spacing: -.03em;
  font-variant-numeric: tabular-nums;
}

/* toolbar / controls */
.mp-toolbar {
  top: 8px;
  gap: 10px;
  margin: 0;
  padding: 12px 13px;
  border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, transparent);
  backdrop-filter: blur(14px);
  box-shadow: 0 16px 34px -28px rgba(0, 0, 0, .5);
}
.mp-search-wrap {
  height: 42px;
  padding: 0 12px;
  border-radius: 12px;
  border-color: var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 62%, var(--dsw-alias-bg-layer-1));
  transition: border-color .16s ease, box-shadow .16s ease;
}
.mp-search-wrap:focus-within {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
}
.mp-search-input { font-size: 13.5px; }
.mp-search-input::placeholder { opacity: .78; }
.mp-page .mp-select {
  min-height: 36px;
  border-radius: 10px;
  border-color: var(--dsw-alias-border-l1);
  background-color: color-mix(in srgb, var(--dsw-alias-bg-base) 45%, var(--dsw-alias-bg-layer-1));
  font-size: 12px;
  font-weight: 520;
}
.mp-page .mp-select:hover { border-color: var(--dsw-alias-border-l2); }
.mp-query-help { font-size: 11px; line-height: 1.55; opacity: .9; }
.mp-chip {
  min-height: 34px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 540;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 40%, var(--dsw-alias-bg-layer-1));
}
.mp-chip.is-active {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-layer-1));
}
.mp-page .mp-input,
.mp-page .mp-textarea {
  border-radius: 10px;
  border-color: var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, var(--dsw-alias-bg-layer-1));
  font-size: 12.5px;
}
.mp-page .mp-input:focus,
.mp-page .mp-textarea:focus {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
}
.mp-page .mp-input:focus-visible,
.mp-page .mp-textarea:focus-visible { outline: none; }
.mp-export-menu {
  padding: 6px;
  border-radius: 12px;
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 18px 40px -18px rgba(0, 0, 0, .45);
}
.mp-export-item { padding: 8px 10px; border-radius: 8px; font-size: 12px; }

/* section heads */
.mp-main-head { align-items: center; padding: 2px 2px; }
.mp-main-title { font-size: 18px; font-weight: 720; letter-spacing: -.01em; }
.mp-main-heading .mp-kicker { margin-bottom: 3px; }
.mp-result-meta {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
  color: var(--dsw-alias-brand-primary);
  font-size: 11px;
  font-weight: 600;
}

/* cards / packs / saved items */
.mp-card-list { column-gap: 16px; }
.mp-card-list .mp-card { margin-bottom: 16px; }
.mp-card {
  gap: 10px;
  padding: 15px 16px 14px;
  border-radius: 18px;
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 16px 34px -32px rgba(0, 0, 0, .5);
  transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
}
.mp-card:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l1));
  transform: translateY(-2px);
  box-shadow: 0 22px 42px -30px rgba(0, 0, 0, .42);
}
.mp-prompt-text { font-size: 14px; line-height: 1.72; }
.mp-library-title { font-size: 16px; line-height: 1.5; font-weight: 680; }
.mp-library-badge,
.mp-tag,
.mp-attach {
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 64%, transparent);
  border-color: var(--dsw-alias-border-l1);
  font-size: 10.5px;
}
.mp-library-badge { padding: 3px 9px; }
.mp-library-category {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
}
.mp-library-favorite { color: var(--dsw-alias-state-warn-primary); }
.mp-seq {
  border-radius: 7px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
  color: var(--dsw-alias-brand-primary);
  font-weight: 650;
}
.mp-card-actions { gap: 7px; padding-top: 2px; }
.mp-card-actions .mp-btn { min-height: 33px; padding-left: 10px; padding-right: 10px; font-size: 12px; }
.mp-editor { border-radius: 14px; background: color-mix(in srgb, var(--dsw-alias-bg-base) 58%, var(--dsw-alias-bg-layer-1)); }
.mp-pack-browser { gap: 16px; }
.mp-pack-grid { gap: 16px; }
.mp-pack-card {
  gap: 11px;
  padding: 17px;
  border-radius: 19px;
  border-color: var(--dsw-alias-border-l1);
  background: linear-gradient(165deg,
    var(--dsw-alias-bg-layer-1),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, var(--dsw-alias-brand-primary) 6%));
  box-shadow: 0 16px 34px -32px rgba(0, 0, 0, .45);
  transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
}
.mp-pack-card:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l1));
  transform: translateY(-2px);
  box-shadow: 0 22px 42px -30px rgba(0, 0, 0, .42);
}
.mp-pack-card-head { gap: 13px; }
.mp-pack-icon {
  width: 45px;
  height: 45px;
  border-radius: 14px;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.mp-pack-title { font-size: 17px; font-weight: 700; letter-spacing: -.01em; }
.mp-pack-desc { font-size: 12.5px; line-height: 1.65; }
.mp-pack-count { padding: 3px 8px; border-radius: 999px; background: var(--dsw-alias-bg-base); font-size: 10.5px; }
.mp-pack-browser .mp-toolbar .mp-search-row { margin-bottom: 0; }
.mp-pack-card .mp-card-actions { margin-top: auto; padding-top: 6px; }

/* banners / empty / footer / toast */
.mp-banner {
  padding: 12px 14px;
  border-radius: 14px;
  font-size: 12px;
  line-height: 1.6;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 92%, transparent);
}
.mp-banner strong { font-size: 12.5px; }
.mp-banner-warn {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, var(--dsw-alias-bg-layer-1));
}
.mp-banner-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-layer-1));
}
.mp-empty {
  gap: 10px;
  padding: 48px 24px;
  border-radius: 22px;
  border: 1px dashed color-mix(in srgb, var(--dsw-alias-border-l2) 72%, transparent);
  background: linear-gradient(160deg,
    var(--dsw-alias-bg-layer-1),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, var(--dsw-alias-brand-primary) 6%));
}
.mp-empty-icon {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.mp-empty-title { font-size: 18px; font-weight: 720; }
.mp-empty-body { font-size: 13px; line-height: 1.65; }
.mp-footer {
  padding: 4px 10px 2px;
  font-size: 10.5px;
  line-height: 1.6;
  opacity: .88;
}
.mp-toast {
  padding: 11px 15px;
  border-radius: 14px;
  border-color: var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, transparent);
  backdrop-filter: blur(12px);
  box-shadow: 0 20px 50px -18px rgba(0, 0, 0, .5);
  font-weight: 540;
}

/* archive session rail + layout */
.mp-layout { grid-template-columns: 240px minmax(0, 1fr); gap: 18px; }
.mp-sessions {
  position: sticky;
  top: 12px;
  max-height: calc(100vh - 34px);
  padding: 10px;
  border-radius: 18px;
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 16px 34px -34px rgba(0, 0, 0, .45);
}
.mp-panel-head { padding: 4px 7px 9px; font-size: 10px; letter-spacing: .08em; }
.mp-session-item { padding: 9px 9px; border-radius: 11px; }
.mp-session-item.is-active {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 34%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-1));
}
.mp-session-title { font-size: 12.5px; }
.mp-count-badge {
  border-color: var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent);
  font-size: 10.5px;
}
.mp-main { gap: 13px; }

/* modals */
.mp-modal-backdrop {
  background: color-mix(in srgb, #0b1220 56%, transparent);
  backdrop-filter: blur(6px);
  z-index: 200;
}
.mp-modal {
  border-radius: 24px;
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 34px 90px -24px rgba(0, 0, 0, .6);
}
.mp-modal-head {
  padding: 20px 22px 14px;
  border-bottom-color: var(--dsw-alias-border-l1);
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, var(--dsw-alias-bg-layer-1)),
    var(--dsw-alias-bg-layer-1));
}
.mp-modal-icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.mp-modal-title { font-size: 19px; font-weight: 730; letter-spacing: -.01em; }
.mp-modal-subtitle { margin-top: 5px; font-size: 12px; line-height: 1.55; }
.mp-modal-body { gap: 14px; padding: 18px 22px 22px; }
.mp-modal-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
.mp-hidden-row { border-radius: 14px; background: color-mix(in srgb, var(--dsw-alias-bg-base) 55%, var(--dsw-alias-bg-layer-1)); }
.mp-hidden-section-title { font-size: 12.5px; }

/* composer popovers */
.mp-opt-trigger, .mp-pick-trigger { border-radius: 10px; font-weight: 620; transition: border-color .16s ease, color .16s ease, background-color .16s ease, box-shadow .16s ease; }
.mp-pick-trigger {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1));
}
.mp-opt-trigger:hover:not(:disabled), .mp-pick-trigger:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, var(--dsw-alias-bg-layer-1));
  box-shadow: 0 6px 14px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent);
}
.mp-opt-overlay {
  background: color-mix(in srgb, #0b1220 55%, transparent);
  backdrop-filter: blur(6px);
}
.mp-opt-panel {
  padding: 20px 22px 18px;
  border-radius: 22px;
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 34px 90px -24px rgba(0, 0, 0, .6);
}
.mp-opt-inline {
  border-radius: 18px;
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 14px 40px -22px rgba(0, 0, 0, .42);
}
.mp-opt-icon, .mp-pick-icon {
  border-radius: 12px;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.mp-pick-popover {
  width: min(680px, calc(100vw - 24px));
  gap: 11px;
  padding: 16px 16px 13px;
  border-radius: 20px;
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 30px 80px -24px rgba(0, 0, 0, .58);
}
.mp-pick-branches {
  gap: 4px;
  padding: 4px;
  border-radius: 13px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 58%, var(--dsw-alias-bg-layer-1));
}
.mp-pick-branch { border-radius: 10px; min-height: 34px; font-size: 12px; }
.mp-pick-branch.is-active {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 4px 12px -8px rgba(0, 0, 0, .35);
}
.mp-pick-search {
  border-radius: 12px;
  padding: 9px 11px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 55%, var(--dsw-alias-bg-layer-1));
}
.mp-pick-search:focus-within {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
}
.mp-pick-scenes { gap: 9px; }
.mp-pick-scene {
  gap: 5px;
  min-height: 76px;
  padding: 11px 13px;
  border-radius: 14px;
  border-color: var(--dsw-alias-border-l1);
  background: linear-gradient(160deg,
    var(--dsw-alias-bg-layer-1),
    color-mix(in srgb, var(--dsw-alias-bg-base) 55%, var(--dsw-alias-bg-layer-1)));
  transition: border-color .16s ease, background-color .16s ease, transform .16s ease, box-shadow .16s ease;
}
.mp-pick-scene:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, var(--dsw-alias-bg-layer-1));
  transform: translateY(-1px);
  box-shadow: 0 12px 24px -20px rgba(0, 0, 0, .5);
}
.mp-pick-scene-name { font-size: 13px; font-weight: 700; }
.mp-pick-item {
  padding: 12px 13px;
  border-radius: 14px;
  border-color: var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 44%, var(--dsw-alias-bg-layer-1));
  transition: border-color .16s ease, background-color .16s ease;
}
.mp-pick-item:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l1));
  background: var(--dsw-alias-bg-layer-1);
}
.mp-pick-item-title { font-size: 13.5px; font-weight: 680; }
.mp-pick-item-full { border-radius: 10px; background: var(--dsw-alias-bg-layer-1); font-size: 12px; line-height: 1.65; }
.mp-pick-related { border-radius: 12px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, var(--dsw-alias-bg-layer-1)); }
.mp-pick-error, .mp-opt-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-layer-1));
  border-radius: 12px;
}
.mp-opt-section { border-radius: 14px; border-color: var(--dsw-alias-border-l1); background: color-mix(in srgb, var(--dsw-alias-bg-base) 48%, var(--dsw-alias-bg-layer-1)); }
.mp-opt-section-result { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 36%, transparent); background: var(--dsw-alias-bg-layer-1); }
.mp-opt-result-panel, .mp-opt-diff { border-radius: 14px; border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); }
.mp-opt-diff { border-color: var(--dsw-alias-border-l1); }
.mp-opt-original summary, .mp-opt-more > summary { font-size: 11.5px; }
.mp-pick-popover .mp-btn,
.mp-opt-panel .mp-btn,
.mp-opt-inline .mp-btn {
  min-height: 34px;
  padding: 6px 11px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 560;
  cursor: pointer;
  transition: background-color .16s ease, border-color .16s ease, color .16s ease, transform .16s ease;
}
.mp-pick-popover .mp-btn:hover:not(:disabled),
.mp-opt-panel .mp-btn:hover:not(:disabled),
.mp-opt-inline .mp-btn:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, var(--dsw-alias-bg-layer-1));
  transform: translateY(-1px);
}
.mp-pick-popover .mp-btn-primary,
.mp-opt-panel .mp-btn-primary,
.mp-opt-inline .mp-btn-primary {
  color: #fff;
  border-color: transparent;
  background: linear-gradient(135deg,
    var(--dsw-alias-brand-primary),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 82%, var(--dsw-alias-label-primary)));
  box-shadow: 0 8px 18px -11px color-mix(in srgb, var(--dsw-alias-brand-primary) 80%, transparent);
}
.mp-pick-popover .mp-btn-primary:hover:not(:disabled),
.mp-opt-panel .mp-btn-primary:hover:not(:disabled),
.mp-opt-inline .mp-btn-primary:hover:not(:disabled) {
  color: #fff;
  border-color: transparent;
  filter: brightness(1.06);
  background: linear-gradient(135deg,
    var(--dsw-alias-brand-primary),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 82%, var(--dsw-alias-label-primary)));
}
.mp-pick-popover .mp-pick-item-actions .mp-btn { min-height: 29px; padding: 4px 9px; font-size: 11px; border-radius: 8px; }
.mp-opt-trigger, .mp-pick-trigger { font-family: inherit; }

/* ======================================================================
   System instruction manager
   ====================================================================== */
.mp-system-view { display: flex; flex-direction: column; gap: 16px; }
.mp-sys-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 13px;
  border-radius: 13px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 12.5px;
  font-weight: 560;
  line-height: 1.5;
  box-shadow: 0 12px 26px -24px rgba(0, 0, 0, .45);
}
.mp-sys-notice svg { flex: none; }
.mp-sys-notice.mp-toast-success {
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 32%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-notice.mp-toast-success svg { color: var(--dsw-alias-state-success-primary); }
.mp-sys-notice.mp-toast-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 38%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-notice.mp-toast-error svg { color: var(--dsw-alias-state-error-primary); }
.mp-sys-loading { min-height: 300px; }

.mp-sys-mechanism {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
  border-radius: 22px;
  border: 1px solid var(--dsw-alias-border-l1);
  background:
    radial-gradient(600px 200px at 100% 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent), transparent 70%),
    linear-gradient(160deg,
      color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, var(--dsw-alias-bg-layer-1)),
      var(--dsw-alias-bg-layer-1) 46%);
  box-shadow: 0 22px 48px -38px rgba(0, 0, 0, .45);
}
.mp-sys-mechanism-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.mp-sys-mechanism-title-wrap {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  min-width: 0;
  flex: 1 1 300px;
}
.mp-sys-mechanism-icon {
  flex: none;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.mp-sys-section-title {
  margin: 0;
  font-size: 16px;
  line-height: 1.35;
  font-weight: 730;
  letter-spacing: -.01em;
}
.mp-sys-section-sub {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-rules-pill {
  flex: none;
  max-width: 100%;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 9.5px;
  font-weight: 560;
  line-height: 1.45;
}
.mp-sys-layers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.mp-sys-layer {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 14px 13px 12px;
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
  box-shadow: 0 12px 28px -30px rgba(0, 0, 0, .45);
}
.mp-sys-layer::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--dsw-alias-brand-primary);
  opacity: .75;
}
.mp-sys-layer.is-core::before { background: color-mix(in srgb, var(--dsw-alias-label-secondary) 58%, transparent); }
.mp-sys-layer.is-global::before { background: var(--dsw-alias-brand-primary); }
.mp-sys-layer.is-project::before { background: var(--dsw-alias-state-success-primary); }
.mp-sys-layer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mp-sys-layer-index {
  font-size: 10px;
  font-weight: 760;
  letter-spacing: .12em;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}
.mp-sys-layer h4 {
  margin: 1px 0 0;
  font-size: 14.5px;
  line-height: 1.35;
  font-weight: 710;
  letter-spacing: -.005em;
}
.mp-sys-layer p {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.62;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-layer-paths {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: auto;
  padding-top: 5px;
}
.mp-sys-layer-paths code {
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 62%, transparent);
  color: var(--dsw-alias-label-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9.5px;
  line-height: 1.5;
}
.mp-sys-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 9.5px;
  font-weight: 660;
  line-height: 1.5;
  white-space: nowrap;
}
.mp-sys-badge.is-readonly { color: var(--dsw-alias-label-secondary); border-color: var(--dsw-alias-border-l1); background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 68%, transparent); }
.mp-sys-badge.is-editable { color: var(--dsw-alias-brand-primary); border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); }
.mp-sys-badge.is-existing { color: var(--dsw-alias-state-success-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 28%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, transparent); }
.mp-sys-badge.is-missing { color: var(--dsw-alias-state-warn-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent); }
.mp-sys-badge.is-order { color: var(--dsw-alias-brand-primary); border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent); }
.mp-sys-badge.is-warn { color: var(--dsw-alias-state-warn-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent); }
.mp-sys-badge.is-root { color: var(--dsw-alias-label-secondary); border-color: var(--dsw-alias-border-l1); background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 60%, transparent); }
.mp-sys-badge.is-current { color: var(--dsw-alias-state-success-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 26%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent); }
.mp-sys-badge.is-danger { color: var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 32%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent); }
.mp-sys-facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.mp-sys-fact {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border-radius: 13px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 82%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
}
.mp-sys-fact-label {
  font-size: 9.5px;
  font-weight: 730;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--dsw-alias-brand-primary);
}
.mp-sys-fact-value {
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--dsw-alias-label-secondary);
}

/* project / cwd selector card */
.mp-sys-context {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px 16px;
  padding: 14px 16px;
  border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 14px 32px -32px rgba(0, 0, 0, .45);
}
.mp-sys-context-field {
  flex: 1 1 280px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.mp-sys-context-field label {
  font-size: 10px;
  font-weight: 690;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-context-field:first-child { flex: 1.35 1 320px; }
.mp-sys-context-path {
  display: block;
  max-width: 100%;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-sys-select-wrap {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  min-width: 0;
  padding: 0 11px;
  border-radius: 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-secondary);
  transition: border-color .16s ease, box-shadow .16s ease;
}
.mp-sys-select-wrap:focus-within {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
}
.mp-sys-select-wrap > svg { flex: none; }
.mp-sys-select {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: none;
  outline: none;
  appearance: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 560;
  cursor: pointer;
}
.mp-sys-select:disabled { cursor: not-allowed; opacity: .75; }
.mp-sys-select-caret { flex: none; color: var(--dsw-alias-label-secondary); pointer-events: none; }
.mp-sys-context-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;
  padding-bottom: 3px;
}
.mp-sys-stat-pill {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 48%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  font-weight: 540;
  white-space: nowrap;
}
.mp-sys-stat-pill strong {
  font-size: 15px;
  font-weight: 760;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}
.mp-sys-stat-pill.is-warn strong { color: var(--dsw-alias-state-warn-primary); }

/* two-column workbench */
.mp-sys-workbench {
  display: grid;
  grid-template-columns: minmax(270px, 360px) minmax(0, 1fr);
  gap: 16px;
  align-items: start;
}
.mp-sys-tree {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: 14px;
  border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 16px 36px -36px rgba(0, 0, 0, .45);
}
.mp-sys-tree-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}
.mp-sys-tree-head .mp-kicker { margin-bottom: 3px; font-size: 9.5px; }
.mp-sys-order-pill {
  flex: none;
  margin-top: 2px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 54%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 9px;
  font-weight: 560;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.mp-sys-budget-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.mp-sys-budget {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 9px 10px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 48%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-budget-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 9.5px;
  font-weight: 660;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-budget-value {
  font-size: 9px;
  font-weight: 560;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.mp-sys-budget-track {
  height: 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-border-l1) 76%, transparent);
  overflow: hidden;
}
.mp-sys-budget-track span {
  display: block;
  height: 100%;
  min-width: 2px;
  border-radius: inherit;
  background: linear-gradient(90deg,
    var(--dsw-alias-brand-primary),
    color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, var(--dsw-alias-state-success-primary)));
}
.mp-sys-budget.is-over {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-budget.is-over .mp-sys-budget-track span { background: var(--dsw-alias-state-error-primary); }
.mp-sys-budget-warn { font-size: 9.5px; line-height: 1.45; color: var(--dsw-alias-state-error-primary); }
.mp-sys-budget-note {
  margin: -4px 0 0;
  font-size: 9.5px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-tree-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 11px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.mp-sys-tree-section-head {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 11px;
  font-weight: 700;
}
.mp-sys-tree-layer-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
.mp-sys-tree-layer-dot.is-global {
  background: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent);
}
.mp-sys-tree-layer-dot.is-project {
  background: var(--dsw-alias-state-success-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 15%, transparent);
}
.mp-sys-tree-section-note {
  margin-left: auto;
  font-size: 9px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-file-list { display: flex; flex-direction: column; gap: 3px; }
.mp-sys-file {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 9px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color .14s ease, border-color .14s ease;
}
.mp-sys-file:hover { background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 70%, transparent); }
.mp-sys-file.is-selected {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-file.is-missing { border-color: color-mix(in srgb, var(--dsw-alias-border-l1) 70%, transparent); border-style: dashed; }
.mp-sys-file.is-readonly { opacity: .72; }
.mp-sys-file-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-border-l2);
}
.mp-sys-file.is-ready .mp-sys-file-dot {
  background: var(--dsw-alias-state-success-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);
}
.mp-sys-file.is-duplicate .mp-sys-file-dot {
  background: var(--dsw-alias-state-warn-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
}
.mp-sys-file.is-readonly .mp-sys-file-dot { background: var(--dsw-alias-label-secondary); }
.mp-sys-file.is-missing .mp-sys-file-dot {
  width: 7px;
  height: 7px;
  border: 1px dashed var(--dsw-alias-label-secondary);
  background: transparent;
}
.mp-sys-file-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.mp-sys-file-name {
  font-size: 12px;
  line-height: 1.4;
  font-weight: 650;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-sys-file.is-missing .mp-sys-file-name { color: var(--dsw-alias-label-secondary); font-weight: 550; }
.mp-sys-file.is-selected .mp-sys-file-name { color: var(--dsw-alias-brand-primary); }
.mp-sys-file-meta {
  font-size: 9.5px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-sys-file-new { flex: none; color: var(--dsw-alias-label-secondary); opacity: .7; }
.mp-sys-dir-list { display: flex; flex-direction: column; gap: 9px; }
.mp-sys-dir {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 7px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 42%, transparent);
}
.mp-sys-dir-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 4px 5px;
}
.mp-sys-dir-name {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  font-size: 10px;
  font-weight: 660;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-sys-dir-name svg { flex: none; color: var(--dsw-alias-brand-primary); opacity: .8; }
.mp-sys-dir-badges { display: flex; gap: 4px; flex: none; }
.mp-sys-dir-badges .mp-sys-badge { padding: 1px 6px; font-size: 8.5px; }
.mp-sys-tree-empty {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 12px;
  border-radius: 12px;
  border: 1px dashed var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 42%, transparent);
}
.mp-sys-tree-empty p { margin: 0; font-size: 12px; font-weight: 660; }
.mp-sys-tree-empty span { font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }

/* editor */
.mp-sys-editor {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 20px 46px -42px rgba(0, 0, 0, .5);
  overflow: hidden;
}
.mp-sys-editor-placeholder {
  flex: 1;
  min-height: 430px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 40px 24px;
  text-align: center;
}
.mp-sys-editor-placeholder h3 { margin: 4px 0 0; font-size: 17px; font-weight: 710; }
.mp-sys-editor-placeholder p { margin: 0; max-width: 420px; font-size: 12.5px; line-height: 1.65; color: var(--dsw-alias-label-secondary); }
.mp-sys-editor-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 16px 18px 13px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, var(--dsw-alias-bg-layer-1)),
    var(--dsw-alias-bg-layer-1));
}
.mp-sys-editor-heading {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  flex: 1 1 250px;
  min-width: 0;
}
.mp-sys-editor-file-icon {
  flex: none;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.mp-sys-editor-title-wrap { flex: 1; min-width: 0; }
.mp-sys-editor-title-wrap .mp-kicker { margin: 0 0 2px; font-size: 9px; letter-spacing: .08em; }
.mp-sys-editor-title {
  margin: 0;
  font-size: 17px;
  line-height: 1.35;
  font-weight: 740;
  letter-spacing: -.01em;
  overflow-wrap: anywhere;
}
.mp-sys-editor-badges { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 5px; }
.mp-sys-editor-head-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 7px;
  min-width: 0;
  max-width: 100%;
}
.mp-sys-path-chip {
  display: block;
  max-width: min(340px, 100%);
  padding: 3px 7px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 55%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 9.5px;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mp-sys-editor-note {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 12px 18px 0;
  padding: 9px 11px;
  border-radius: 11px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 30%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-layer-1));
  color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 82%, var(--dsw-alias-label-primary));
  font-size: 11px;
  line-height: 1.55;
}
.mp-sys-editor-note svg { flex: none; margin-top: 1px; color: var(--dsw-alias-state-warn-primary); }
.mp-sys-editor .mp-sys-inline-banner { margin: 10px 18px 0; }
.mp-sys-editor .mp-banner { padding: 10px 12px; border-radius: 12px; }
.mp-sys-readonly,
.mp-sys-missing-note {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 10px 18px 0;
  padding: 9px 11px;
  border-radius: 11px;
  font-size: 11.5px;
  line-height: 1.55;
}
.mp-sys-readonly {
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 32%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-layer-1));
  color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 82%, var(--dsw-alias-label-primary));
}
.mp-sys-readonly svg { flex: none; margin-top: 1px; color: var(--dsw-alias-state-error-primary); }
.mp-sys-missing-note {
  border: 1px dashed color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 5%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-missing-note svg { flex: none; margin-top: 1px; color: var(--dsw-alias-brand-primary); }
.mp-sys-editor-body {
  flex: 1;
  display: flex;
  padding: 12px 18px 0;
}
.mp-page .mp-sys-textarea {
  width: 100%;
  height: clamp(320px, 44vh, 560px);
  min-height: 300px;
  resize: vertical;
  padding: 14px 15px;
  border-radius: 13px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 68%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-primary);
  font-family: ui-monospace, SFMono-Regular, "Cascadia Code", Menlo, Consolas, "Microsoft YaHei UI", monospace;
  font-size: 12.5px;
  line-height: 1.75;
  tab-size: 2;
  white-space: pre-wrap;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, .05);
}
.mp-page .mp-sys-textarea:focus {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent);
}
.mp-page .mp-sys-textarea:focus-visible { outline: none; }
.mp-sys-textarea:disabled { opacity: .72; cursor: not-allowed; }
.mp-sys-textarea::placeholder { color: var(--dsw-alias-label-secondary); opacity: .78; }
.mp-sys-editor-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  flex-wrap: wrap;
  margin-top: 12px;
  padding: 12px 18px 14px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 28%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-editor-status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 10px;
  min-width: 0;
  font-size: 10.5px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-dirty {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 620;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-dirty-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
  opacity: .85;
}
.mp-sys-dirty.is-dirty { color: var(--dsw-alias-state-warn-primary); }
.mp-sys-dirty.is-dirty .mp-sys-dirty-dot {
  background: var(--dsw-alias-state-warn-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 15%, transparent);
}
.mp-sys-byte-count { font-variant-numeric: tabular-nums; }
.mp-sys-byte-count.is-over { color: var(--dsw-alias-state-error-primary); font-weight: 650; }
.mp-sys-limit-warn { color: var(--dsw-alias-state-error-primary); font-weight: 600; }
.mp-sys-editor-actions {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-left: auto;
}

/* confirm dialog */
.mp-sys-confirm { width: min(620px, 100%); }
.mp-sys-confirm .mp-modal-body { gap: 13px; }
.mp-sys-confirm.is-danger .mp-modal-head {
  background: linear-gradient(180deg,
    color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-1)),
    var(--dsw-alias-bg-layer-1));
}
.mp-sys-confirm.is-danger .mp-modal-icon {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 11%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-state-error-primary);
}
.mp-sys-confirm-copy {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.68;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-confirm-context {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 9px 11px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 58%, transparent);
}
.mp-sys-confirm-context code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  line-height: 1.5;
  color: var(--dsw-alias-label-primary);
  overflow-wrap: anywhere;
}
.mp-sys-impact {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 11px 13px;
  border-radius: 13px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-impact-title {
  font-size: 9.5px;
  font-weight: 720;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--dsw-alias-brand-primary);
}
.mp-sys-impact-body {
  font-size: 12px;
  line-height: 1.62;
  color: var(--dsw-alias-label-primary);
}
.mp-sys-risk-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mp-sys-risk-list li {
  position: relative;
  padding-left: 17px;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
}
.mp-sys-risk-list li::before {
  content: '';
  position: absolute;
  left: 4px;
  top: .62em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-warn-primary);
}
.mp-sys-confirm.is-danger .mp-sys-risk-list li::before { background: var(--dsw-alias-state-error-primary); }
.mp-sys-confirm .mp-banner { margin: 0; }
.mp-sys-ack {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 12px;
  border-radius: 13px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 36%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 1.55;
  cursor: pointer;
}
.mp-sys-ack input {
  flex: none;
  width: 16px;
  height: 16px;
  margin: 2px 0 0;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}
.mp-sys-confirm.is-danger .mp-sys-ack {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-1));
}
.mp-sys-confirm .mp-modal-actions { margin-top: 2px; }

/* responsive */
@media (max-width: 1180px) {
  .mp-app { grid-template-columns: 218px minmax(0, 1fr); gap: 16px; }
  .mp-brand-name { font-size: 14px; }
  .mp-rail { padding: 14px 11px 11px; }
  .mp-sys-workbench { grid-template-columns: minmax(250px, 320px) minmax(0, 1fr); gap: 14px; }
}
@media (max-width: 980px) {
  .mp-shell { padding: 14px 16px 30px; }
  .mp-app { grid-template-columns: minmax(0, 1fr); gap: 13px; }
  .mp-rail {
    position: static;
    min-width: 0;
    max-width: 100%;
    min-height: 0;
    max-height: none;
    overflow: visible;
    gap: 9px;
    padding: 11px 11px 10px;
    border-radius: 18px;
  }
  .mp-brand { padding: 2px 4px 8px; }
  .mp-brand-mark { width: 36px; height: 36px; border-radius: 12px; }
  .mp-rail .mp-tabs {
    flex-direction: row;
    gap: 6px;
    min-width: 0;
    max-width: 100%;
    overflow-x: auto;
    padding-bottom: 1px;
    scrollbar-width: thin;
  }
  .mp-rail .mp-tab {
    flex: 1 0 auto;
    width: auto;
    min-height: 42px;
    padding: 6px 11px;
    gap: 7px;
    border-radius: 11px;
  }
  .mp-rail .mp-tab.is-active::before { display: none; }
  .mp-rail .mp-tab-icon { width: 28px; height: 28px; border-radius: 8px; }
  .mp-rail .mp-tab-copy { flex-direction: row; align-items: center; gap: 6px; }
  .mp-rail .mp-tab-label { font-size: 12.5px; white-space: nowrap; }
  .mp-rail .mp-tab-desc { display: none; }
  .mp-rail .mp-tab-count { min-width: 22px; padding: 1px 6px; font-size: 10px; }
  .mp-rail .mp-tab-system { margin-top: 0; }
  .mp-rail .mp-tab-system::after { display: none; }
  .mp-rail-foot { display: none; }
  .mp-sys-workbench { grid-template-columns: 1fr; }
  .mp-view-head { align-items: flex-start; padding: 2px; }
  .mp-view-title-main { font-size: 25px; }
  .mp-stage { gap: 13px; }
  .mp-sessions { top: 10px; max-height: none; }
}
@media (max-width: 620px) {
  .mp-rail .mp-tabs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    overflow: visible;
  }
  .mp-rail .mp-tab { flex: initial; min-width: 0; padding: 6px 8px; gap: 6px; }
  .mp-rail .mp-tab-copy { min-width: 0; }
  .mp-rail .mp-tab-label { font-size: 12px; }
  .mp-rail .mp-tab-count { min-width: 20px; padding: 1px 5px; }
  .mp-sys-context-field:first-child { flex-basis: 100%; }
}
@media (max-width: 760px) {
  .mp-shell { padding: 12px 12px 28px; }
  .mp-view-title-main { font-size: 23px; }
  .mp-view-sub { font-size: 12.5px; }
  .mp-page .mp-btn { min-height: 34px; padding: 6px 11px; font-size: 12px; }
  .mp-stats-4, .mp-stats-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mp-stat { padding: 12px 13px; border-radius: 14px; }
  .mp-stat-value { font-size: 23px; }
  .mp-toolbar { top: 4px; padding: 10px; border-radius: 15px; }
  .mp-main-title { font-size: 16.5px; }
  .mp-card { padding: 13px 13px 12px; border-radius: 16px; }
  .mp-pack-card { padding: 15px; border-radius: 17px; }
  .mp-empty { padding: 34px 18px; border-radius: 18px; }
  .mp-empty-icon { width: 50px; height: 50px; border-radius: 16px; }
  .mp-sys-mechanism { padding: 14px; border-radius: 18px; gap: 12px; }
  .mp-sys-layers { grid-template-columns: 1fr; }
  .mp-sys-facts { grid-template-columns: 1fr; }
  .mp-sys-rules-pill { font-size: 9px; }
  .mp-sys-context { padding: 12px; gap: 10px 12px; border-radius: 16px; }
  .mp-sys-context-stats { margin-left: 0; }
  .mp-sys-workbench { gap: 12px; }
  .mp-sys-tree { padding: 12px; border-radius: 16px; }
  .mp-sys-budget-grid { grid-template-columns: 1fr 1fr; }
  .mp-sys-editor { border-radius: 16px; }
  .mp-sys-editor-head { padding: 14px 14px 12px; }
  .mp-sys-editor-head-actions { flex-direction: row; flex-wrap: wrap; align-items: center; width: 100%; justify-content: space-between; }
  .mp-sys-path-chip { max-width: 100%; }
  .mp-sys-editor-note, .mp-sys-editor .mp-sys-inline-banner, .mp-sys-readonly, .mp-sys-missing-note { margin-left: 14px; margin-right: 14px; }
  .mp-sys-editor-body { padding: 12px 14px 0; }
  .mp-page .mp-sys-textarea { height: 44vh; min-height: 270px; font-size: 12px; }
  .mp-sys-editor-foot { padding: 12px 14px 14px; }
  .mp-sys-editor-actions { margin-left: 0; width: 100%; justify-content: flex-end; }
  .mp-sys-editor-placeholder { min-height: 300px; padding: 30px 18px; }
  .mp-modal-head { padding: 16px 16px 12px; }
  .mp-modal-body { padding: 14px 16px 18px; }
  .mp-modal { border-radius: 20px; }
  .mp-pick-popover { width: calc(100vw - 16px); padding: 13px 12px 11px; border-radius: 18px; }
  .mp-opt-panel { padding: 15px 14px 14px; border-radius: 18px; }
  .mp-pick-scenes { gap: 8px; }
  .mp-pick-scene { padding: 10px 11px; min-height: 70px; }
  .mp-layout { grid-template-columns: 1fr; }
  .mp-sessions { position: static; max-height: none; border-radius: 16px; }
}
@media (max-width: 440px) {
  .mp-sys-budget-grid { grid-template-columns: 1fr; }
  .mp-sys-editor-badges { gap: 3px; }
  .mp-rail .mp-tab-label { font-size: 12px; }
  .mp-rail .mp-tab { padding: 6px 9px; }
}
`
