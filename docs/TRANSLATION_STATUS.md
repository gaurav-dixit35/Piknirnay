# Translation status

Baseline generated 2026-12-09. Existing core interface strings were extracted into `messages/{mr,hi,en}.json` under `common`.

| Locale | Keys | Status | Reviewer | Review date |
|---|---:|---|---|---|
| Marathi (`mr`) | 50 | Needs-native-review | None | Not reviewed |
| Hindi (`hi`) | 50 | Needs-native-review | None | Not reviewed |
| English (`en`) | 50 | Draft source copy; readability review pending | None | Not reviewed |

This covers only extracted dictionary strings. Many user-visible strings remain hard-coded in `src/App.tsx`; localization is incomplete. No translation is marked reviewed.

The shared navigation locale smoke check verifies the selected label set and document `lang` value for `mr`, `hi`, and `en`; fertilizer’s title now updates when the language is changed in place. It does not imply full-screen translation. The PWA offline/online banner and demo disclosure/notification messages have localized copy; many dashboard, advisory, Mandi, expert, admin and explanatory strings still appear in English when another locale is selected. Fertilizer content is draft translation. A complete string inventory, extraction, native review, and page-by-page locale QA remain necessary.
