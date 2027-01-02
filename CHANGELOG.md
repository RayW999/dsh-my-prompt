# Changelog

All notable changes to this project are documented here.

## [0.7.0] - 2027-01-02

### Added

- **Writing-frameworks scene pack (`writing-frameworks-zh`, 22 prompts).** Adds a thirteenth original scenario pack built from the user's two writing-framework research documents: 20 classic writing methods each become an executable Chinese rewrite/writing prompt, plus a bottleneck-to-framework selector (`wf-selector`: four-category map and decision table) and a Writing Editor master prompt (`wf-editor`: diagnose first, pick at most 1–2 frameworks, preserve facts/voice, never fabricate, report three key changes and self-checks). Categories: 选择与总控 (2), 开头与标题 (4: BLUF, subject-line keywords, 4U, Slippery Slide), 结构骨架 (6: Pyramid Principle, SCQA, AIDA, PAS, PASTOR, Pixar story spine), 句子手术 (6: Ogilvy memo, Orwell’s six rules, Hemingway Star Copy Style, Zinsser clutter-cutting, Write Like You Talk, Writing for Busy Readers), 载体与协作 (4: Stripe writing culture, Amazon six-page memo, Basecamp rules, Google technical writing). Every prompt carries input placeholders, ordered steps, output format, constraints against invented facts/data/quotes, and self-checks; persuasion frameworks explicitly forbid fabricated results, testimonials, credentials or fake urgency. The pack cites public method names/authors/sources as attribution only; its wording and self-checks are original, with no source images, quotations, case studies or the source documents' rewritten examples copied.
- **Exact-alias scene priority in curated search.** `packSearch` now treats exact scene-name/category matches and exact aliases as `meta`-strength concepts (+24) and ranks them ahead of substring-only alias matches, both in item scoring and `scenes` ordering. Queries such as `写作框架`, `写作主编`, `经典写作法`, `SCQA`, `BLUF`, `AIM`-style author names and method names lead with `writing-frameworks-zh` and the matching card, while broad queries like `写作` still surface both `writing-zh` and `writing-frameworks-zh`. The API shape and `searchVersion: 2` stay unchanged.

### Changed

- **Curated library now 15 packs / 2,532 unique entries** (13 scenario packs / 350 original prompts + 2 archives). README (en/zh), `docs/DETAIL.md`, `content/packs/README.md`, plan/locale descriptions and ROADMAP describe the new pack, counts, categories, attribution boundary and search behavior; `packs-overview.png` is refreshed. Released as `0.7.0`.
- **Release workflow tolerates npm's asynchronous publish processing.** The publish-verification step now waits up to 30 minutes (was ~7 minutes) and only passes when both the version record exists and its tarball URL responds successfully. The 0.7.0 publish exposed this race: `npm publish` returned success, but the version appeared on the registry about 10 minutes later and the tarball ~15 minutes later.

## [0.6.1] - 2027-01-01

### Fixed

- **Stable prompt-picker geometry.** The composer **Prompts** popover now opens at a fixed width and a stable viewport-derived height (up to 640px) instead of auto-sizing to the active branch's result count. Switching between **Curated** and **My prompts**, opening a scene, or changing results no longer resizes or shifts the panel under the pointer. The header and branch tabs stay fixed while only the middle `.mp-pick-scroll` region scrolls; switching branch or search/filter state scrolls the content back to top, and scrolling inside the popover no longer re-runs anchor placement. Layout is verified at 1440px and 480px in the local picker smoke, including identical popover bounds across branch switches.
- **Scannable marketplace and npm descriptions.** Rewrote the Chinese and English descriptions used by `package.json`, `locale/*.json` and the awesome-dsh-plugin listing into short labelled sections (`【归档】` … `【界面】` / `[Archive]` … `[UI]`) separated by middle dots. awesome-dsh-plugin requires a single-line description and DSH renders it as one paragraph, so real line breaks are not allowed; the section labels and shorter clauses keep the seven feature areas scannable within that constraint.

## [0.6.0] - 2027-01-01

Released to npm with the system instruction manager, safe AGENTS file editing, full UI redesign with real DSH light/dark theme tokens, and the dark-theme blank-button fix.

### Added

- **System instruction manager (fourth primary tab).** The new **System instructions** tab shows and edits the AGENTS instruction files DSH actually loads. The core system prompt layer is explanation-only: `@deepseek-ai/dsh-system-prompt` assembles sections contributed by DSH packages/plugins, runtime context and config, so it is not offered as a Markdown editor. User-global checks only `$DSH_HOME/AGENTS.md` then `$DSH_AGENTS_HOME/AGENTS.md` (defaults `~/.dsh/AGENTS.md` and `~/.agents/AGENTS.md`). Projects find the nearest ancestor `.git` marker (falling back to cwd) and walk root→cwd checking, per directory, `AGENTS.md` → `CLAUDE.md` → `AGENTS.local.md` → `CLAUDE.local.md`. The page explains the three layers and four facts: injection as one persistent user-role `<system-reminder>` baseline (not a system-prompt section), timing (first request; later successful read/write/edit touches or resume reconciliation; no watcher), trimmed-content dedupe within a candidate group (empty files included; different groups never collapse), and DSH default budgets (65,536 bytes per chain, 1 MiB per source file; profile-overridable).
- **Editable instruction chain with safe writes.** Users can edit an existing file, create a missing global or project candidate (including creating a missing parent directory), or delete a file; projects and working directories are derived from the current profile archive and can be switched. Each file view includes its absolute/display path, source scope, existence, editability, content, bytes, SHA-256 `baseHash`, duplicate relation, effective order and read-only reason. New host APIs: `GET /instructions?project=&cwd=`, `PUT /instructions/file` (`{ target, content, baseHash }`) and `DELETE /instructions/file` (`{ target, baseHash }`), owner-only on `/dsh-my-prompt/api`.
- **Explicit risk confirmation for every mutation.** Saving, creating and deleting each open a confirmation dialog that states the target path, scope (global dsh / global agents / specific project directory), consequence list (future answers, tools and execution behavior; timing; version control/other readers; directory creation, empty content, duplicate or budget risk) and requires ticking an acknowledgement checkbox before the submit button enables. Delete uses a stronger danger style and irreversible-action copy. Dirty drafts trigger a keep-editing / discard confirmation before switching file, project, cwd or refreshing. A hash conflict keeps the editor error visible and offers a **Reload file** action that reloads that same file from disk without overwriting it.
- **Symlink and file-kind safety.** Symlinked instruction files are loaded for read-only display (matching DSH's loader, which follows them) and counted in ordering/dedupe, but host writes and deletes reject them with `not_editable` (409). Directories and other non-regular files, binary files (NUL), unreadable files and files over the source limit are shown as read-only with a reason. New files must have non-empty content; saves and creates are capped at 1 MiB.
- **Full interface redesign with light/dark theme adaptation.** Replaced the top hero + three-tab card row with a sticky left navigation rail (brand mark, tagline, four icon/description/count entries, local-first card) beside a content stage. New hierarchy for view kicker/title/subtitle, action alignment, buttons (filled primary, secondary, ghost, danger, danger-solid; consistent icon sizes and focus rings), KPI stat cards, frosted sticky search/filter toolbar, cards and pack tiles with hover elevation, empty states, banners, dialogs, toasts and composer popovers. The **System instructions** view adds a three-layer mechanism panel, project/cwd selectors, budget meters, a directory/file tree with duplicate/read-only/missing/order states, and a split editor with persistent warning. All colors derive from DSH `--dsw-alias-*` tokens (plus `color-mix`) for both themes; `prefers-reduced-motion` is respected.
- **Responsive navigation and motion.** At ≤980px the rail becomes a top horizontal scrollable bar and the system workbench stacks; at ≤620px navigation becomes a 2×2 grid so all four entries remain visible without horizontal overflow; content collapses to one column on narrow screens.

### Changed

- Added third- and fourth-tab labels/descriptions (`System instructions` / `系统提示词`) and ~125 bilingual system-manager strings; `locale` key sets stay in sync in `src/client/locales.js` (check gate now 474 keys / 444 referenced strings).
- README/README.zh-CN/DETAIL/ROADMAP/AGENTS now document four primary tabs, the system instruction contract, its safety boundaries and the UI/theme constraints. Screenshots and `screenshots.json` updated with the redesigned light/dark UI, the system page and its confirmation dialog.

### Tests

- New `tests/instructions.test.mjs` covers home/env resolution, `.git` root discovery and cwd fallback, project/cwd aggregation, ordering/dedupe/effective order, safe create/update/delete, stale/missing hash conflicts, invalid target rejection, size limits, symlink read-only display plus non-editable/non-deletable behavior, and empty-file dedupe.
- New host HTTP integration coverage verifies `/instructions`, create/update/delete persistence, 409 conflicts without disk overwrite, invalid file/directory rejection, wrong method handling and 404 after deletion.
- Local browser harness (gitignored) gained an isolated instruction fixture, `/instructions` + `/instructions/file` test routes, wide/narrow and dark theme previews, and an end-to-end smoke covering the built-in duplicate state, edit/save confirmation gating, dirty discard, create/delete, concurrent-edit conflict + reload, project/cwd switching, reload persistence and 390px overflow checks. All existing browser smokes were updated for four tabs and pass.

### Fixed

- **Blank white buttons in the real DSH dark theme.** In DSH's theme (`dsh-client-ui-theme/src/styles/design-platform.css`), `--dsw-alias-brand-primary` is a monochrome contrast ink — near-black in light mode and near-white (`rgb(249,250,251)`) in dark mode — not a blue hue. The V2 redesign used it as the fill for primary buttons, active tab icons/counts, the brand mark and picker/optimizer primary actions while forcing `color: #fff`, producing white-filled controls with invisible white labels in dark mode (and similarly pale active icons). The plugin now defines local `--mp-accent` from `--dsw-alias-state-business-primary` (fallback `--dsw-alias-button-info-fill`) and `--mp-on-accent` from `--dsw-alias-label-primary-foreground` (fallback `--dsw-alias-label-primary-inverted`), so light mode renders white text on blue and dark mode renders dark ink on light blue. Danger confirmation fills use a darkened error gradient with `--dsw-alias-label-on-color` white text; the copied state uses dark ink on green; accent gradients mix with deep blue instead of cyan. The local harness now mirrors the real DSH light/dark token values (instead of a simulated blue brand token) and a computed-style `smoke-theme` checks readable foreground/background pairs for primary, danger, tab, system editor, composer trigger and picker controls in both themes.

## [0.5.2] - 2026-12-31

### Added

- **Scenario-first curated prompt library.** Twelve original Chinese scene packs add 328 prompts: write requirements (`requirements-zh`, 30), brainstorming/stress-testing (`brainstorm-zh`, 30, including `brain-grill-me` and `req-grill-me` based on the grill-me design-tree interview method), analysis and decisions (`analysis-zh`, 30), code review and engineering quality (`code-zh`, 32), design (`design-zh`, 30: product/UX, visual/content, system/architecture, process/service, design review, handoff and delivery), planning (`planning-zh`, 30: goals/roadmaps, project/schedule/budget, learning/career/personal plans, travel/events, review and adjustment), writing (`writing-zh`, 28), workplace communication (`work-zh`, 26), learning (`learning-zh`, 24), research and verification (`research-zh`, 24), role-play (`role-zh`, 20) and prompt engineering (`template-zh`, 24). Scene text is original Chinese prompt writing (project MIT) distilled from public libraries and methods — prompts.chat, `github/awesome-copilot`, `mattpocock/skills` (grill-me/grilling), LangGPT and the Prompt Engineering Guide; commercial/community prompt marketplaces were used only to study scenario names, not copied. Each pack has item-level tags, sub-category, usage note, pack-level source attribution and a search-only `aliases` list (up to 40 Chinese synonyms and common English entry words).
- **Two-branch composer Prompts picker with scenario-aware search.** The composer **Prompts** popover has **Curated** (default) and **My prompts** tabs. In Curated, a user picks one of 12 scenario tiles, narrows by sub-category, previews the full prompt and chooses **Replace draft** or **Append to draft** — three clicks from the button on the common path. Search is exploratory: Chinese list punctuation (`、 , ; /`), spaces and “或/还是” split alternatives; inquiries such as `做设计`, `怎么规划` and `帮我写一份需求文档` are cleaned of filler words; scene aliases and English terms resolve scenes (`design review`, `planning`). Results show clickable **Related scenarios** chips, interleave matched scenes on the first page, prefer scene matches over archive body-text mentions, show each source pack, expand to full text, and deduplicate identical text. An empty result offers quick-search chips. The saved-prompt branch keeps query syntax, scopes, filters, sorting, pagination and replace/append unchanged. Both branches guard against stale responses and reset on reopen.
- **Search API v2 for curated prompts.** `GET /packs/search?q=&page=&pageSize=` now returns `{ query, terms, scenes, items, total, page, pageSize, hasMore }`. Each query is split into up to 12 keywords (OR across all keywords, not AND); scene short name/category matches score +24 and `aliases` +16, plus title (+12, with +10 more when a ≥3-character query hits a scene title), item category/tags +6, note +2, body +1. When any scene matches, non-scene entries that only mention a keyword in body text are filtered out. Multiple matched scenes are round-robin interleaved so page one represents every requested direction; single-scene results sort by relevance. `scenes` lists up to four related scene summaries; single-scene queries of ≥3 characters also add other scenes with title hits. Pack-internal search (`GET /packs/:id?q=`) remains literal AND/phrase. The reported query `设计、计划、头脑风暴、规划` now returns design, planning and brainstorming scenes with 30 mixed first-page items; `设计`, `做设计`, `设计一个系统` lead with design; `计划`, `规划`, `做计划`, `怎么规划` lead with planning; `设计评审` relates design, role-play and code review.
- **Prompt dedupe gates.** `npm run check` now fails on exact normalized prompt-text duplicates across bundled packs. `npm run check:packs` runs `scripts/audit-packs.mjs` for exact plus near-duplicates (character 5-gram Jaccard or containment) across all bundled packs; CI runs it before tests.

### Changed

- **Curated pack set reorganized to 14 packs / 2,510 unique entries.** The twelve 20–32-item scene packs replace the six old 10-prompt packs; the CC0 collection (`open-zh`, now 2,171 after removing one near-duplicate from its 2,172 upstream entries) and 11-prompt LangGPT pack (`langgpt-zh`) remain, moved after the scene packs. The old small packs had 59 entries duplicated in the CC0 archive, and the CC0 collection itself contained one near-duplicate pair (`open-0164`/`open-0200`, “另起一份清单 / 一个清单”); active packs now have zero exact duplicates and zero near-duplicates across all packs. Saved copies from the replaced packs and removed archive entries remain ordinary saved prompts. README/DETAIL/ROADMAP, locale descriptions, content pack documentation, screenshots and `screenshots.json` were updated.
- **Marketplace copy rewritten as six short ordered points.** `package.json`, `locale/en.json` and `locale/zh.json` descriptions now list: archive/search; the unified saved collection; 12 scenario packs (328 prompts) plus 2,171 CC0 and 11 LangGPT prompts; the composer Prompts button's two branches; the composer Optimize button; and local-first/privacy behavior. The upstream `awesome-dsh-plugin` listing description update is submitted as [PR #28667](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/28667) (pending review; only the dsh-my-prompt entry changes).

### Fixed

- **Outdated plugin-host detection when a linked checkout updates only the client.** `GET /packs` now returns `searchVersion: 2`. If DSH is still running an older host `index.js` from memory while the browser loads the new linked `client.js`, the old host interprets `/packs/search?q=…` as `/packs/:id` with id `search` and answers 404 “找不到这个精选提示词包。” — previously surfaced as a zero-result search. The picker now withholds the stale scene list, skips the broken search call, and shows a clear “fully quit and reopen DSH” notice; a raw `404 + not_found` from `/packs/search` is treated as the same mismatch. Search itself is unchanged once the host reloads.

## [0.5.1] - 2026-12-31

### Changed

- **Prompt optimizer now targets a substantive, executable upgrade instead of light copyediting.** Both model prompts explicitly reject synonym swaps or format-only edits: the rewrite must make the goal/deliverable, inputs, steps or method, constraints, output format, ambiguity handling and acceptance/self-checks explicit as relevant, while preserving the draft's language, facts, intent and scope and never inventing concrete facts, data, sources, files/APIs or numbers. The reviewer must upgrade a merely polished first draft rather than pulling it back toward the original, and only keep edits that add real execution value. Explanations are capped at 4 rewrite notes, 4 self-review notes and 4 acceptance items.
- **Result-first optimizer panel.** The composer panel now shows the complete optimized prompt prominently first. The line-level diff, optimization notes (rewrite notes, self-review notes, acceptance criteria) and the original draft are moved into collapsed details (diff summary shows +added/−removed counts), so the usable prompt is no longer hidden behind a list of explanations.

## [0.5.0] - 2026-12-27

### Added

- **Query syntax for prompt history and saved prompts.** Both search boxes now accept `-word` / `-"phrase"` exclusions, quoted phrases, `tag:name` / `-tag:name` (saved prompts), `session:id-or-title` / `-session:...`, and inclusive local-date bounds `after:YYYY-MM-DD` / `before:YYYY-MM-DD`. The syntax composes with the existing workspace/time/category/tag/starred controls; unknown prefixes, empty values and invalid dates stay ordinary literal terms, and quoted text such as `"tag:work"` stays a literal phrase. Saved-prompt highlighting now uses the parsed literal terms, so a quoted phrase highlights as one hit. A compact syntax hint appears below both search toolbars, and the composer's saved-prompt picker shares the library query behavior. Curated pack search keeps its original literal term semantics (`-word` and `tag:` stay plain words there). No storage schema or session-log changes.
- **Search scopes for saved prompts.** **My prompts** and the composer prompts picker now have a search-scope selector: **All fields** (default, preserving title + text + note + tags + category search), **Original text** (prompt body only), **Notes**, and **Tags**. The scope limits free-text include/exclude terms and field highlighting; `tag:`, `session:`, date filters, category/tag dropdowns and starred filtering still compose. Search placeholders and matched-field highlights follow the selected scope; **Clear filters** and reopening the picker restore **All fields**. Missing or unknown `scope` API values fall back to `all`. History stays prompt-text only because it has no notes or tags. Paged loading ignores stale responses from a previous scope or filter, and the picker stays within narrow viewports. No storage schema or session-log changes.
- **Merged duplicate view for prompt history.** **History** has a **Merge duplicates** toggle (off by default). It folds matching prompts whose body is identical after CRLF/CR→LF normalization and trimming leading/trailing whitespace, across sessions; other case, internal spacing, attachments-only entries and wording differences are never merged. Existing search, scope, session/workspace/time filters and hiding apply before grouping. A folded card shows its representative occurrence plus a duplicate badge; expanding lists every occurrence with its own exact-text copy and open-session buttons. Newest/relevance keep the latest occurrence as representative, oldest keeps the earliest; pagination counts groups while stats and exports keep all raw prompts (exports ignore the view-only `dedupe=1` flag). API results add `merged`, `occurrenceTotal`, `allOccurrenceTotal` and per-group `occurrences`, with saved flags overlaid per occurrence. No storage schema or session-log changes.

## [0.4.2] - 2026-12-24

### Fixed

- **Long drafts no longer truncate the optimizer output.** Each rewrite/self-review stage now has 8192 output tokens (up from 2048), and the HTTP timeout is 180 seconds (up from 90). Reproduced in a fresh blank conversation: a 1,094-character draft failed with “模型输出被截断”; after the increase, the same draft in the same new conversation completed round 1 with the diff, rewrite notes, self-review edits and acceptance criteria.

## [0.4.1] - 2026-12-23

### Fixed

- **Optimizer no longer fails when the model reports `max-tokens` with a complete answer.** Reasoning models (reproduced on `opencode-go/deepseek-v4.1-flash`) can finish a round with `max-tokens` even after emitting the complete JSON object. The host now parses the JSON first and accepts a complete rewrite/self-review; only genuinely incomplete output reports “模型输出被截断”. Previously every Optimize click on such a response showed “优化失败：模型输出被截断”.

## [0.4.0] - 2026-12-23

### Changed

- **One saved collection.** The former prompt library and archive favorites are now a single saved collection. Legacy archive favorites, tags and notes are migrated into library items at startup; archive annotations keep only hidden state.
- **Unified workspace.** The single "My prompts" page now opens on the saved collection and has three prominent tab cards: 我的提示词 (saved), 历史提示词 (prompt history) and 精选提示词 (curated). Each tab has an icon, a short description, a count badge and a strong active state. The old "My library" entry and its separate page header are gone.
- **Dense, responsive layout.** Saved prompts use a 3-column masonry layout (2 columns under 1200px), history uses a 2-column card wall beside the session rail, the pack list uses 3 columns and pack details use 2 columns; all collapse to one column on narrow screens.
- History cards have one save action (`收藏` / `已收藏`) instead of both favorite and save-to-library. Tags, notes, categories and edits live only on saved copies; history stays read-only.
- **Multi-round composer prompt optimizer.** An **Optimize** button in the conversation input bar (`conversation.input.right`) sends the current draft to `POST /optimize`, which runs our own two-stage flow through the host `llm` service with the current session model (falling back to the saved default): a prompt-organizer rewrite, then a prompt-reviewer self-review. The model returns our JSON protocol (`prompt`, `rewrite_notes`/`review_notes`, `acceptance` with optional `check`). Each round is rendered inline in the composer seat via a `conversation.composer` pending interaction (no overlay), with a line-level diff against the previous round (or original draft), rewrite changes, self-review edits and acceptance criteria. Rejected rounds are sent as `previousAttempts` for the next round; three non-overlapping rerun directions are supported: `tight` (更精简), `concrete` (更具体), `verify` (强化验收). Users can replace the draft, copy, retry, or save into **My prompts** (the saved note records round and direction). The feature is self-contained and does not require `dsh-prompt-optimizer`.
- **Composer saved-prompt picker.** A **Prompts** button on `conversation.input.right` opens a portaled popover menu over the composer (not a modal) with search, category/tag filters, newest/oldest/title sort, incremental loading, and item details (excerpt, tags, source pack, note). Each saved prompt can replace or append to the current draft.
- The library's favorite is now called **星标** to distinguish it from saving a prompt into the collection.
- Saved prompts that came from history now include the source `seq` and a **Source chat** button. Curated packs use the same saved collection.
- **Open-source prompt library.** Replaced the 30 original prompts with 8 open-source packs (2,243 entries): six curated 10-prompt packs, the full 2,172-prompt CC0-1.0 `CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN` collection (upstream `f/prompts.chat`), and an 11-prompt Apache-2.0 `langgptai/LangGPT` role pack. Packs carry source repository, URL, license and commit metadata; pack cards, details and saved copies display the source. Pack detail paginates 40 prompts at a time and searches/filters the whole pack.
- `GET /packs/:id` now accepts `page` / `pageSize` and returns `matchedItemIds`, `page`, `pageSize` and `hasMore`; the library text limit is 100,000 characters so the two longest upstream prompts are included.

## [0.3.1] - 2026-12-22

### Changed

- Merged the prompt library into the **My prompts** page. The sidebar now has only one entry (`我的提示词`); a **My library** button in the page header opens the library, and **Back to archive** returns.
- Removed the second main slot and sidebar entry (`my-prompt-library`). Curated packs remain the second tab inside the library view.

## [0.3.0] - 2026-12-22

### Added

- Six bundled Chinese prompt packs (30 prompts) under `content/packs/`: 写作与表达、工作与效率、学习与思考、编程与技术、角色与对话、结构化模板.
- **Curated packs** tab inside the prompt library page: browse packs, open a pack, search and filter by category, copy prompts, and import one prompt or all/current results into My library.
- Source-pack metadata (`sourcePack`) with a content hash on imported library items.
- Pack update detection: untouched copies show an update button; edited copies show a notice and are never overwritten.
- Host endpoints `GET /packs`, `GET /packs/:id?q=&category=`, `POST /library/from-pack`.
- Pack loader/validator `src/host/packs.js`; release check now validates all bundled packs and requires Chinese-only content.

### Changed

- `content/` is included in the npm package; `library_items` keeps its domain version at 1.
- Imported pack copies become ordinary editable library items (favorite, tags, note, delete all work as usual).

## [0.2.0] - 2026-12-22

### Added

- Second sidebar entry **Prompt library** (我的提示词库), separate from the prompt archive.
- Create, edit, delete, favorite and copy personal prompts, with a title, text, category, tags and a note.
- **Save to library** on archive cards: creates an independent snapshot with source metadata, leaves favorites/tags/notes behind, and is idempotent for the same source prompt.
- Library search covers title, text, note, tags and category; filters for category, tag and favorites; sorting by newest, oldest or title.
- Export and import the library as JSON (or Markdown export); import previews ID conflicts and lets you skip or overwrite them.
- Host module `src/host/library.js` with strict item validation, snapshot creation, filtering, facets and import/export.

### Changed

- The `library_items` storage table is now live (still domain version 1; additive fields `source` and `sourcePack`).
- Library requests accept bodies up to 256 KB; the archive API stays at 64 KB.
- The library page uses the second main slot `my-prompt-library` and sidebar entry (order 25).

## [0.1.1] - 2026-12-22

### Added

- Hide a single prompt from its card, or hide a whole session from the selected session header.
- Hidden prompts and sessions leave the archive list, search, stats, tag/workspace facets and exports.
- Hidden items panel (the Hidden stat card) to view and restore hidden prompts and sessions.
- Hidden sessions also hide prompts that arrive later; unhide brings them back.
- Prompt-level and session-level hiding are independent layers: clearing one layer does not restore an item still hidden by the other.
- Undo action in the toast after hiding; hidden state persists in the plugin's local storage.

### Changed

- The stats row now shows the number of hidden prompts, and an all-hidden archive gets a dedicated empty state.
- Storage domain stays at version 1: `annotations.hidden` is optional and the new `hidden_sessions` table is additive (no migration).

## [0.1.0] - 2026-12-22

First public release.

### Added

- Local prompt archive built from every human prompt in the current DSH profile, grouped by session.
- Literal multi-term AND search with quoted phrases and hit highlighting.
- One-click copy of the complete original prompt text on every card.
- Favorites, tags, notes, workspace/time/tag/favorite filters and newest/oldest/relevance sorting.
- Markdown and JSON export of the current filtered result.
- Live updates from session events and a manual Refresh.
- Bilingual (English / Chinese) UI with light and dark themes.
- Owner-only same-origin API (`/dsh-my-prompt/api`); no outbound network requests, telemetry or model calls.
- Screenshots rendered from the real UI with synthetic demo data.
