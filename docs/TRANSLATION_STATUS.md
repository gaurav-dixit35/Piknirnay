# Translation status

Baseline generated 2026-12-09. Existing core interface strings were extracted into `messages/{mr,hi,en}.json` under `common`.

| Locale | Keys | Status | Reviewer | Review date |
|---|---:|---|---|---|
| Marathi (`mr`) | 72 | Needs-native-review | None | Not reviewed |
| Hindi (`hi`) | 72 | Needs-native-review | None | Not reviewed |
| English (`en`) | 72 | Draft source copy; readability review pending | None | Not reviewed |

This covers only extracted dictionary strings. Many user-visible strings remain hard-coded in `src/App.tsx`; localization is incomplete. No translation is marked reviewed.

The shared navigation, fertilizer title and Mandi controls are smoke-tested while switching `mr`, `hi`, and `en` in place. This does not imply full-screen translation. The PWA offline/online banner, demo disclosure/notification messages, Mandi controls, and advice-abstention message have localized copy; many dashboard, advisory explanation, expert, admin and public strings still appear in English when another locale is selected. All added translations are drafts. A complete string inventory, native review, and page-by-page locale QA remain necessary.
