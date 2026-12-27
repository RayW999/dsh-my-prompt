# AGENTS.md — dsh-my-prompt

Maintenance home: this repository (workspace `dsh-my-prompt`) is the single maintenance workspace and conversation for the `dsh-my-prompt` DSH plugin. `origin` is https://github.com/RayW999/dsh-my-prompt; work lands on `main`.

Read `ROADMAP.md` before adding a feature (module boundaries and reserved storage fields) and `docs/DETAIL.md` for the user-facing contract. Before a release or community submission, read `docs/RELEASE_CHECKLIST.md` for verified state, gaps, exact dates and the validated awesome-list entry.

`local/` is a gitignored, local-only planning and communication folder (user directions, evaluations, upgrade plan). Never commit it or copy its contents into public files unless the user explicitly approves.

## Product contract

- Session logs are read-only: the plugin never appends to or deletes sessions; the archive index is derived in memory.
- Only human-authored prompts are archived (`user/message` with `source.kind === "user"`); assistant replies, tool results, system injections, sub-agent prompts and inherited prompts are skipped.
- Local-first by default: no external network requests from the plugin itself and no telemetry. The only model call is the explicit input-box optimization (user clicks **Optimize**), which goes through the host `llm` service using the current session model or saved default. The API is same-origin `/dsh-my-prompt/api` and owner-only.
- User organization data lives in the DSH storage domain `dsh_my_prompt`: `library_items` is the single saved collection (category, tags, star, note, optional source/sourcePack), `annotations` holds hidden-prompt flags, and `hidden_sessions` holds session-level hiding. Legacy archive favorites/tags/notes are migrated into `library_items` at startup. Session data stays out of that file.
- The workspace has one sidebar entry and three persistent tabs: My prompts (saved collection, default), Prompt history (read-only archive) and Curated. History cards have a single save action; organization metadata belongs only to saved copies.
- Composer integration: an **Optimize** button and a **Prompts** picker are registered on `conversation.input.right`. `POST /optimize` takes `{ sessionId, text, previousAttempts?, direction? }` and runs our own two-stage flow through the host `llm` service: a prompt-organizer rewrite, then a prompt-reviewer self-review, with the model returning our JSON protocol (`prompt`, `rewrite_notes`/`review_notes`, `acceptance[].text`, optional `check`). It returns `{ optimizedText, changes, critique, acceptance, provider, model, direction, previousAttempts }`. The inline preview is elected through `conversation.composer` + a pending interaction (never a full-screen overlay) and shows a per-round line diff, rewrite/self-review notes and acceptance criteria; rejected rounds become `previousAttempts`, with three directions (`tight`, `concrete`, `verify`). The picker is a portaled popover over `apiGetLibrary`, with search/filter/sort/pagination and replace/append actions. Neither feature depends on `dsh-prompt-optimizer`; neither writes to session logs.
- Copy puts the exact prompt text on the clipboard — never highlight markup, timestamps, tags or notes.
- UI strings live in both `locale/en.json` and `locale/zh.json`, and in `src/client/locales.js`; keep the key sets in sync.
- Curated prompt packs are Chinese-only static JSON under `content/packs/`, bundled offline. They come from the CC0-1.0 `CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN` collection (upstream `f/prompts.chat`) and the Apache-2.0 `langgptai/LangGPT` repository, and carry pack-level `source` metadata (repository, URL, upstream when present, license, author, commit) shown in the UI. The full CC0 collection is bundled as `open-zh` (2172 items); pack detail paginates 40 at a time and returns `matchedItemIds` for filtered imports. Imported copies keep `sourcePack` metadata + content hash; untouched copies can update, edited copies are never overwritten.
- The UI is JSX built into the committed `client.js`. Rebuild after every client change.

## Verify

- `npm run build` — rebuild `client.js` from `src/client/*.jsx`.
- `npm run check` — manifest, locale, bundle and registration checks.
- `npm test` — host unit + HTTP integration tests (44 at the 0.4.0 baseline). In the Windows DSH sandbox the test runner's child-process spawn fails with `EPERM`; run the same suite in-process with `node --test --test-isolation=none tests/*.test.mjs`.
- Baseline: version 0.4.0 (2026-12-22), Node 24 / npm 11, only devDependency is esbuild.

## Release automation

- Pushing a version bump to `main` triggers `.github/workflows/release.yml`: it rebuilds `client.js`, runs `check` and the full test suite, and publishes to npm only when that exact `package.json` version is not already on the registry. The workflow then waits for the registry and verifies the npm `latest` tag and the versionless awesome-dsh-plugin entry. That market-presence step only verifies the entry exists, not that the DSH market catalog version is current.
- npm authentication uses OIDC trusted publishing (no `NPM_TOKEN` secret): trusted publisher `github` for `RayW999/dsh-my-prompt`, workflow file `release.yml`, permissions `createPackage` and `createStagedPackage`. Do not replace this with a long-lived token.
- **Every release follows `docs/RELEASE_RUNBOOK.md`.** Before publishing: update `package.json` + `package-lock.json`, `CHANGELOG.md`, both README status/install pins, `docs/DETAIL.md`, `docs/RELEASE_CHECKLIST.md`, ROADMAP and the current-version guard in `AGENTS.md` / `docs/NIGHTLY_WORKFLOW.md`; run `npm run build`, `npm run check` and the full test suite; commit and push `main`. Watch the Actions run; never push a version bump without finishing all checks.
- Source propagation: npm is the version source of truth. awesome-dsh-plugin stores a versionless entry (already live) and its **DSH market catalog** (`awesome-dsh-plugin.com/plugins.json` and the `dsh-plugin-catalog` npm package) derives `version` from its own daily upstream npm probe cache; upstream push builds do not re-probe, so market metadata can lag until the next daily probe (or an upstream-admin targeted refresh). After npm publish run `npm run release:status -- --npm-only` for the publish gate, then `npm run release:status` to record actual channel state; only claim the market is updated when `npm run release:status -- --strict` returns 0. Never edit local `~/.dsh` market cache, the versionless awesome YAML, or `dsh-plugin-catalog` by hand. SkillPie PR #8 is closed unmerged and is not an active channel unless a new listing is accepted; if an active SkillPie entry exists it too must match (`--strict` covers it). Record pending upstream refresh with its reason and expected probe in `docs/RELEASE_CHECKLIST.md`; do not say “market updated” from npm success alone.
- Never commit npm or GitHub credentials; never print tokens in replies.

## Nightly upgrade runs

- A daily 02:00 Asia/Shanghai scheduled task advances the roadmap while the user sleeps; follow `docs/NIGHTLY_WORKFLOW.md` for the closed test/review/handoff chain.
- One smallest coherent `0.5` slice per night, in roadmap order; `0.6` is research-only until the user approves implementation. Never build the cancelled "fill composer / send to session" feature.
- **Nightly runs must not release**: never bump `package.json` / lockfile version, tag, `npm login`, `npm publish`, or edit npm/awesome/SkillPie market listings. A version bump on `main` triggers auto-publishing. Commit without version bump, push, verify CI `Release` is green and skipped publishing (npm `latest` stays `0.5.0`), and leave release to the user after morning testing.
- Nightly runs must pass `npm run build`, `npm run check`, `npm test`, relevant synthetic-data UI smoke when UI changes, an independent read-only review subagent (or documented adversarial self-review fallback), CI success, and a `local/nightly/YYYY-MM-DD.md` handoff report before reporting done.
