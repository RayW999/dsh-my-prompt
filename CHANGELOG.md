# Changelog

All notable changes to this project are documented here.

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
