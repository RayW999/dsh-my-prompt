# Nightly upgrade workflow

> **Status: cancelled on 2026-12-27 by the user.** The daily 02:00 `dsh-my-prompt`
> scheduled task was deleted. This document is kept only as historical reference
> for how the former nightly runs worked; do not recreate the task or run the
> nightly slice loop. Current, value-first priorities are in `ROADMAP.md`
> ("当前计划").

This is the operating protocol for the daily 02:00 (Asia/Shanghai) autonomous
maintenance run. The user sleeps while the work happens and tests/handles the
release after waking.

## Boundary

- Work in `C:\Users\Ray\Documents\deepseek-harness\default-workspace\dsh-my-prompt`.
- **No release actions at night**: do not run `npm publish`, `npm login`, bump
  `package.json` / `package-lock.json` version, tag a release, or update npm /
  awesome / SkillPie listings. A version bump pushed to `main` triggers the
  automatic trusted-publishing workflow. Keep the published `0.5.0` version
  unchanged; the user will decide and release after testing.
- Keep the product contract in `AGENTS.md`: session logs are read-only, data is
  local and owner-only, no background network/model calls, and no credentials or
  real prompt data in commits or tests.
- Never create or edit scheduled tasks from inside the nightly run.

## Select one slice

Read `AGENTS.md`, `ROADMAP.md`, `docs/DETAIL.md`, `docs/RELEASE_CHECKLIST.md`,
`CHANGELOG.md`, recent commits and `local/nightly/*.md` first. If the worktree
has unrelated uncommitted user changes, stop and report instead of overwriting.

Take **one smallest coherent, independently acceptable slice** from the first
unfinished `0.5` item, in this order:

1. Query syntax: `-word` exclusion, `tag:xxx`, session/time-range filters.
2. Search scope: text / notes / tags / all.
3. Duplicate-prompt folded view with every occurrence kept.
4. Batch selection: favorite, tag, copy, export.
5. Copy all prompts in one session or the whole filtered result, with count.
6. First-index progress, incremental background indexing, large-history
   performance (measure before optimizing; finish after basic 0.5 features).
7. Precise history jump: investigate DSH support for locating/highlighting a
   saved `seq`, then implement only on a stable public hook.

If an item is larger than one night, finish a coherent sub-slice and record the
remaining sub-slices for the next run. Do not start `0.6` implementation without
user approval; at most write a research note after `0.5` is complete. The
cancelled "fill composer / send to session" feature must not be built.

## Closed verification chain

Every slice must complete all gates before it is reported as done:

1. **Spec**: write/confirm acceptance criteria from `ROADMAP.md` and
   `docs/DETAIL.md`; identify pure host functions, routes, client surfaces,
   i18n keys, and regression cases.
2. **Implement**: host pure function -> route/integration -> client/i18n ->
   docs. Keep storage additions additive (`dsh_my_prompt` version 1 unless a
   real incompatible change is explicitly designed). Add unit tests for normal
   and boundary behavior and HTTP integration tests for new APIs/filters.
   Update both `zh` and `en` locales and rebuild `client.js` whenever client
   source changes.
3. **Automated gate**:
   - `npm run build`
   - `npm run check`
   - `npm test` (or `node --test --test-isolation=none tests/*.test.mjs` when the
     Windows sandbox hits `spawn EPERM`)
   All must pass. Never report partial/red results as done.
4. **Interaction gate**: if UI changed, add/update a smoke case in
   `local/screenshot-harness/` using synthetic data, rebuild the harness and
   run the relevant smoke script(s). If browser verification cannot run, mark
   it explicitly as unverified and do not claim completion.
5. **Independent review gate**: after implementation, spawn a fresh read-only
   review subagent on the diff plus acceptance criteria. Reviewer checks
   correctness, regressions, data/privacy boundaries, no-publish rule, test
   gaps, and docs. Fix every high-severity finding and rerun all automated
   gates. Record reviewer findings and resolutions in the nightly report. If
   subagents are unavailable, do an adversarial second-pass self-review and
   record that limitation.
6. **Commit gate**: confirm only task files changed, `package.json` version is
   unchanged and release workflow is untouched. Update `ROADMAP.md` progress,
   `CHANGELOG.md` under `[Unreleased]`, and `docs/DETAIL.md`/tests as needed.
   Do not update README install/version claims. Commit with
   `nightly: <slice summary>` and push `main`.
7. **CI gate**: watch the triggered GitHub Actions `Release` run. It must be
   `success` and must not publish (npm `latest` must remain `0.5.0`). If it
   fails, fix and rerun; if unresolvable, revert only your own commit, keep the
   tree clean, and report. Never bypass checks.
8. **Handoff report**: write `local/nightly/YYYY-MM-DD.md` with slice and
   acceptance checklist, files, commands/results, review verdict, CI link, npm
   version check, morning test steps, known gaps, and next-night suggestion.
   Final reply: what shipped (commit), what passed, how the user can test it,
   and what remains. If blocked, say the exact blocker; do not claim success.

## Morning user gate

The user tests in the live workspace/DSH, reports failures or approves, then
explicitly decides when to bump/release. Nightly runs never cross that gate.
