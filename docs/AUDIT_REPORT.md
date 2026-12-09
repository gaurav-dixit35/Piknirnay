# Phase 0 Repository Audit

Audit date: 2026-12-09. Scope: repository source, configuration, documentation, and supplied PikNirnay master specification. Read-only audit; no source files changed for this report.

## Repository tree (excluding dependencies and build output)

```text
.
├── docs/
│   ├── DEMO_DATA.md
│   ├── FEATURES.md
│   ├── FUTURE_DEVELOPMENT.md
│   ├── PROJECT_OVERVIEW.md
│   └── ROUTES.md
├── src/
│   ├── data/crops.ts
│   ├── i18n/translations.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json / package-lock.json
├── README.md
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Stack and command results

| Area | Finding |
|---|---|
| Frontend | React 18.3.1, TypeScript ~5.7.2, Vite 6.x, React Router 6.28.1 |
| Charts | Recharts 2.15.0 |
| Backend / database | None found |
| Test / lint / CI | No test or lint scripts, test framework, lint config, or CI workflow found |
| PWA | No manifest or service worker found |
| Environment | No `import.meta.env`, `process.env`, or `VITE_` references found; no `.env.example` |

Commands run:

| Command | Result |
|---|---|
| `npm install` | PASS, exit 0; up to date; npm reported 3 vulnerabilities (1 moderate, 2 high) |
| `npm run build` | PASS, exit 0; TypeScript and Vite build succeed. Vite warns about a >500 KB minified JS chunk; JS gzip 189.34 KB, CSS gzip 11.86 KB |
| `npm run lint` | FAIL, exit 1; missing `lint` script |
| `npm test` | FAIL, exit 1; missing `test` script |
| `npm run dev -- --host 127.0.0.1` | PASS startup; Vite 6.4.6 ready at localhost:5173; process stopped cleanly by Ctrl+C (shell reports exit 1 on interrupt) |

The npm install/build exposed Vite 6.4.6 from the current lockfile. No secrets or environment variables were found. No `.env.example` is warranted until a service introduces configuration.

## Screen and feature audit

Legend: DONE = functional and backed by the intended source; PARTIAL = some interface/interaction exists; STUB/FAKE = interface exists but uses hard-coded demonstration data; MISSING = absent; BROKEN = present but demonstrably fails. “Partial/stub” is deliberately used where the prompt's single status cannot express both aspects.

| Item | Status | Evidence |
|---|---|---|
| S1 Language | PARTIAL | `/language` selection and persisted `pn-lang` in `src/App.tsx`; no audio sample, URL locale, or consent flow |
| S2 Welcome and consent | PARTIAL | `/welcome` has copy and guest link; no consent choices or consent log |
| S3 Sign-in OTP/guest | STUB/FAKE | `/demo-access` redirects to dashboard; no identity or OTP |
| S4 My farm | PARTIAL | `FarmProfile` form and acre/guntha conversion in `src/App.tsx`; no village search/GPS, pictures, IndexedDB or sync |
| S5 Season and risk | PARTIAL | `Setup` has Kharif/Rabi and three risk options; static profile text, no auto-detection or λ mapping |
| S6 Results | STUB/FAKE | `Results`/`CropCard` use static `src/data/crops.ts`; no computed ranking, P10/P50/P90, source dates, audio, abstention |
| S7 Compare | STUB/FAKE | Static crop comparison in `Compare`; only two selected entries; local state |
| S8 Why this | STUB/FAKE | Static reasons/counterfactual text in `Why`; fixed profile and provenance label |
| S9 Sowing calendar | STUB/FAKE | Static week arrays in `Calendar`; no weather/MAI source |
| S10 Mandi | STUB/FAKE | Static `priceData` in `Mandi`; filters change labels/period, not API data |
| S11 Ask expert | PARTIAL | `Expert` creates localStorage sample cases; no call, voice note, server, human dispatch or offline queue |
| S12 My seasons | PARTIAL | `History` lists local advisory IDs; no outcome capture |
| S13 Help/settings | PARTIAL | Language and ephemeral toggles exist; no global help, delete/export, persistent accessibility settings |
| A1 Admin | STUB/FAKE | Admin dashboard and tables use literal totals/arrays in `AdminOverview` and `Admin` |
| A2 Expert panel | PARTIAL/STUB | Case status/reply edits local state; no role protection, real case service, audit/change log |
| Fertilizer knowledge | MISSING | No view, content, API, assets, or source data |
| Day/Night/Auto theme | MISSING | Only light CSS in `src/styles.css`; no theme state |
| Charts | STUB/FAKE | Recharts line/bar charts fed static arrays; period/crop/market controls do not request/filter actual observations |

## Functional and non-functional requirements

The supplied specification excerpt does not define identifiers `FR-01`–`FR-20` or `NFR-01`–`NFR-12`; do not invent their meanings. Feature expectations stated in the master prompt are audited above and in the matrix below. The master specification itself labels results as unmeasured targets.

| Requirement group | Status | Evidence |
|---|---|---|
| FR-01–FR-20 | MISSING definition | No numbered FR catalogue in the supplied spec text/repository |
| NFR-01–NFR-12 | MISSING definition | No numbered NFR catalogue in the supplied spec text/repository |
| Backend endpoints/auth/RLS/audit | MISSING | No backend or API code |
| Database/tables/migrations/seeds | MISSING | No DB or migration files |
| PWA manifest/SW/offline/sync/install | MISSING | No manifest/service worker; README confirms offline features disconnected |
| Data pipelines/snapshots/freshness | MISSING | No ingestion code; admin source register is illustrative |
| Unit/golden/API/e2e/a11y/Lighthouse tests | MISSING | No test tooling/config or test files |
| M1 validation, M2 fuzzy suitability, M3 sowing, M4 yield | MISSING | No engine; crop fields are static |
| M5 R0/R1/R2/R3 price ranges | STUB/FAKE | Static sample arrays only |
| M6 costs, M7 Monte Carlo/risk | STUB/FAKE | Static crop fields and display arithmetic; no simulation |
| M8 ML ranking | MISSING | No model/training data |
| M9 confidence/abstention | STUB/FAKE | Static confidence strings; no thresholds/abstention |
| M10 explanations/counterfactuals | STUB/FAKE | Literal reasons and hypothetical text |
| M11 voice | MISSING | No speech/audio integration |
| M12 governance | MISSING | No audit/governance service |
| Internationalization | PARTIAL | Three dictionaries in `src/i18n/translations.ts`; many untranslated literals in `src/App.tsx`; no automated coverage checker |
| Assets | PARTIAL | Emoji and Lucide icons only; no local crop/soil/water photo or audio assets and no asset manifest |

## Data flow / connection trace

All farmer screens render directly from React props/state, static `crops`/literal arrays, and `localStorage`. There is no API client, endpoint, service layer, database, or offline cache to trace. Therefore every screen-to-API-to-engine/DB chain is **MISSING after UI/handler**. Local handlers that do exist: season/risk state and route navigation (`Setup`); compare selection (`CropCard`, `Compare`); profile save (`FarmProfile`); local question creation (`Expert`); local response/status edits (`ExpertDesk`); local settings toggles (`SettingsPage`). These handlers do not call remote services. Unused or superficial controls include dashboard notification, demo info buttons, weather location control, mandi period/crop/market controls, admin overview period selector, and add-crop/detail actions that open informational modals without persisting changes.

## Charts and interactive data

`src/App.tsx` imports Recharts. `Mandi` renders a Recharts `LineChart` from hard-coded `priceData`; its period filters slice a static array, while crop/market only alter labels. `AdminOverview` renders a Recharts `BarChart` from a hard-coded chart array; period selection does not affect data. The crop distribution graphic is CSS width bars from hard-coded percentages. No chart has API provenance, refresh, stale/offline behavior, audio takeaway, table alternative, server filters, or tests.

## Localization and accessibility/assets

Locale dictionaries define keys in English, Marathi, and Hindi, but screen coverage cannot be expressed as a truthful percentage without first enumerating extracted UI strings: most strings are inline in `src/App.tsx`, so they are not dictionary keys. Many explanatory/admin/public strings remain English under Marathi/Hindi selection. No reviewed-translation metadata exists; native review status is unknown. No audio/image files exist under source tree. Crop art is emoji/CSS; icons are Lucide. Fonts are remotely loaded from Google Fonts in `index.html`, including Noto Sans Devanagari but no local subset/preload. No dedicated soil/water/risk/crop assets, app icons, splash screens, locale alt-text catalogue, or asset manifest. No automated contrast, tap target, axe, or keyboard audit exists.

## Backlog

### P0 blockers

1. Preserve demo safety labeling; static figures must never be presented as live advice.
2. Define backend/API and data provenance contracts before connecting recommendation UI.
3. Establish schema, migration, configuration, secrets policy, and CI baseline.
4. Add tests and lint/type checks; current lint/test commands do not exist.

### P1 core

5. Implement a typed API client and backend contract; choose deployment/database based on approved architecture.
6. Implement M1–M7, M9–M11 behind reproducible data snapshots and expert-review gates.
7. Implement S1–S13/API-backed states, consent/privacy, auth/guest flow, expert handoff, offline behavior.
8. Complete trilingual message coverage and auditable translation review status.
9. Replace sample charts with data-backed, provenance-aware charts and functional filters.

### P2 polish

10. Day/Night/Auto, high contrast, responsive accessibility, audio and low-literacy asset sets.
11. Fertilizer knowledge-only section; no dosage calculations, with sourced content and draft labels.
12. Performance chunking, Lighthouse/axe, visual regression, and operational dashboards.

## Risks

- Pilot district/taluka and final crop list remain undecided in the specification.
- Data licences/access and expert review are not established; real recommendation numbers cannot yet be produced.
- Current demo profile and figures are not safe for operational farming decisions.
- Current app is a single large `src/App.tsx` module with substantial English literals and a large initial JS bundle.
- The npm audit reported 3 vulnerabilities (1 moderate, 2 high); detailed remediation was not attempted during audit.
- Supplied prompt references FR/NFR identifiers and detailed spec sections not included in the repository or pasted specification, so those must be supplied or mapped before claiming full conformance.

## Proposed work order for Phases 1–7

1. **Foundation:** backend skeleton, configuration, typed API boundary, schema/migration strategy, CI, logging/privacy baseline, architecture/API docs. No production recommendation data until provenance is available.
2. **Internationalization:** extract strings, locale routing/messages, completeness and reviewed-status tooling.
3. **Theme and accessibility system:** semantic tokens, Day/Night/Auto, contrast and component baselines.
4. **Buttons and end-to-end flows:** route/control inventory, API-connected states, Playwright and axe.
5. **Engine:** M1–M7, M9–M11 with provenance and pending expert review; defer M8/R2/R3 as specified.
6. **Charts and pipelines:** snapshots and source freshness before API-backed charts/filters.
7. **Assets, fertilizer and release quality:** placeholders with manifest, knowledge-only fertilizer content, offline support, performance and docs.

The later Vercel addendum supersedes the Python scaffold. The current foundation adds a Next.js App Router wrapper, Zod schemas, Dexie stores, and local facade; it has not rewired screens. The earlier Python scaffold is retained intact under `legacy/python-foundation/` and is not active. All farmer-facing flows remain demo-only. District and crop choices are intentionally not guessed.

## Follow-up full phase audit (2026-12-09)

This follow-up traces the current implementation after phases 1–7 slices. It supersedes baseline status claims above where later work changed the code.

### Connections and boundaries checked

| Path | Current connection | Result / limit |
|---|---|---|
| Next App Router → legacy route UI | `app/[[...path]]/page.tsx` loads the React Router app client-only | Works in production build and Chromium flow tests; app experience remains a large separately loaded client bundle |
| Farm profile UI → facade → Dexie | `saveFarm` / `getLocalProfile` with Zod | Local device only; UI also retains separate localStorage state |
| Expert form → facade → Dexie | Case create/list with idempotency key | Local drafts only; no queue delivery, API, staff inbox or real status changes |
| Mandi filters → URL + facade → local snapshot | One soybean/Pune demo snapshot; unsupported queries empty | Works in E2E; no live source, filter freshness, true historical data or server query |
| Advisory UI → engine / worker | No call path | `getAdvice` is intentionally not implemented; worker entry is not instantiated; UI still shows static crop examples |
| Fertilizer UI → facade → local topic data | Sourced draft articles in three locales | No quantities; translations/content unreviewed; expert link is local navigation |
| Theme control → cookie/localStorage/Dexie | Applies day/night/auto and follows OS preference | Theme metadata now updates; broad component coverage and preference restoration from Dexie are incomplete |
| PWA registration → public service worker | Production-only registration; static cache and navigation fallback | Public assets serve in production; deployed device install/offline lifecycle not verified; no cached saved advice |
| Python scaffold → deployed application | No imports/calls; isolated under `legacy/python-foundation/` | Correct for supplied Vercel addendum; preserve as history, not a Vercel runtime |

### Issues found and addressed in this pass

- The added fertilizer quantity assertion contained a malformed regex that prevented the unit test module from parsing. Corrected it and reran all checks successfully.
- Next.js warned that `themeColor` was exported through `metadata`. Moved it to the supported `viewport` export; production build is clean of that warning.
- Re-traced the theme selector and found its locale read did not match the legacy UI's JSON-encoded localStorage value or react to same-tab language changes. Added locale synchronization and an E2E check for localized labels plus browser theme-color changes.
- Corrected the offline fallback copy: it no longer implies the app shell is available offline when the service worker only guarantees a fallback document and runtime-cached static resources.
- An initial concurrent build and Playwright run shared `.next` and caused a transient `/_document` page-not-found during build collection. Reran the production build after E2E completed; the isolated build passed. Keep build and dev-server E2E jobs serialized in this environment.
- Verified the production server responds 200 for `/`, manifest, service worker, offline fallback and both manifest icons. This is an HTTP resource smoke check, not browser offline/install validation.

### Final verification for this pass

| Check | Result |
|---|---|
| `npm run test` | PASS — 10 tests |
| `npm run test:e2e` | PASS — 5 Chromium tests |
| `npm run i18n:check` | PASS — 47 non-empty keys in mr/hi/en |
| `npx tsc --noEmit` | PASS |
| `npm run build` (serialized, production) | PASS — Next 14.2.35; app route first-load metric 88.9 KB (legacy app chunk is separate) |
| Production endpoint smoke checks | PASS — 200 for shell, manifest, worker, offline page and two SVG icons |
| `npm run lint` | NOT AVAILABLE — no lint script/config |
| `npm audit` | 5 findings: 1 moderate, 3 high, 1 critical; Next, postcss, react-router, react-router-dom and zod reported. No dependency upgrades applied in this pass. |

### Remaining blockers / difficulties

1. Do not present the recommendation engine as connected: UI-to-advice is a broken/incomplete product path by design until crop rules, distributions, source data and expert review exist.
2. No live weather/market source, licensed price/yield data, backend/auth or real expert dispatch is configured. These are missing external contracts/credentials, not failed network connections.
3. The browser app is not fully facade-only: localStorage writes/state remain across the legacy UI; theme only writes to IndexedDB and does not read preference from it.
4. PWA support is a starter shell: SVG placeholders may not satisfy all install surfaces; no install prompt, localized offline page, saved advice caching, online/offline device run, or deployment preview has been verified.
5. Screen localization is partial despite 47-key parity; many legacy strings remain inline English. Fertilizer translations and scientific explanations are explicitly drafts.
6. Cross-browser, mobile widths, accessibility/contrast, keyboard/screen-reader, axe, Lighthouse, load-budget measurement including the deferred client bundle, and browser storage failure cases remain untested.
7. npm audit findings remain unresolved; package remediation needs version compatibility and regression review.

### Local Phase 7 and whole-app smoke follow-up (2026-12-09)

| Check | Result |
|---|---|
| `npm run build` | PASS — Next.js production build completes |
| `npm run test` | PASS — 10 unit tests |
| `npm run test:e2e` | PASS — 6 Chromium tests, including axe on representative routes/themes/locales |
| `npm run test:smoke` | PASS — 5 production-browser tests: 28 direct routes, shared locale labels, 25 responsive route/width checks, service-worker offline fallback/banner, synthetic install prompt |
| `npm run typecheck` | PASS |
| `npm run i18n:check` | PASS — 47 dictionary keys per locale; this only checks extracted keys and values |
| `npm run lint` | Exit 0, 292 warnings remain; primarily legacy explicit `any` and CSS specificity/`!important` warnings |
| Local Lighthouse | Desktop performance 1.00, mobile performance 0.93, desktop accessibility 1.00; about 95 KiB unused JavaScript reported |
| `npm audit` | 5 findings remain (1 moderate, 3 high, 1 critical) |

The production smoke run caught and fixed a 360px horizontal overflow on `/admin/dashboard`. Axe checks caught and led to fixes for missing accessible names, button types, contrast and modal/table interaction semantics. The tests are Chromium/local-production checks; there is no deployed preview or actual Android/iOS install/offline result.

The locale test covers shared navigation labels, document language, localized demo/offline messages, fertilizer title, and Mandi controls. It does not demonstrate complete translation. Large parts of the app remain hard-coded English; the 72 extracted Marathi/Hindi values and fertilizer text have no native-speaker review. The advice screen calls the facade and receives an explicit abstention, but it does not run the suitability/risk engine; a worker client wrapper is unit-tested with a fake worker but is not instantiated by the UI. Market/weather data are not live, expert cases are local drafts, and auth/role protection is absent. These are incomplete product/data flows, not verified network failures. Phase 8 and release sign-off remain pending.

### Additional local cleanup (2026-12-09)

- Corrected misleading advisory copy that implied crop rankings were personalized, made the admin period selector filter its sample series, added clear demo-data and empty-notification dialogs, and removed two nonfunctional affordances (Add crop and weather-location selection).
- Accessibility settings now persist across reloads; larger text applies globally, and the voice preference gates read-aloud actions.
- Fixed the fertilizer page locale listener to parse the app's stored locale format and react to same-tab language changes. Smoke coverage now checks the fertilizer page in all three locales.
- Removed unused environment-variable placeholders that were not wired to an integration; README now says the current demo consumes no env vars.
- Upgraded to Next.js 15.5.29, React Router 7.18.7, Zod 4.6.7 and PostCSS 8.5.34. `npm audit` now reports zero vulnerabilities.
- The advice facade now returns a typed abstention until vetted agronomy rules and local sources exist; the result screen renders that status in the selected locale. A worker client wrapper is tested with an injected fake worker; the UI does not use it for advice.
- Mandi controls and the not-available advice message are translated in mr/hi/en. Added keyboard-driven flows for season selection, advice continuation, Mandi filtering and reset.
- Latest checks: production build PASS, 12 unit tests PASS, 5 targeted Playwright flows PASS, 7 production smoke tests PASS, typecheck/i18n parity PASS (72 keys), and `npm audit` reports 0 vulnerabilities. Biome exits 0 with 292 warnings.
