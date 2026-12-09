# Translation status

Baseline generated 2026-12-09. Core interface strings are in `messages/{mr,hi,en}.json` under `common`. Additional page copy is translated by the locale-aware static phrase catalog in `src/i18n/locale.tsx`.

| Locale | Keys | Status | Reviewer | Review date |
|---|---:|---|---|---|
| Marathi (`mr`) | 72 | Needs-native-review | None | Not reviewed |
| Hindi (`hi`) | 72 | Needs-native-review | None | Not reviewed |
| English (`en`) | 72 | Draft source copy; readability review pending | None | Not reviewed |

The 72-key JSON dictionary covers shared labels and data controls. The phrase catalog now covers the static visible copy across the public pages, farmer flows, expert workspace, administration views, and the Mandi and fertilizer pages. `PageHead`, tags, metrics, and table text also use the active locale for mapped values. Unmapped strings and some data-derived labels can still fall back to English. No translation is marked reviewed.

Playwright coverage switches locale in place and checks translated headings across the setup, results, calendar, weather, expert, settings, Mandi, and fertilizer screens. Static JSX copy is wrapped for catalog lookup; the remaining unwrapped English text is limited to the PikNirnay brand and a short connective fragment. Translation quality still needs Marathi and Hindi native-speaker review, and dynamic data, form hints, and accessibility labels need continued page-by-page QA. These translations are drafts and have not been reviewed by an agronomist or native-language reviewer.
