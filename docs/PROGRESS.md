# Work Progress

## Phase 0 — Audit

- Added `docs/AUDIT_REPORT.md` with repository tree, stack, command results, feature inventory, gaps, risks, backlog, and proposed order.
- Added `docs/BUTTON_AUDIT.md` from the current React routes and controls.
- No source code was changed before these audit documents were written.
- Baseline: npm install/build pass; lint and test scripts absent; Vite dev server starts; no backend existed.
- Human inputs still needed later: pilot district/taluka, final crop list, licensed data sources, agronomist/native-language review.

## Phase 1 — Foundation (initial slice)

- Added FastAPI service foundation with CORS allowlist configuration, `/healthz`, `/api/v1`, and generated OpenAPI docs.
- Added backend environment template, dependency pins, isolated Python virtual environment ignore, quick-start docs, and architecture/API notes.
- Frontend is deliberately not connected. No database, auth, migrations, data ingestion, recommendation or expert endpoints exist yet.
- Verification: `py -m venv .venv` PASS; `py -m pip install -r requirements.txt` PASS; `py -m pytest -q` PASS (3 passed); `npm run build` PASS (large-chunk warning remains); Uvicorn startup PASS; `GET /healthz` and `GET /api/v1` returned HTTP 200. Server stopped after check.
- Blocked/needs human: choose persistence/deployment target before production DB migrations; no secrets/API credentials or data licence supplied.

## Earlier i18n groundwork

- Extracted the existing 43 core navigation/action messages into `messages/mr.json`, `messages/hi.json`, and `messages/en.json`, namespaced under `common`.
- Kept existing components compatible through `src/i18n/translations.ts`; wholesale JSX string extraction, locale-prefixed routes, persistent settings, audio, ICU formatting, and native review tracking remain outstanding.
- Added `npm run i18n:check` to compare key sets and non-empty values across locales.
- Marathi/Hindi strings require native-speaker review; English readability review is also pending. Nothing is marked reviewed.
- Verification at that point: `npm run i18n:check` PASS (43 shared keys); `npm run build` PASS (large-chunk warning remained).

## Vercel addendum applied

- The user supplied a Vercel-only addendum that overrides the earlier Python/Postgres architecture and changes the phase order. It is recorded in `docs/SPEC_DELTAS.md`.
- The prior i18n extraction happened before the addendum changed phase order; dictionaries and parity check were retained as groundwork.

## Phase 1 — Vercel local foundation (initial implementation)

- Added Next.js App Router shell while hosting the existing React Router experience in a catch-all client page so current routes continue to function.
- Added Zod schemas, Dexie/IndexedDB stores, and `src/lib/api/` local facade. Missing advice explicitly errors; missing weather/prices produce honest empty results.
- Configured Vercel region `bom1`, baseline headers, root environment template, and architecture/API/spec-delta documentation.
- No UI has been rewired to the facade yet. No worker/engine, service worker, proxy routes, remote data, auth, or role sessions are implemented.
- Added Vitest schema checks for land and pH validation. Verification: `npm run test` PASS (2 tests); `npm run i18n:check` PASS (43 shared keys); `npm run build` PASS under Next.js 14.2.35. Generated route first-load JS was 222 KB (above 200 KB target); code splitting remains required. Current `npm audit` after Next/Dexie/Vitest install reports 5 vulnerabilities (1 moderate, 3 high, 1 critical); remediation not attempted.
- Python scaffold has been moved to `legacy/python-foundation/`, outside the active app. No Python logic was ported and no backend runtime is part of deployment.

## Phase 2 — TypeScript engine (initial primitives)

- Added pure validation, trapezoidal membership, hard-constraint suitability scoring, seeded Mulberry32/normal sampling, generic Monte Carlo simulation, and confidence/abstention primitives in `src/engine/`.
- Added a Web Worker entry for simulation and 30 generated structural regression inputs in `src/engine/__tests__/golden/scenarios.ts`; each is marked pending expert review. They are not agronomic golden answers.
- Added engine unit tests and a model card. Crop rules and input distributions are caller supplied; there are no agronomist-approved rules or licensed farm data, so this engine is not connected to advice UI.
- Verification: `npm run test` PASS (7 tests, including deterministic 5,000-draw runs across 30 cases); `npm run build` PASS. Main route first-load JS remains 222 KB.

## Phase 3 — i18n and theme (initial slice)

- Added three localized theme labels, bringing locale parity to 46 keys. Existing core locale strings remain machine drafts; the rest of UI is still largely hard-coded.
- Added Day/Night/Auto theme control, cookie/localStorage persistence, Dexie preference write, system preference following, and pre-paint cookie initialization. Added a dark semantic token set and broad dark surface overrides plus reduced-motion CSS.
- Theme control is a global floating control rather than in the shared header. Theme coverage across every CSS component/chart/image is incomplete; color-token migration, high-contrast mode, automated contrast/theme visual checks, and full translation routing are still outstanding.
- Theme labels now track the app's selected language, and browser theme-color metadata follows Day/Night; covered by `e2e/theme.spec.ts`.
- Verification: `npm run i18n:check` PASS (47 shared keys after later fertilizer addition); `npm run test` PASS (10 tests); `npm run test:e2e` PASS (5 Chromium scenarios); `npx tsc --noEmit` PASS; `npm run build` PASS. No axe, Lighthouse, or Vercel preview tests exist yet.

## Phase 4 — Screen wiring and flow tests (initial slice)

- Fixed Next.js SSR integration by dynamically loading the legacy React Router experience client-only; the initial server render crashed because `BrowserRouter` accessed `document`.
- Farm profile save/restore and local expert-case create/restore now use the typed facade and IndexedDB (alongside existing localStorage UI state). Cases remain local drafts; no message is dispatched.
- Added Playwright coverage for landing→guest demo→season→sample results and market chart→table/filter→URL→empty state.
- Verification: `npm run test:e2e` PASS (2 Chromium scenarios); `npm run test` PASS (9 unit tests); `npm run build` PASS. Route first-load JS reported by Next is 88.9 KB after client-only route splitting; the experience is a separately loaded client chunk and must be measured in browser transfer before claiming the 200 KB total budget.
- Remaining: consent/sign-in, all controls, three locale routes, all flow matrix inputs, offline, roles, accessibility, and all-screen button assertions are not covered.

## Phase 5 — Charts and filters (initial slice)

- Mandi price series moved from an inline component array into `src/data/prices/sample.ts`, with explicit snapshot date, source disclaimer, units, and `demo: true` provenance.
- `getPrices` validates query inputs and returns the sample only for soybean/Pune; unsupported combinations return an honest empty list. Mandi filters are URL-backed, saved through the facade, and update the rendered chart/table. The chart has a text takeaway, listen action, table alternative, snapshot/source footer, and DEMO DATA indicator.
- Verification: facade/unit tests and Playwright filter/table scenario pass; build passes.
- Remaining: data is explicitly illustrative, no actual mandi source or stale indicator exists, other charts (especially admin) still use hard-coded arrays, and chart filtering is client-side against a local snapshot rather than server-side.

## Cross-phase audit before Phases 6–7

- Re-traced the app shell, legacy client route, facade, Dexie records, engine, worker entry, locale files, market sample, and prior E2E flows. Existing profile/case/market wiring has no remote connection; the recommendation screen does not call `getAdvice`, and the worker is not instantiated. The UI still keeps substantial duplicate state in `localStorage`.
- Confirmed the old Python scaffold is under `legacy/python-foundation/` and is not part of the Next.js route/build. No Python backend was deleted because the Vercel addendum says preserve/move the scaffold and remove it from active deployment; that is the current state.
- Fixed a malformed fertilizer-dose test regex and moved Next `themeColor` to the supported `viewport` export after the checks exposed these issues.
- Audit limitations remain: no lint script, axe/Lighthouse/contrast run, mobile browser matrix, real device offline install test, licensed live source, Vercel preview, or agronomist/native-language review.

## Phase 6 — Fertilizer knowledge only (initial slice)

- Added a local, typed fertilizer topic catalogue and facade methods for listing, detail, and crop notes. The page offers topic search/category filtering, spoken text where browser speech synthesis exists, sources, and a local expert route.
- Four topics have Marathi/Hindi/English drafts, citations, explicit `reviewed_by: null`, `reviewed_at: null`, and `status: draft`. All content avoids quantities; no dose calculator or fertilizer recommendation was added. Each entry still needs source/content validation and native/agronomist review before use as guidance.
- Added locale key parity check, unit checks for source/locales/no dose-like quantity, and a Playwright screen flow.

## Phase 7 — Assets, PWA and release quality (initial slice)

- Generated original SVG placeholders and recorded the replacement/licensing/alt-text work in `docs/ASSET_TODO.md`. Added a web manifest, offline fallback page, root service worker with shell/asset caching and navigation fallback, production-only registration, and Vercel cache headers.
- Added Playwright checks for manifest, worker, offline page and icon URLs; separately smoke-checked these resources over the production server. These checks do not prove installability across browsers or offline behavior on a deployed device.
- Offline behavior currently covers static shell/images and a generic English offline page only. IndexedDB/advice snapshots are not cached for offline reopen; there is no sync, install prompt, localized offline copy, PNG icon set, or verified maskable icon safe zone. SVG icon browser install support varies, so release-grade PWA validation remains open.
- Release quality is partial: unit, E2E, i18n parity, TypeScript, and production build checks are available; lint, accessibility, Lighthouse, dependency remediation, multi-browser/device and Vercel preview checks remain outstanding.

## Phase 7 — local verification follow-up (2026-12-09)

- Added standard PNG PWA icons, an install prompt, a localized online/offline status banner, and an offline fallback for navigation. Added production smoke coverage for these behaviors and direct route rendering.
- Fixed the admin dashboard horizontal overflow found at 360px. A responsive overflow smoke matrix now covers five routes at 360, 390, 412, 768 and 1280px.
- Added axe WCAG 2.1 A/AA checks across representative public, farmer, expert and admin screens, including all three app locales and day/night themes. Fixed the violations those checks identified. The check passed in Chromium; this does not replace manual keyboard/screen-reader review.
- Added Biome lint and TypeScript scripts. Lint exits successfully with 292 warnings (mostly legacy explicit `any`, CSS specificity and `!important`); it is not warning-free.
- Local production Lighthouse run: desktop performance 1.00, mobile performance 0.93, desktop accessibility 1.00. The measurement reported about 95 KiB unused JavaScript; deferred experience code still needs transfer-budget and route-level optimization review.
- Removed dead controls and clarified prototype claims: demo-data disclosure and notification dialog now explain the local/demo behavior; the admin interval selector filters its illustrative chart; the fake Add crop control and nonfunctional weather location selector are gone. Copy no longer claims farm-specific ranking or personalized crop matching where none occurs.
- Accessibility settings now persist across reloads; larger text changes global reading size and the voice preference controls read-aloud actions. Added smoke coverage for those settings and the restored admin/demo controls.
- Fixed fertilizer locale synchronization so it reads the JSON-encoded app preference and updates when the language changes in the same tab; smoke coverage checks its mr/hi/en headings.
- Updated dependencies to patched Next.js 15.5.29, React Router 7.18.7 and Zod 4.6.7; pinned a PostCSS override at 8.5.34. `npm audit` now reports zero vulnerabilities.
- Added an explicit `getAdvice` abstention result and connected it to the advice results screen. Sample crop cards remain clearly identified as examples. Added a worker client wrapper and a unit round-trip test with a fake worker; the advice screen does not run simulations because source-backed inputs are still absent.
- Extended trilingual dictionary coverage to 72 keys and translated the Mandi controls and advice-unavailable message. The full interface is still not translated.
- Added keyboard-driven Playwright flows for season selection, advice continuation, and market filter/reset.
- Latest verification: `npm run build` PASS; `npm run test` PASS (12); targeted Playwright flows PASS (5 tests); `npm run test:smoke` PASS (7 production tests); `npm run typecheck` PASS; `npm run i18n:check` PASS (72 keys); `npm audit` PASS (0 vulnerabilities). Lint exits 0 with 292 warnings.
- This completes the local Phase 7 checks implemented here, not release sign-off: no Vercel preview or real-device install/offline validation was available. Translation coverage is still partial and all Marathi/Hindi copy needs native-speaker review. Phase 8 preview validation remains pending, and earlier phases still have the product/data/auth gaps recorded in the audit.
