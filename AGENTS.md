# AGENTS.md — dsh-my-prompt

Maintenance home: this repository (workspace `dsh-my-prompt`) is the single maintenance workspace and conversation for the `dsh-my-prompt` DSH plugin. `origin` is https://github.com/RayW999/dsh-my-prompt; work lands on `main`.

Read `ROADMAP.md` before adding a feature (module boundaries and reserved storage fields) and `docs/DETAIL.md` for the user-facing contract. Before a release or community submission, read `docs/RELEASE_CHECKLIST.md` for verified state, gaps, exact dates and the validated awesome-list entry.

`local/` is a gitignored, local-only planning and communication folder (user directions, evaluations, upgrade plan). Never commit it or copy its contents into public files unless the user explicitly approves.

## Product contract

- Session logs are read-only: the plugin never appends to or deletes sessions; the archive index is derived in memory.
- Only human-authored prompts are archived (`user/message` with `source.kind === "user"`); assistant replies, tool results, system injections, sub-agent prompts and inherited prompts are skipped.
- Local-first: no external network requests, telemetry or model calls. The API is same-origin `/dsh-my-prompt/api` and owner-only.
- User organization data lives in the DSH storage domain `dsh_my_prompt`: `annotations` (favorites/tags/notes/hidden), `hidden_sessions`, and `library_items` (personal prompt library). Session data stays out of that file.
- Copy puts the exact prompt text on the clipboard — never highlight markup, timestamps, tags or notes.
- UI strings live in both `locale/en.json` and `locale/zh.json`, and in `src/client/locales.js`; keep the key sets in sync.
- Curated prompt packs are Chinese-only static JSON under `content/packs/`, bundled offline. Imported copies keep `sourcePack` metadata + content hash; untouched copies can update, edited copies are never overwritten.
- The UI is JSX built into the committed `client.js`. Rebuild after every client change.

## Verify

- `npm run build` — rebuild `client.js` from `src/client/*.jsx`.
- `npm run check` — manifest, locale, bundle and registration checks.
- `npm test` — host unit + HTTP integration tests (37 at the 0.3.1 baseline). In the Windows DSH sandbox the test runner's child-process spawn fails with `EPERM`; run the same suite in-process with `node --test --test-isolation=none tests/*.test.mjs`.
- Baseline: version 0.3.1 (2026-12-22), Node 24 / npm 11, only devDependency is esbuild.
