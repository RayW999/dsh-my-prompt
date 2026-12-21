# dsh-my-prompt

<img src="assets/icon.png" width="96" alt="dsh-my-prompt icon">

**A private prompt archive for DeepSeek Harness.** Search, browse and copy every prompt you have sent across your DSH sessions, grouped by session and enriched with your own favorites, tags and notes.

[中文说明](README.zh-CN.md) · [Roadmap](ROADMAP.md) · [Details](docs/DETAIL.md)

## Screenshots

Synthetic demo data, rendered from the real plugin UI in an isolated local harness.

![Prompt archive overview](assets/screenshots/archive-overview.png)

![Search results with highlighted matches](assets/screenshots/search-results.png)

![English UI](assets/screenshots/archive-overview-en.png)

## What it does

- **Builds the archive automatically** from every session in the current DSH profile. Only human prompts (`user/message` with `source.kind === "user"`) are included; assistant replies, tool results, system injections and subagent prompts are left out.
- **Groups prompts by session** in a two-pane page with a session rail, workspace metadata, counts and recency.
- **Searches across sessions** with literal multi-term AND matching, quoted phrases and highlighted hits.
- **Adds one-click copy everywhere** — every prompt card has an always-visible Copy button that copies the complete original text (newlines, whitespace, code and punctuation preserved), not the timestamp, tags or UI chrome.
- **Organizes what you find** with favorites, tags, notes, workspace/date/tag/favorite filters, and newest/oldest/relevance sorting.
- **Exports** the current filtered result as Markdown or JSON.
- **Stays local**: no network calls, no telemetry, no model requests. Session logs are read-only; favorites, tags and notes live in the plugin's own DSH storage domain.

## Install

> Status: 0.1.0, developed and tested against DSH `0.3.0-rc.4` on Windows. Source: [RayW999/dsh-my-prompt](https://github.com/RayW999/dsh-my-prompt). npm publication of [`dsh-my-prompt`](https://www.npmjs.com/package/dsh-my-prompt) is pending a one-time browser verification.

### From npm

Once the npm release is live, install it with:

```sh
dsh plugin --profile desktop add dsh-my-prompt
```

You can also install it from DSH's plugin manager. If the newest release is not picked up yet (pnpm ignores versions published in the last 24 hours), pin the version:

```sh
dsh plugin --profile desktop add dsh-my-prompt@0.1.0
```

### From a local checkout

For local development, install this folder through DSH's plugin manager as a local bundle.

Requirements:

- DSH with the `sessionQuery` and `webServer` services (included in the standard web/desktop profile).
- `storageDomain` for durable favorites, tags and notes. Without it, browsing/search/copy/export still work; organizing controls become read-only with a visible notice.

After reloading, open **My prompts** (我的提示词) from the sidebar. If you just created a session or sent prompts, the page updates from live session events; **Refresh** performs a full rescan.

## Using it

| Action | How |
| --- | --- |
| Search | Type in the search field; spaces mean AND, quotes keep a phrase together. `Ctrl/Cmd+K` or `/` focuses search; `Esc` clears it. |
| Filter | Use the workspace, time and tag selectors, or the “Favorites only” chip. |
| Copy one prompt | Click **Copy** on its card. The button changes to **Copied** and a toast confirms success. |
| Copy exact text | The clipboard receives only the prompt's original text, even when search highlighting is shown. |
| Organize | Use **Favorite**, **Tags** and **Note** on a card. Tags apply immediately; notes save with the Save button. |
| Export | Open **Export** → Markdown or JSON for the currently filtered set. |
| Open the source chat | Click **Open session**; DSH switches to that session. Scrolling to the exact message is not guaranteed in 0.1. |

### Good to know

- Search covers prompt text only, not titles, tags or notes. It is literal matching, not fuzzy or semantic search.
- Attachments are counted but not shown, copied or exported.
- A card is an occurrence in a session: the same prompt text in two sessions remains two records, each with its own session context.
- Fork-inherited prompt events are skipped, so a rewind/child copy does not duplicate prompts already owned by the source session.
- Only the current DSH profile is covered. Cross-profile merging is intentionally out of scope for 0.1.
- Prompt history may contain sensitive content. Everything stays local, but review exported files or screenshots before sharing them.

## Privacy and storage

- **Source of truth:** DSH session logs, read through the public `ctx.sessionQuery` service. The plugin writes no events to any session.
- **Derived index:** held in memory and rebuilt on start or Refresh.
- **Annotations:** stored in DSH storage domain `dsh_my_prompt`, table `annotations` (normally under `~/.dsh/storages/dsh_my_prompt.json`).
- **Reserved for later:** the same domain already declares the `library_items` table used by the planned personal prompt library. It is not exposed in 0.1.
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
src/host/annotations.js      Favorites/tags/notes rules
src/host/storage.js          DSH storage domain schema
src/host/export.js           Markdown and JSON exporters
src/client/                  React page, card, icons, locale, styles, API helpers
tests/                       node:test unit and HTTP integration tests
```

No runtime dependencies are loaded besides React from DSH's own module table. The API never returns prompt data to unauthenticated callers; all routes require the owner principal.

## Status and roadmap

- `0.1.0` — archive, search, one-click copy, favorites/tags/notes, export, live update.
- Next: noise reduction and hiding (`0.2`), personal prompt library (`0.3`), bundled curated prompt packs (`0.4`), richer search and batch tools (`0.5`), workflow integrations (`0.6`).

See [ROADMAP.md](ROADMAP.md) for the planned module boundaries and what is intentionally out of scope. The project is not listed in `awesome-dsh-plugin` yet; the entry is prepared and the repository-age rule is the remaining gate.

## License

[MIT](LICENSE)
