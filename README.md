# dsh-my-prompt

<img src="assets/icon.png" width="96" alt="dsh-my-prompt icon">

**A local prompt workspace for DeepSeek Harness.** Save and organize the prompts you reuse, search every prompt you have sent across your DSH sessions with query syntax and field scopes, fold repeated prompts into one view without losing any occurrence, and pick from a scenario-organized Chinese prompt library — all in one place, all on this machine.

[中文说明](README.zh-CN.md) · [Roadmap](ROADMAP.md) · [Details](docs/DETAIL.md)

## Screenshots

Synthetic demo data, rendered from the real plugin UI in an isolated local harness.

![My prompts — the unified saved collection](assets/screenshots/library-overview.png)

![Prompt history — the read-only archive](assets/screenshots/archive-overview.png)

![System instruction manager — three-layer loading mechanism, global and project chains, editor and budget hints](assets/screenshots/system-prompts.png)

![System instruction manager — the same page in the dark theme](assets/screenshots/system-prompts-dark.png)

![Confirmation before saving or creating an instruction file — scope and consequences must be acknowledged](assets/screenshots/system-confirm.png)

![Merged duplicate view — one group with every occurrence, copy and open-session actions](assets/screenshots/merged-duplicates.png)

![Search results with highlighted matches](assets/screenshots/search-results.png)

![Curated prompt packs — thirteen scenario packs plus open-source collections](assets/screenshots/packs-overview.png)

![Scenario pack detail — writing pack with task categories and prompt cards](assets/screenshots/pack-detail.png)

![Open-source Chinese prompt collection — 2,171 unique prompts](assets/screenshots/open-pack-detail.png)

![Optimize button in the conversation composer](assets/screenshots/optimize-input.png)

![Prompt optimization preview: per-round diff, rewrite and self-review notes, acceptance criteria](assets/screenshots/optimize-preview.png)

![Multi-round optimization: round 2 with the Tighten direction and a per-round diff](assets/screenshots/optimize-rounds.png)

![The composer Prompts menu: Curated / My prompts branches, multi-scenario search with related scenes, preview, replace or append](assets/screenshots/prompt-picker.png)

![Hidden items manager](assets/screenshots/hidden-manager.png)

![English UI](assets/screenshots/archive-overview-en.png)

## What it does

- **Builds the history automatically** from every session in the current DSH profile. Only human prompts (`user/message` with `source.kind === "user"`) are included; assistant replies, tool results, system injections and subagent prompts are left out.
- **Groups prompts by session** in a two-pane page with a session rail, workspace metadata, counts and recency.
- **Searches across sessions with query syntax** — literal multi-term AND, quoted phrases, `-word` / `-"phrase"` exclusions, `tag:name` (saved collection), `session:id-or-title`, and inclusive local-date filters (`after:YYYY-MM-DD` / `before:YYYY-MM-DD`), with highlighted hits. Unknown or invalid prefixes stay ordinary literal terms; full syntax is explained in [docs/DETAIL.md](docs/DETAIL.md#搜索说明).
- **Scopes the search in saved prompts** — choose **All fields** (default), **Original text**, **Notes** or **Tags** in **My prompts** and in the composer picker. The scope limits free-text include/exclude terms and highlighting; structural filters (`tag:`, `session:`, dates), category/tag dropdowns and starred filtering still compose.
- **Merges duplicate history in one view** — turn on **Merge duplicates** in **History** to fold prompts with the same normalized body (CRLF/CR→LF and edge whitespace only; case, internal spacing and wording stay significant) across sessions. Expand a group to see every occurrence, copy that occurrence's exact text or open its own session; stats and exports still keep every raw prompt.
- **Adds one-click copy everywhere** — every prompt card has an always-visible Copy button that copies the complete original text (newlines, whitespace, code and punctuation preserved), not the timestamp, tags or UI chrome.
- **One saved collection for everything you keep** — save prompts from history, from curated packs, or create your own; then edit title/text, categorize, tag, star, add notes, search, export/import JSON. The old library and archive favorites are merged; legacy favorites/tags/notes migrate automatically at startup.
- **Hides noise without touching sessions** — hide a single prompt or a whole session; hidden items stay out of lists, search, stats and exports until restored from the Hidden panel. Hidden sessions keep new prompts hidden too.
- **Four persistent tabs** — **My prompts** (saved collection, the default home), **History** (read-only archive), **Curated prompts** and **System instructions** — in a left navigation rail with icons, descriptions and count badges. History cards have one **Save** action; tags, notes, categories and edits live on the saved copy, not on history.
- **System instruction manager (editable, guarded by explicit confirmation)** — the fourth tab displays and edits the AGENTS instruction files DSH actually loads. User-global reads only `~/.dsh/AGENTS.md` and `~/.agents/AGENTS.md`. From the `.git` project root (falling back to the current working directory) to the session cwd, each directory is checked in order for `AGENTS.md` → `CLAUDE.md` → `AGENTS.local.md` → `CLAUDE.local.md`. The core system prompt is assembled at runtime by `@deepseek-ai/dsh-system-prompt` plus mounted plugins/config; the page explains it but **never edits it**. Three layer cards and four facts explain injection (one persistent user-role `<system-reminder>` on the first request), timing (successful read/write/edit touch or resume reconciliation; no watcher), dedupe (same trimmed content in a group renders once) and budgets (65,536 bytes per chain by default, 1 MiB per source file). Edit, create missing files and delete, switch project and cwd, and see load order, duplicate/read-only sources and budget usage. The editor always shows a risk warning. Every **save / create / delete** opens a confirmation dialog with target path, scope and consequences (irreversibility, VCS/other readers, budget), and the submit button stays disabled until an explicit acknowledgement checkbox is ticked; switching file, project, cwd or refreshing with unsaved edits asks before discarding. Saves are guarded by the current file SHA-256 hash: an external edit returns a conflict without overwriting and offers a reload. Writes are limited to validated global/project instruction targets discovered in the archive; symlinks are shown read-only and cannot be edited or deleted, non-regular files are rejected, and the read/save limit is 1 MiB.
- **Redesigned interface with light and dark themes** — a sticky left navigation rail (brand, four entries, local-first note) beside the content stage; view titles/subtitles, primary/secondary buttons, KPI cards, search/filter bars, cards, empty states, dialogs, toasts, confirmations and composer popovers share one visual hierarchy. Every color derives from DSH `--dsw-alias-*` tokens, so light and dark themes adapt automatically. Desktop layouts use three saved-prompt columns, a session rail plus two history columns, three pack columns and two detail columns; narrow screens collapse to one column with a 2×2 navigation grid.
- **Ships a scenario-first Chinese prompt library** — 13 original scenario packs with **350 prompts**: **Write requirements**, **Brainstorm / stress-test ideas** (including a `grill-me` design-tree interview), **Analysis & decisions**, **Code review & engineering quality**, **Design** (product/UX, visual, systems/architecture, process, reviews, handoff), **Planning** (goals/OKRs, roadmaps, project/schedule/budget, learning, career/personal, travel/events, plan reviews), **Writing**, **Writing frameworks** (20 classic methods: BLUF, subject-line keywords, 4U, Slippery Slide, Pyramid Principle, SCQA, AIDA, PAS, PASTOR, Pixar story spine, Ogilvy memo, Orwell’s six rules, Hemingway Star Copy Style, Zinsser clutter-cutting, Write Like You Talk, Writing for Busy Readers, Stripe writing culture, Amazon six-page memo, Basecamp rules, Google technical writing; plus a bottleneck-to-framework decision prompt and a Writing Editor master prompt — 22 prompts), **Workplace communication**, **Learning**, **Research & verification**, **Role-play** and **Prompt engineering**. They sit alongside the deduped **2,171-prompt** CC0-1.0 [`CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN`](https://github.com/CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN) collection (2,172 upstream entries, one near-duplicate removed; upstream [`f/prompts.chat`](https://github.com/f/prompts.chat)) and the 11-prompt [`langgptai/LangGPT`](https://github.com/langgptai/LangGPT) role pack (Apache-2.0) — **2,532 entries, all unique**, bundled offline under `content/packs/`. Scene packs are original Chinese prompt text (project MIT) distilled from public libraries and methods: prompts.chat, `github/awesome-copilot`, `mattpocock/skills` (`grill-me`/`grilling`), LangGPT and the Prompt Engineering Guide; the writing-frameworks pack cites public method names, authors and sources as method attribution only — prompt wording, self-checks and rewrite steps are original summaries, not copies of third-party text, images or cases; commercial prompt marketplaces were used only to study scenario names, and none of their content was copied. Each scene pack carries search aliases (Chinese synonyms and common English terms) used for search resolution; aliases are not display tags. Pack cards, details and saved copies show the repository and license. Large packs paginate; search and category filtering cover the whole pack. Untouched saved copies can be updated when a pack changes; edited copies are kept.
- **Multi-round prompt optimization in the composer** — the **Optimize** button runs our own two-stage flow: a prompt-organizer upgrade, then a prompt-reviewer self-review, using our JSON protocol. The goal is a substantially more executable prompt, not light copyediting: it makes the goal/deliverable, inputs, steps or method, constraints, output format, ambiguity handling and acceptance/self-checks explicit, while keeping the draft's language, facts, intent and scope and never inventing concrete facts. Results appear inline in the composer seat (no full-screen overlay) with the optimized prompt shown first; line diff, optimization notes (up to 4 rewrite + 4 review points), acceptance criteria and the original draft sit in collapsed details. Rejected rounds automatically become `previousAttempts`; three non-overlapping rerun directions are available: **tighten, make concrete, verify**. You can replace the draft, copy, retry, or save to **My prompts** (saved copies record round and direction). It does not depend on `dsh-prompt-optimizer`; the original draft changes only when you click **Replace draft**.
- **Prompts button with two branches** — the composer **Prompts** button opens a popover (not a page-blocking modal) with **Curated** (default) and **My prompts** tabs. In **Curated**, pick a scenario tile (write requirements, brainstorm/grill-me, analysis, code review, design, planning, etc.), optionally narrow by sub-category, preview the full prompt and click **Replace draft** or **Append to draft** — 3 clicks from the button for the common path. Search understands Chinese list punctuation and spaces as alternatives (`设计、计划、头脑风暴、规划`), natural wording (`做设计`, `怎么规划`, `帮我写一份需求文档`) and scene aliases/English terms; **Related scenarios** chips appear above results and jump straight into a scene. Multi-scene results are interleaved so the first page shows every requested direction, scene matches outrank archive text mentions, and results show their source pack and expand to full text before insertion. **My prompts** keeps the full saved-prompt experience: query syntax and scopes (All fields / Original text / Notes / Tags), category/tag filters, newest/oldest/title sort, pagination and per-row **Replace draft** / **Append to draft**.
- **Exports** the current filtered archive or saved-collection result as Markdown or JSON.
- **Local-first by default**: no telemetry and no external network requests from the plugin itself. Only when you click **Optimize** does the current draft go to DSH's configured model service. Session logs are read-only; saved prompts, hidden state and annotations live in the plugin's own DSH storage domain.

## Install

> Status: 0.6.1 (published on npm; latest is 0.6.1), developed and tested on Windows. System-instruction behavior was checked against DSH `0.4.1-alpha.1` on this machine (the project's earlier baseline was `0.3.0-rc.4`). Source: [RayW999/dsh-my-prompt](https://github.com/RayW999/dsh-my-prompt). Published on npm as [`dsh-my-prompt`](https://www.npmjs.com/package/dsh-my-prompt) (0.6.1).
>
> **Next version in development (not yet published to npm):** adds the **Writing frameworks** scene pack (20 classic writing frameworks + a bottleneck-to-framework selector + a Writing Editor master prompt, 22 prompts). The curated library becomes **15 packs** (13 scene packs + 2 archives) with **2,532 entries**; npm 0.6.1 still has 14 packs / 2,510 entries.

### From npm

Install it with:

```sh
dsh plugin --profile desktop add dsh-my-prompt
```

You can also install it from DSH's plugin manager. If the newest release is not picked up yet (pnpm ignores versions published in the last 24 hours), pin the version:

```sh
dsh plugin --profile desktop add dsh-my-prompt@0.6.1
```

### From a local checkout

For local development, install this folder through DSH's plugin manager as a local bundle.

Requirements:

- DSH with the `sessionQuery` and `webServer` services (included in the standard web/desktop profile).
- `storageDomain` for saved prompts, hidden state and annotations. Without it, browsing/search/copy/export still work; saving and organizing controls become read-only with a visible notice.

After reloading, open **My prompts** (我的提示词) from the sidebar — it is the only sidebar entry. The page opens on **My prompts** (your saved collection) and keeps four tabs visible in the left rail: **My prompts**, **History**, **Curated** and **System instructions**. History cards have a single **Save** action; saved prompts have **Source chat** when they came from a conversation. History updates from live session events; **Refresh** performs a full rescan. On first start, legacy archive favorites, tags and notes are migrated into saved prompts automatically.

## Using it

| Action | How |
| --- | --- |
| Search | Spaces mean AND, quotes keep a phrase together, and `-word` excludes. In **History** and **My prompts**, `session:name` and `after:YYYY-MM-DD` / `before:YYYY-MM-DD` filter by session and day; **My prompts** also accepts `tag:name` and has a search-scope selector (All fields / Original text / Notes / Tags; the composer saved-prompts branch has the same selector). Search inside one curated pack keeps literal AND/phrase terms; the composer's Curated search is exploratory OR with scene aliases (see below). `Ctrl/Cmd+K` or `/` focuses search; `Esc` clears it. |
| Search scope | In **My prompts** and the composer picker's **My prompts** branch, choose **All fields** (default: title, text, notes, tags, category), **Original text** (prompt body only), **Notes**, or **Tags** (tag text). Scope limits free-text terms and highlights only. Clear filters restores All fields. |
| Filter | In **History**, use workspace and time selectors. In **My prompts**, filter by category, tag or starred, and sort by newest, oldest or title. |
| Merge duplicates | In **History**, turn on **Merge duplicates** to fold prompts whose body is identical after line-ending (CRLF/CR→LF) and leading/trailing whitespace normalization. Expand a folded card to see every occurrence with its own exact-text **Copy** and **Open session** actions; clearing filters does not turn merging off. Stats and exports keep all raw prompts. |
| Copy one prompt | Click **Copy** on its card. The button changes to **Copied** and a toast confirms success. |
| Copy exact text | The clipboard receives only the prompt's original text, even when search highlighting is shown. |
| Save from history | In **History**, click **Save** (收藏) on a prompt card. It becomes **Saved** (已收藏); clicking that opens **My prompts**. |
| Hide noise | Use **Hide prompt** on a card or **Hide session** next to the selected session title. Hidden items leave the list, search, stats and exports; restore them from the **Hidden** stat card. |
| Build your collection | The default **My prompts** tab is the saved collection. Use **New prompt** to write one, save from **History**, or save from **Curated**. |
| Organize saved prompts | Edit title, text, category, tags, note and star; search covers all of those fields; filter by category, tag or starred and sort by newest, oldest or title. |
| Back up or restore saved prompts | Use **Export** → Markdown or JSON on the My prompts tab. Import a JSON export; when an item ID already exists, choose **Skip existing** or **Overwrite existing**. |
| Browse curated prompts | Open **Curated**. Fifteen packs ship with the plugin: thirteen scenario packs (requirements, brainstorming/grill-me, analysis, code review, design, planning, writing, writing frameworks, workplace, learning, research, role-play, prompt engineering; 30/30/30/32/30/30/28/22/26/24/24/20/24 prompts), the deduped 2,171-prompt CC0 collection, and an 11-prompt LangGPT pack — **2,532 entries, all unique**. Open a pack to search the whole pack, copy prompts, or save one prompt / all / current results into **My prompts**. Large packs show 40 prompts at a time with **Load more**. Pack cards and details show the source repository and license. |
| Use writing frameworks | Open the **Writing frameworks** scene pack (or search `写作框架`, `BLUF`, `SCQA`, `AIDA`, `PAS`, `PASTOR`, `4U`, `写作主编`). Start with the bottleneck-to-framework selector or pick one method, add your draft and target reader/channel, then replace or append to the draft. Every prompt preserves meaning and facts, forbids invented data/cases/offers, and asks for change notes plus self-checks. |
| Use a prompt in the composer | Click **Prompts** → **Curated** (default) → click a scenario tile → optionally pick a sub-category → **Replace draft** or **Append to draft**. Use the search field to search all curated packs at once; **My prompts** is one tab away for saved prompts. |
| Search curated prompts | In **Prompts → Curated**, type `设计、计划、头脑风暴、规划` (or separate words with spaces) to list alternatives, ask naturally with `做设计` / `怎么规划` / `帮我写一份需求文档`, or search method names such as `grill-me` / `PRD`. Related-scene chips appear above the results and open a scene; filler words (`做`, `怎么`, `帮我`, `一个`…) are ignored; `设计评审` surfaces design, code-review and role-play scenes; English queries such as `design review` / `planning` also resolve. Search inside one pack remains literal AND. |
| Update a saved curated prompt | When a pack changes, untouched copies show **Update to latest**; edited copies show a notice and are kept as-is. |
| Export history | In **History**, use **Export** → Markdown or JSON for the currently filtered archive set. |
| Open the source chat | History cards have **Open session**; saved prompts from history have **Source chat**. DSH opens the conversation. Jumping to the exact message is planned for a future DSH API and not guaranteed yet. |
| Manage system instructions | Open **System instructions** in the left rail: read the three-layer loading mechanism, choose a project and working directory, and inspect the instruction chain, load order, duplicates and budgets. Select a file to edit it, **Create file** for a missing candidate, or delete it. Each save/create/delete explains scope and consequences and **requires ticking the confirmation checkbox** before submitting; hash conflicts never overwrite and offer **Reload file**. The core system-prompt layer is explanation-only. |
| Theme and layout | The interface follows DSH light/dark themes automatically; the left rail collapses into a compact grid on narrow screens and content becomes a single column. Primary actions, selected icons and confirmation buttons use semantic theme foreground/background tokens. |

### Good to know

- Archive search covers prompt text only and keeps its original-text scope (there are no history notes or tags). Saved-prompt search covers title, text, note, tags and category, with All fields / Original text / Notes / Tags scopes. Both are literal matching, not fuzzy or semantic search.
- Attachments are counted but not shown, copied or exported.
- With **Merge duplicates** off (the default), the same prompt text in two sessions remains two history cards, each with its own session context. With it on, they fold into one group and every occurrence remains available inside the card for exact copy or opening its own session. Attachment-only prompts are never merged; merge compares normalized text only, not attachments.
- Fork-inherited prompt events are skipped, so a rewind/child copy does not duplicate prompts already owned by the source session.
- Only the current DSH profile is covered. Cross-profile merging is intentionally out of scope for now.
- Hiding only affects the plugin's view: session logs are never changed. A hidden session stays hidden for prompts sent later until you unhide it; prompt-level and session-level hiding are separate layers.
- **One saved collection.** Saving a history prompt copies its text and source metadata into an independent saved prompt. Tags, notes, categories, stars and edits live only on saved copies. Legacy archive favorites/tags/notes are migrated into saved prompts at startup; archive annotations then keep only hidden state.
- Curated prompts are Chinese-only, read-only and offline. The 13 scenario packs (350 prompts) are original Chinese prompt text (project MIT) distilled from open libraries and methods; archives are the CC0-1.0 `CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN` collection (upstream `f/prompts.chat`) and Apache-2.0 `langgptai/LangGPT` prompts. The writing-frameworks pack cites public method names, authors and sources as attribution only; prompt wording, self-checks and rewrite steps are original, and no third-party images, quotations or case studies are copied. Each pack records repository, URL and license (with commit metadata where applicable); each scene pack also carries `aliases` used only for search resolution (Chinese synonyms and common English terms). All active packs are deduped by normalized prompt text and pass a near-duplicate audit across every pack (`npm run check:packs`). Saved copies are ordinary editable prompts; an untouched copy can follow pack updates, while an edited copy is never overwritten. Older saved copies from the replaced 10-prompt packs remain usable as ordinary saved prompts.
- The writing-frameworks pack turns 20 public writing methods (BLUF, SCQA, AIDA, PAS, PASTOR, 4U, Pixar story spine, Ogilvy, Orwell, Hemingway, Zinsser, Amazon six-page memo and more) into executable Chinese prompts. Persuasion-oriented cards (AIDA, PAS, PASTOR, 4U) explicitly forbid inventing results, testimonials, credentials or fake urgency; the Writing Editor selects at most 1–2 frameworks for the diagnosed bottleneck instead of applying all 20 at once.
- Prompt history may contain sensitive content. Everything stays local, but review exported files or screenshots before sharing them.
- System instructions edits your real local AGENTS files: verify the path and scope before confirming; deletion cannot be undone by the plugin and files may be tracked by version control. DSH has no file watcher, so already-running sessions do not necessarily see edits immediately. The core system prompt and profile-custom budget overrides are outside this page's edit/display scope.
- Light/dark styling is driven by DSH theme tokens: `--dsw-alias-brand-primary` is a monochrome contrast ink rather than a hue, so filled controls use the semantic accent with the matching theme foreground instead of fixed white text.

## Privacy and storage

- **Source of truth:** DSH session logs, read through the public `ctx.sessionQuery` service. The plugin writes no events to any session.
- **Derived index:** held in memory and rebuilt on start or Refresh.
- **Annotations:** stored in DSH storage domain `dsh_my_prompt`, table `annotations` (normally under `~/.dsh/storages/dsh_my_prompt.json`). After the 0.4 migration they hold prompt-level hidden flags; hidden sessions live in `hidden_sessions`.
- **Saved prompts:** stored in the same domain, table `library_items`; entries keep `category`, `tags`, `favorite` (now shown as **star**), `note` and optional `source`/`sourcePack` metadata. This is the single saved collection and is separate from session logs. Legacy archive favorites/tags/notes migrate here at startup; source snapshots include the prompt's session sequence (`seq`) for future deep links.
- **Curated prompts:** static JSON files under `content/packs/`, shipped with the plugin; no network fetch. Each pack records its repository, URL, license and (for open-source archives) upstream/commit; scene packs record original MIT text and research notes. `sourcePack` on a saved copy stores the pack id, version, item id and content hash.
- **Network:** the API is same-origin under `/dsh-my-prompt/api`, owner-authenticated, and performs no outbound requests.

## Development

```bash
npm install          # installs esbuild, the only dev dependency
npm run build        # rebuilds client.js from src/client/*.jsx
npm test             # Host unit + integration tests
npm run check        # manifest, locale, bundle and registration checks
npm run check:packs  # exact + near-duplicate audit for the bundled prompt packs
```

The generated `client.js` is committed, so installing or updating the plugin never runs a build step. Host code is plain ESM; the browser half is JSX compiled to a single `window.__ModuleLoader__` factory with React supplied by DSH.

```text
index.js                     Host service: sync, live events, owner-only API, SSE
src/host/archive.js          Pure extraction, projection, search, filters, pagination
src/host/annotations.js      Hidden-prompt rules (legacy favorites/tags/notes are migrated)
src/host/library.js          Personal prompt library: validation, snapshots, search, import/export
src/host/packs.js            Curated pack loader, validation, search and update hashes
src/host/storage.js          DSH storage domain schema
src/host/export.js           Markdown and JSON exporters
content/packs/               Bundled Chinese prompt packs (read-only JSON)
src/client/                  React pages, cards, icons, locale, styles, API helpers
tests/                       node:test unit and HTTP integration tests
```

No runtime dependencies are loaded besides React from DSH's own module table. The API never returns prompt data to unauthenticated callers; all routes require the owner principal.

## Status and roadmap

- Next version (**in development, not yet published**; npm latest is still `0.6.1`): adds the `writing-frameworks-zh` scene pack (22 prompts: 20 classic writing methods + bottleneck-to-framework selector + Writing Editor) with subcategories Select & direct / Openings & headlines / Structure / Sentence surgery / Context & collaboration. The curated library becomes 15 packs (13 scene packs + 2 archives) and 2,532 unique entries. Search now ranks exact scene names and exact aliases above broad substring matches so `写作框架`, `写作主编`, `BLUF`, `SCQA` and author names lead with the matching scene and item. Attribution boundary: method names, authors and sources are public facts cited as method references; prompt wording, self-checks and steps are original, and no source images, quotations or unlicensed case studies are included. The methods are not presented as proven causal effects.

- `0.6.1` — patch release: the composer **Prompts** popover now keeps a fixed width and a stable viewport-derived height when switching between **Curated** and **My prompts**, opening a scene or when result counts change; only its inner content area scrolls, so the panel no longer resizes or shifts under the pointer. Also reformatted the marketplace and npm descriptions into labelled sections (`[Archive]` … `[UI]`) within the single-line limit. Shipped to npm and verified from the published tarball.
- `0.6.0` — **system instruction manager and interface redesign**: adds the fourth persistent tab **System instructions**, with a read-only explanation of the core system-prompt layer and an editable view of the user-global and project AGENTS instruction chains (`~/.dsh/AGENTS.md` / `~/.agents/AGENTS.md`; project `.git` root → cwd checking `AGENTS.md` / `CLAUDE.md` / `AGENTS.local.md` / `CLAUDE.local.md`). Edit, create missing files, delete, switch project/cwd, inspect load order, duplicates and budgets, and reload a conflicted file. Every mutation requires an explicit acknowledgement in a consequence dialog; saves use SHA-256 concurrency checks, edit/create/delete reject symlinks and non-regular files, and files are capped at 1 MiB. Also redesigns the whole interface: left navigation rail, four icon/description/count entries, title hierarchy, button system, KPI cards, cards, toolbar, dialogs and composer popovers, with responsive narrow layouts and light/dark theme adaptation. Fixed real DSH dark-mode blank buttons caused by treating the monochrome `brand-primary` ink as an accent fill with fixed white text; controls now use the semantic accent and theme-aware foreground. Shipped to npm and verified from the published tarball.
- `0.5.2` — scenario-first curated library and search that understands intent: 12 original scene packs (328 prompts) covering requirements, brainstorming/grill-me, analysis, code review, design, planning, writing, workplace, learning, research, role-play and prompt engineering; archives retained, active packs fully deduped (2,510 unique entries); the composer **Prompts** menu has **My prompts / Curated** branches with 12 scenario tiles, **Related scenarios** chips, OR/alias-aware search (`设计、计划、头脑风暴、规划` → design + planning + brainstorm), mixed first-page results, preview and 3-click replace/append. Also detects a linked-checkout client/host version mismatch and asks the user to fully restart DSH instead of showing a misleading zero-result/404 state. Shipped to npm and verified from the published tarball.
- `0.5.1` — prompt optimizer quality and result-first panel: the rewrite and review prompts now require a substantive, executable upgrade (goal/deliverable, inputs, steps or method, constraints, output format, ambiguity handling and acceptance/self-checks) instead of light copyediting, while preserving facts, intent and scope; notes are capped at four items each, and the composer panel shows the complete optimized prompt first with the diff, optimization notes and original draft collapsed. Shipped to npm and verified from the published tarball.
- `0.5.0` — search and organization upgrade: full query syntax (exclusions, quoted phrases, tags, sessions, inclusive local-date filters), search scopes for saved prompts and the composer picker (All fields / Original text / Notes / Tags), and a **Merge duplicates** history view that folds normalized duplicate text across sessions while keeping every occurrence's exact copy and open-session actions. Shipped to npm with provenance and verified from the published tarball.
- `0.4.2` — optimizer output budget raised to 8192 tokens per stage and HTTP timeout to 180 s for long drafts.
- `0.4.1` — accept a complete optimizer JSON response even when a reasoning model reports `max-tokens`.
- `0.4.0` — unified workspace: one saved collection (library + archive favorites merged, legacy data migrated), three prominent tabs (My prompts / Prompt history / Curated), dense multi-column layout, single save action on history, source-session jump, and 8 open-source prompt packs (2,243 entries) with source attribution, full-pack search and pagination.
- `0.3.1` — single sidebar entry: the library is opened from the My prompts page header.
- `0.3.0` — curated Chinese prompt packs: six offline packs, pack browsing/search, import into the library, update detection.
- `0.2.0` — personal prompt library: create/edit/delete, archive snapshots, search and filters, JSON/Markdown export and JSON import with conflict choice.
- `0.1.1` — hide prompts or whole sessions, restore them from the Hidden panel.
- `0.1.0` — archive, search, one-click copy, favorites/tags/notes, export, live update.
- Next (value-first; the nightly auto-advance task was cancelled on 2026-12-27): measure history performance and optimize only if a real bottleneck exists; optionally add a limited **saved-prompt** batch star/tag/export-selected flow only with a concrete need; wait for a stable DSH API for precise history jumps. Copy-all and speculative integrations are cancelled or deferred. See "当前计划" in [ROADMAP.md](ROADMAP.md).

See [ROADMAP.md](ROADMAP.md) for the planned module boundaries and what is intentionally out of scope. Release channels, upstream catalog timing and the per-release checklist live in [docs/RELEASE_RUNBOOK.md](docs/RELEASE_RUNBOOK.md); check live channel state with `npm run release:status` (add `-- --strict` for the full downstream distribution gate). The project is listed in [`awesome-dsh-plugin`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/25613) (merged 2026-12-22).

## License

[MIT](LICENSE)
