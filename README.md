# dsh-my-prompt

<img src="assets/icon.png" width="96" alt="dsh-my-prompt icon">

**A private prompt archive, personal prompt library and bundled Chinese prompt packs for DeepSeek Harness.** Search, browse and copy every prompt you have sent across your DSH sessions, keep the prompts worth reusing in a library of your own, and start from a curated set when you need a fresh idea.

[中文说明](README.zh-CN.md) · [Roadmap](ROADMAP.md) · [Details](docs/DETAIL.md)

## Screenshots

Synthetic demo data, rendered from the real plugin UI in an isolated local harness.

![Prompt archive overview](assets/screenshots/archive-overview.png)

![Search results with highlighted matches](assets/screenshots/search-results.png)

![Hidden items manager](assets/screenshots/hidden-manager.png)

![Personal prompt library](assets/screenshots/library-overview.png)

![Curated prompt packs](assets/screenshots/packs-overview.png)

![Curated pack detail](assets/screenshots/pack-detail.png)

![English UI](assets/screenshots/archive-overview-en.png)

## What it does

- **Builds the archive automatically** from every session in the current DSH profile. Only human prompts (`user/message` with `source.kind === "user"`) are included; assistant replies, tool results, system injections and subagent prompts are left out.
- **Groups prompts by session** in a two-pane page with a session rail, workspace metadata, counts and recency.
- **Searches across sessions** with literal multi-term AND matching, quoted phrases and highlighted hits.
- **Adds one-click copy everywhere** — every prompt card has an always-visible Copy button that copies the complete original text (newlines, whitespace, code and punctuation preserved), not the timestamp, tags or UI chrome.
- **Organizes what you find** with favorites, tags, notes, workspace/date/tag/favorite filters, and newest/oldest/relevance sorting.
- **Hides noise without touching sessions** — hide a single prompt or a whole session; hidden items stay out of lists, search, stats and exports until restored from the Hidden panel. Hidden sessions keep new prompts hidden too.
- **Keeps a personal prompt library** — create, edit, favorite and categorize your own prompts; save archive prompts as independent snapshots; search title, text, notes, tags and category; export/import JSON.
- **Ships curated Chinese prompt packs** — six read-only packs (30 prompts) bundled offline under `content/packs/`, with pack search, copy and import into the library. Untouched copies can be updated when a pack changes; edited copies are kept.
- **Exports** the current filtered result as Markdown or JSON.
- **Stays local**: no network calls, no telemetry, no model requests. Session logs are read-only; favorites, tags, notes, hidden state and library items live in the plugin's own DSH storage domain.

## Install

> Status: 0.3.1, developed and tested against DSH `0.3.0-rc.4` on Windows. Source: [RayW999/dsh-my-prompt](https://github.com/RayW999/dsh-my-prompt). Published on npm as [`dsh-my-prompt`](https://www.npmjs.com/package/dsh-my-prompt) (0.3.1).

### From npm

Install it with:

```sh
dsh plugin --profile desktop add dsh-my-prompt
```

You can also install it from DSH's plugin manager. If the newest release is not picked up yet (pnpm ignores versions published in the last 24 hours), pin the version:

```sh
dsh plugin --profile desktop add dsh-my-prompt@0.3.1
```

### From a local checkout

For local development, install this folder through DSH's plugin manager as a local bundle.

Requirements:

- DSH with the `sessionQuery` and `webServer` services (included in the standard web/desktop profile).
- `storageDomain` for durable favorites, tags, notes, hidden state and the prompt library. Without it, browsing/search/copy/export still work; organizing and library controls become read-only with a visible notice.

After reloading, open **My prompts** (我的提示词) from the sidebar — it is the only sidebar entry. Use **My library** (我的提示词库) in the page header to switch to the library, which has **My library** and **Curated packs** tabs; **Back to archive** returns. If you just created a session or sent prompts, the archive page updates from live session events; **Refresh** performs a full rescan.

## Using it

| Action | How |
| --- | --- |
| Search | Type in the search field; spaces mean AND, quotes keep a phrase together. `Ctrl/Cmd+K` or `/` focuses search; `Esc` clears it. |
| Filter | Use the workspace, time and tag selectors, or the “Favorites only” chip. |
| Copy one prompt | Click **Copy** on its card. The button changes to **Copied** and a toast confirms success. |
| Copy exact text | The clipboard receives only the prompt's original text, even when search highlighting is shown. |
| Organize | Use **Favorite**, **Tags** and **Note** on a card. Tags apply immediately; notes save with the Save button. |
| Hide noise | Use **Hide prompt** on a card or **Hide session** next to the selected session title. Hidden items leave the list, search, stats and exports; restore them from the **Hidden** stat card. |
| Build your library | Open **My prompts**, then click **My library** in the page header. Use **New prompt** to write one, or **Save to library** on an archive card to create an independent snapshot with its source. |
| Organize the library | Edit title, text, category, tags, note and favorite; search covers all of those fields; filter by category, tag or favorites and sort by newest, oldest or title. |
| Back up or restore the library | Export Markdown or JSON from the library page. Import a JSON export; when an item ID already exists, choose **Skip existing** or **Overwrite existing**. |
| Browse curated packs | Open **My prompts** → **My library** → **Curated packs**. Six Chinese packs ship with the plugin; open one to search, copy prompts, or import one prompt / all / current results into **My library**. |
| Update an imported pack copy | When a pack changes, untouched copies show **Update to latest**; edited copies show a notice and are kept as-is. |
| Export | Open **Export** → Markdown or JSON for the currently filtered archive set. |
| Open the source chat | Click **Open session**; DSH switches to that session. Scrolling to the exact message is not guaranteed in 0.1. |

### Good to know

- Archive search covers prompt text only, not titles, tags or notes. Library search covers title, text, note, tags and category. Both are literal matching, not fuzzy or semantic search.
- Attachments are counted but not shown, copied or exported.
- A card is an occurrence in a session: the same prompt text in two sessions remains two records, each with its own session context.
- Fork-inherited prompt events are skipped, so a rewind/child copy does not duplicate prompts already owned by the source session.
- Only the current DSH profile is covered. Cross-profile merging is intentionally out of scope for now.
- Hiding only affects the plugin's view: session logs are never changed. A hidden session stays hidden for prompts sent later until you unhide it; prompt-level and session-level hiding are separate layers.
- The prompt library is separate from the archive: saving a prompt copies its text and source metadata, but not its favorites, tags or notes. Editing or deleting a library item never changes session history.
- Curated packs are Chinese-only, read-only and offline. Imported copies are ordinary editable library items; an untouched copy can follow pack updates, while an edited copy is never overwritten.
- Prompt history may contain sensitive content. Everything stays local, but review exported files or screenshots before sharing them.

## Privacy and storage

- **Source of truth:** DSH session logs, read through the public `ctx.sessionQuery` service. The plugin writes no events to any session.
- **Derived index:** held in memory and rebuilt on start or Refresh.
- **Annotations:** stored in DSH storage domain `dsh_my_prompt`, table `annotations` (normally under `~/.dsh/storages/dsh_my_prompt.json`). Prompt-level hidden flags live there too; hidden sessions live in the `hidden_sessions` table of the same domain.
- **Prompt library:** stored in the same domain, table `library_items`; entries keep their own `category`, `tags`, `favorite`, `note` and optional `source`/`sourcePack` metadata. The library is separate from session logs.
- **Curated packs:** static JSON files under `content/packs/`, shipped with the plugin; no network fetch. `sourcePack` on an imported copy stores the pack id, version, item id and content hash.
- **Network:** the API is same-origin under `/dsh-my-prompt/api`, owner-authenticated, and performs no outbound requests.

## Development

```bash
npm install          # installs esbuild, the only dev dependency
npm run build        # rebuilds client.js from src/client/*.jsx
npm test             # Host unit + integration tests
npm run check        # manifest, locale, bundle and registration checks
```

The generated `client.js` is committed, so installing or updating the plugin never runs a build step. Host code is plain ESM; the browser half is JSX compiled to a single `window.__ModuleLoader__` factory with React supplied by DSH.

```text
index.js                     Host service: sync, live events, owner-only API, SSE
src/host/archive.js          Pure extraction, projection, search, filters, pagination
src/host/annotations.js      Favorites/tags/notes and hidden-prompt rules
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

- `0.3.1` — single sidebar entry: the library is opened from the My prompts page header.
- `0.3.0` — curated Chinese prompt packs: six offline packs, pack browsing/search, import into the library, update detection.
- `0.2.0` — personal prompt library: create/edit/delete, archive snapshots, search and filters, JSON/Markdown export and JSON import with conflict choice.
- `0.1.1` — hide prompts or whole sessions, restore them from the Hidden panel.
- `0.1.0` — archive, search, one-click copy, favorites/tags/notes, export, live update.
- Next: richer search and batch tools (`0.4`), workflow integrations (`0.5`).

See [ROADMAP.md](ROADMAP.md) for the planned module boundaries and what is intentionally out of scope. The project is not listed in `awesome-dsh-plugin` yet; the entry is prepared and the repository-age rule is the remaining gate.

## License

[MIT](LICENSE)
