# Interactive Control Audit

Audit basis: `src/App.tsx` and connected screen components. Status describes the current demo behavior, not intended production behavior.

| Screen | Element | Expected behavior | Actual behavior | Status | Fix |
|---|---|---|---|---|---|
| Global | Sidebar links and mobile menu | Navigate and remain usable on mobile | React Router links; drawer opens/closes | PARTIAL | Add global back/help, localization, test IDs, keyboard tests |
| Global | Language selectors | Switch all screen text and persist | Changes `lang`; only dictionary-backed strings update | PARTIAL | Extract all strings and persist locale safely |
| Global | Notifications / demo info | Show relevant alert and data explanation | Dialogs open; they state the demo has no live notifications and explain sample figures | PARTIAL | Connect a real notification source only if the product plan adds one; translate remaining screen copy |
| Weather | Location label | Choose location for local weather | The nonfunctional selector was removed; Baramati is labelled as a sample location | PARTIAL | Add a real place picker only with a supported location catalog and weather adapter |
| Public | Try demo / continue guest | Enter guest flow with limited saving | Redirects to local dashboard; no consent/sign-in | STUB | Add consent and explicit guest behavior |
| S1 | Language choices | Audio sample, persist, switch UI | Three choices navigate to welcome; no audio | PARTIAL | Add audio, coverage and persistence test |
| S2 | Consent controls | Separate essential/location/research consent | No controls or consent logging | MISSING | Build consent step and versioned log |
| S3 | OTP / guest | Request/verify OTP or enter guest mode | No OTP; guest route redirect | MISSING | Backend identity and rate limits |
| S4 | Profile fields / save | Save farm inputs, unit conversion | Validated and saved through Zod/Dexie facade plus current localStorage flow; load restores IndexedDB profile | PARTIAL | Add pictures, village search/GPS, offline edge-state tests |
| S5 | Season/risk choices | Choose season/risk and continue | State changes; Continue adds sample ID and navigates | PARTIAL | Auto-detect, correct mappings, profile-driven inputs |
| S6 | Crop select hearts / Why / Compare | Select up to two; explain or compare | Example cards remain selectable; facade now returns an explicit abstention and UI says farm-specific recommendations are unavailable | PARTIAL | Connect only after reviewed crop rules and licensed local data exist; replace static explanations |
| S7 | Crop chips / back | Compare any two candidates | Local list selection works | PARTIAL | Correct empty/invalid selection and API data |
| S8 | Why this | Show computed reasons/provenance/counterfactuals | Static text and fixed profile values | STUB/FAKE | Use vetted templates and engine outputs |
| S9 | Week/calendar/weather link | Show recommendation timing and weather | Static season weeks; direct `location.href` | STUB/FAKE | Engine/API dates, accessible route navigation, forecasts |
| S10 | Crop/market/period filters | Filter data and URL | Local facade returns dated DEMO DATA for soybean/Pune only; unsupported filters show empty state; filters update URL and IndexedDB | PARTIAL/STUB | Replace with licensed snapshots, add stale/offline and full filter matrix |
| S11 | Expert form | Create case and track status | Local draft with idempotency key saved via Dexie; no server dispatch | PARTIAL | Add call/share options, retry queue, explicit local-only status |
| S12 | Open shortlist | Reopen saved season advice | Navigates to current generic results | PARTIAL | Persist full advice snapshot and collect opt-in outcome |
| S13 | Language/accessibility toggles | Persist text/audio/accessibility choices | Language and voice/text preferences persist; larger text applies globally and voice setting controls read-aloud buttons | PARTIAL | Extract all visible text; add delete/export/high contrast/reduced motion and verify with users |
| A1 | Admin tabs/search/filter/add/detail | Inspect and manage persisted system data | Tabs route; tables illustrative; add/detail only open modal | STUB/FAKE | Role-protected API-backed management and audit |
| A1 | Admin period selector | Filter chart interval | Filters the six-week illustrative chart for 7-day, 30-day and season views | PARTIAL | Replace illustrative series with authorized, sourced data if available |
| A2 | Expert filter/review/status/reply | Secure case review, log changes, reply to farmer | Local filters/status/reply; no role enforcement or delivery | PARTIAL/STUB | Role auth, API, audit log, persisted review history |
| Fertilizer | Entry/search/topic/expert links | Knowledge-only sourced education | Local sourced draft topics, search/category selection, browser speech where available, local expert route; no quantities | PARTIAL | Keep draft labels, validate sources/translations with experts, add screen reader/keyboard review |
| PWA | Browser install/offline | Installable shell with useful offline state | Manifest, PNG/SVG placeholder icons, production SW registration, shell cache/navigation fallback, localized offline/online banner and install prompt | PARTIAL | Verify actual production install/offline on target devices; add saved-advice offline behavior and test after deployment |

Season planning entry point: dashboard “Get crop advice” navigates to `/farmer/advisory/setup`; this screen has Kharif/Rabi and risk options and proceeds to results. The sowing calendar is a separate sidebar/promo link. Thus an entry exists, but it is not the specified integrated “Plan my season” S5→S6→S9 flow.

## API/data-chain result

Profile save/restore, expert-case creation/restore, and the Mandi chart now call the typed local facade. No remote API is called. The TypeScript engine is still not invoked by screen flows. Demo disclosure and notification controls now explain their local status. The admin interval filters its static illustrative series; it is still not integrated with persisted records. The Mandi chart reads `src/data/prices/sample.ts` via `getPrices`, and shows the source/date/demo marker. Other dashboard arrays remain static. The season flow still uses demo catalogue results, not a validated engine.
