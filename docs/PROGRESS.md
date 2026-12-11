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

## Phase 0 — client fixes scope (2026-12-10)

- Re-audited the price graph, calendar, API facade/database, fertilizer topic catalogue, and Vercel/backend documentation against the new client request.
- Added `docs/PHASE_0_SCOPE.md`: current implementation gaps, proposed backend/data choices, price/calendar/fertilizer contracts, acceptance criteria, next six implementation phases, and client decisions needed to leave Phase 0.
- Confirmed existing graph is a single illustrative soybean/Pune series; calendar hardcodes soybean and fixed season weeks; the backend is local IndexedDB/localStorage with no real identity or remote endpoints; fertilizer contains four multilingual draft topics.
- Checked primary source documentation for the OGD/AGMARKNET price catalogue, IMD API/access notes, Vercel Route Handlers, and Supabase auth options. Source access/terms, selected geography, vendor approval, credentials, and reviewer sign-off remain pending.
- Phase 0 analysis/design artifact is complete. On the user's instruction to proceed, Phase 1 uses the proposed Vercel Route Handler + Supabase Postgres/Auth implementation basis. The actual Supabase project, region, credentials, source/data decisions, and reviewer sign-offs remain pending.

## Phase 1 — Supabase backend foundation (2026-12-11)

- Added the Supabase JS client, typed browser/server connection helpers, bearer-token verification, same-origin API request helper, structured safe errors, JSON content/body-size validation, and API route handlers for readiness, current user/roles, farm profile, and expert cases with idempotency.
- Added a Postgres migration for profiles, roles, cases, audit events, market observations, sowing windows, and fertilizer topics. RLS and explicit grants are applied to every public table. New accounts default to farmer; role changes cannot be made by users through the API. Expert cases are visible only to their farmer, assigned expert, or admins. Published data reads are limited to published/reviewed records. Case submission has UUID idempotency and a database-enforced starter limit of 10 per farmer per hour. No seeds or fake live data were added.
- Added `.env.example`, `docs/BACKEND_SETUP.md`, and updated API/architecture/README documentation. `/api/v1/health` checks the database RPC and returns not-configured/not-ready until a real Supabase project has the migration and environment values.
- TypeScript check and production build: PASS. No live cloud connection was possible because the project URL/key and client-owned Supabase account are not present. Current UI remains on its local adapters until the later workflow-wiring phase.

### Phase 1 audit follow-up (2026-12-11)

- Reviewed the new API handlers, caller-token flow, body parsing, grants/RLS, triggers, and setup instructions. The browser/server helpers use only the publishable key; farm profile writes are constrained to the authenticated user's row; role values are read from the database and cannot be supplied by the request; expert-case replay is scoped by farmer ID and idempotency key.
- No clear code-level privilege escalation was found in the reviewed paths. Remaining Phase 1 work is material: the migration has not been applied or SQL-validated, Supabase is intentionally deferred, no account UI exists, and the app still uses local profile/case storage. Expert assignment/admin role operations are not implemented; the current expert-case endpoints only support farmer submission and participant reads.
- `supabase` CLI and `psql` are not installed, and there is no project/database to validate the migration against. These are connection/validation gaps, not evidence that the database migration ran successfully.
- Re-ran `npm run typecheck`, `npm run build`, and `git diff --check`: PASS. No unit/E2E tests or live cloud checks were run in this follow-up.

## Phase 2 — Price graph/source (in progress)

- Checked the official OGD/AGMARKNET catalog and API details. The catalog describes daily minimum, maximum, and modal mandi prices. The linked API details currently say the API for resource `9ef84268-d588-465a-a308-a864a43d0070` does not exist and provide a Request API action. No approved source key, provisioned endpoint, or historical file is available in the repo.
- Added `backend/prices/contracts.ts` for validated daily observations, source provenance, query bounds, and malformed-row filtering/deduplication. No prices are synthesized.
- Added `docs/PRICE_DATA_SOURCE.md` with source findings and the specific prerequisites to complete a live connection.
- The chart still displays its clearly labeled illustrative soybean/Pune fixture. Phase 2 is not complete: no licensed/provisioned provider is connected, the graph does not yet plot source-backed daily min/max/modal observations, and no supported crop/market coverage has been confirmed.
- Phase 1 Supabase activation remains deferred per the user's instruction; Phase 2's market-source work does not require activating Supabase first.

## Backend directory organization (2026-12-11)

- Moved backend API implementations, Supabase server helper/types/migration, and price contracts under `backend/`.
- Kept `app/api/v1/*/route.ts` as small Next.js-required entrypoints that delegate into `backend/api/`.
- Kept browser session/request helpers under `src/lib/backend/` because they are frontend-side integrations. Updated setup and architecture references.

### Phase 2 cross-check (2026-12-11)

- Rechecked the moved price contract and UI adapter: the contract is not yet consumed by a source provider, the market screen still calls the local illustrative fixture, and there is no live endpoint because OGD reports that the dataset API does not exist. Phase 2 remains incomplete and is not presented as live.
- Confirmed the existing crop calendar's fixed soybean heading and fixed weekly dates were still present before Phase 3 work. The seven crop records have illustrative windows and are not suitable as reviewed calendar data.

## Client fixes plan — Phase 3: Crop/location calendar (in progress)

- Added `backend/calendar/contracts.ts` to validate source-backed, reviewer-approved windows, location scope, ordered dates, and validity years. `backend/calendar/catalog.ts` returns only exact crop/season/district matches, prefers a taluka-specific record over a district-level record, and rejects ambiguous or out-of-year records. The approved catalog is empty until content review.
- Replaced the fixed soybean/week grid with crop, season, district, and taluka controls. Filters are reflected in the URL and default to the local farm profile. Unsupported or unreviewed combinations show an explicit no-data state; the calendar does not substitute another crop or location.
- Added a follow-up SQL migration requiring validity periods on reviewed sowing windows and updated setup instructions to apply migrations in order.
- Checked the Maharashtra Agriculture Department's 2024–25 district crop calendar as source material. It is too old to seed current 2026 guidance without expert review; no dates were copied into the active calendar.
- This phase remains incomplete until a qualified agronomist reviews current records and launch coverage, and those records are loaded. The Supabase read connection is deferred with the rest of Supabase setup.
- Verification: `npm run typecheck`, `npm run build`, `npm run i18n:check` (72 shared keys), and `git diff --check` pass. No unit/E2E tests or live data connection were run.

### Phase 3 cross-check (2026-12-11)

- Rechecked the route wiring, URL filters, current-year matching, empty catalog, follow-up SQL validity constraints, and migration instructions. The new screen no longer renders the former hardcoded soybean dates. It intentionally has no date result until the approved catalog receives current reviewed records.
- Rebuilt after the Phase 3 implementation and the Phase 4 edits below; typecheck/build are passing. No calendar unit/E2E or database migration execution has been performed.

## Client fixes plan — Phase 4: Fertilizer knowledge library (in progress)

- Expanded the local library from four to ten trilingual, source-linked topics. Six drafts cover soil-test follow-up, vermicompost, green manuring, micronutrients, nutrient-source groups, and fertilizer product labels/quality.
- Added category filters, search across detail and safety text, empty/error states, and per-topic review-status display. The schema can represent `reviewed` topics only when reviewer identity and review timestamp are present; drafts remain clearly marked.
- Added `backend/fertilizer/contracts.ts` to validate the app model and map the existing database JSONB/content/source/reviewer columns into it. Added a migration for content shape, draft/review metadata consistency, and field-name audit logging.
- Added `docs/FERTILIZER_CONTENT.md` with government/ICAR source links and review requirements. No quantities, product-specific dose, or crop-specific prescription was added.
- All ten remain drafts. Agronomist review and native-speaker review of Marathi/Hindi are outstanding; Supabase is deferred, so no reviewed content has been published remotely.
- Verification after Phase 4 edits: `npm run typecheck`, `npm run build`, `npm run i18n:check` (72 shared dictionary keys), and `git diff --check` pass. No unit/E2E tests or live database checks were run.

### Phase 4 cross-check (2026-12-11)

- Traced the fertilizer page through `listFertilizerTopics`, the Zod content contract, the ten local topic records, and the database mapper/migration. Category and search operate over the local records; each topic has en/mr/hi text and a source link, but the content is still locally bundled and none is marked reviewed.
- Verified the review metadata rules agree across the app schema and SQL (`draft` has no reviewer/date; `reviewed` requires both), while public database reads exclude drafts. The second migration's audit trigger uses the audit function defined in the first migration and is ordered after it in setup instructions.
- Remaining limitations: no live database read/publish connection, no editorial review evidence, and no agronomist or native-speaker sign-off. Source links provide starting references, not proof that each topic's content is approved for local recommendations.
- Ran `npm run typecheck`, `npm run build`, `npm run i18n:check` (72 shared dictionary keys), and `git diff --check`; all passed before the Phase 5 changes below. No fertilizer-specific unit/E2E or SQL execution was performed.

## Client fixes plan — Phase 5: Workflow integration (code complete; live integration pending)

- Added existing-account email/password sign-in and sign-out. Public account creation is intentionally absent; setup docs say the project owner provisions accounts. Guest mode remains usable without Supabase.
- Added user-scoped, device-local cloud-sync consent. Farm profile changes and new expert questions use protected APIs only when the signed-in user opts in. Uploading an existing local profile is a separate explicit action; local question drafts are not bulk-uploaded.
- Prevented account-synced profiles and cases from being written into the shared guest profile/case storage. Sign-in, sign-out, and consent changes refresh the displayed account/device data; local-only records remain in device storage.
- Wired profile and farmer-question screens to local-first persistence plus the authenticated API. Cases use UUID idempotency, remote cases merge with local drafts, and replies are displayed if the server returns them. UI text states there is no real expert dispatch.
- Added expert/admin workspace route checks against the server-verified `/api/v1/me` role response when Supabase is configured. Without configuration, current workspaces continue as clearly labeled demos.
- Added protected case workflow APIs: admin assignment only targets users with the database-assigned expert role; assigned experts can reply or close their cases. Added migration grants and a state consistency constraint; RLS still scopes case reads/updates. The configured workspace UI consumes these APIs. Admins enter an expert UUID; account/role administration remains owner-only SQL.
- Added Zod validation tests for expert assignment and reply payloads, and an anonymous-request E2E check across case list/submit/assign/reply routes. Added an expert-role provisioning procedure to backend setup docs.
- Cross-check found the auth trigger creates the profile row before farm profile updates, profile/case RLS constrains data to the signed-in user, and role assignment is not accepted from client profile fields. No Supabase project is configured, so server/database behavior cannot be integration-verified. Registration, password recovery, case notifications/dispatch, role-management UI, and content publishing remain outside this slice.
- Phase 5 code is implemented. Operational acceptance remains pending a client-owned Supabase project, applying all migrations in order, and verifying live Auth/RLS and case assignment/reply behavior. Supabase setup remains deferred as previously instructed.
- Verification after this Phase 5 implementation is recorded in the Phase 6 entry below. No production credentials are stored in the repository.

## Client fixes plan — Phase 6: Release verification (local checks complete; external sign-off pending)

- Cross-checked the Phase 3 calendar matcher, Phase 4 fertilizer contract/content, Phase 5 auth/case workflows, API adapters, SQL migration ordering, and the Vercel route adapters. Added unit coverage for price-row normalization, calendar ordering/location/taluka specificity, fertilizer database mapping, and expert request validation.
- The full local suite passed: `npm run test` (18 tests), `npm run test:e2e` (10 Chromium scenarios, including WCAG 2.1 A/AA axe scan), `npm run test:smoke` (9 production-server checks covering routes, locale headings, responsive overflow at five widths, service worker/offline fallback, install prompt, disclosures, and accessibility settings), `npm run typecheck`, `npm run build`, `npm run i18n:check` (72 shared message keys), `npm run lint` (exit 0; 320 existing/style/type-quality warnings remain), and `npm audit` (0 vulnerabilities).
- The first complete E2E run exposed a color-contrast violation and stale locale-dependent assertions; these were fixed. Running with two Playwright workers avoids dev-server overload that caused unrelated route timeouts at six workers. The final full E2E rerun passed.
- SQL migrations were reviewed in order but not executed or parsed against Postgres: Supabase is intentionally deferred and there is no configured project. Therefore auth/RLS integration, new assignment/reply SQL privileges, actual user isolation, and source-table behavior still require live verification.
- Release sign-off remains open: no Vercel preview was available to inspect, no real-device install/offline run or manual screen-reader review was done, and expert/native-speaker approval plus price/calendar source data are pending from the content owners. The code and local verification phase are complete; the app is not represented as production-integrated until these external checks are performed.
- The user's Vercel screenshot confirms the two Supabase variable names are set for **Production**; the masked values and database readiness cannot be verified from the screenshot, and no Preview values/deployment were shown. Replaced actual Supabase values previously placed in `.env.example` with safe placeholders; keep real environment values in Vercel/local secret storage, not the example file.

## Client follow-up — market, weather, fertilizer types and translation (2026-12-11)

- Added a server-side weather provider adapter and `/api/v1/weather`. It initially used the Open-Meteo customer API; see the user-URL follow-up below for the final endpoint and fields.
- Weather provider tests mock the upstream response and validate bad coordinates. They do not prove that the deployed Vercel function has successfully reached the live provider.
- Added line, bar and area views for the existing clearly disclosed illustrative market sample. Added 7 fertilizer product-group cards, translated into Marathi and Hindi, with a Department of Fertilizers source. They classify products for learning and are not recommendations or doses.
- Fixed two accessibility findings during the full browser run: the market chart now exposes a valid image role/label, and empty-state text has higher contrast.
- Updated weather and graph labels with Marathi/Hindi translations and added Playwright coverage for market graph selection, fertilizer-group locales and weather empty state.
- Verification: `npm run typecheck`, `npm run test` (22 tests), `npm run i18n:check` (72 JSON keys), `npm run build`, and `npm run test:smoke` (10 tests) passed. Targeted fertilizer/market E2E tests passed. The full Playwright run found two accessibility issues; both were fixed, and the axe accessibility suite passed on rerun (0 WCAG 2.1 A/AA findings).
- Still blocked by external source prerequisites: the current OGD mandi resource reports that its API does not exist and requires an API request; there are no licensed price records in the repo. The market chart therefore remains demo-only. Crop-specific calendar records still need review. Native-speaker and agronomist sign-off remain open.

### Weather endpoint follow-up (2026-12-11)

- Updated the backend adapter to use the public Open-Meteo forecast endpoint and the field set from the URL supplied by the user: current temperature, humidity, apparent temperature, precipitation and wind; daily min/max temperatures and precipitation probability. Added weather codes for localized condition descriptions.
- Added Mumbai with the exact supplied coordinates (`19.086115`, `72.85291`). Other location choices still use their own coordinates through the same endpoint.
- Removed the API-key environment variable and key-required UI state. Added the correct rain-probability chart and seven-day percentages. The request is mocked in unit tests; a Vercel preview is still needed to verify an actual upstream request.
- Open-Meteo's free endpoint is restricted to non-commercial use. If the deployed product is commercial, it needs a commercial plan and customer endpoint instead.
- Follow-up verification: the updated request was exercised through a local production Next.js route against Open-Meteo for the supplied Mumbai coordinates. It returned `Asia/Kolkata`, current conditions, and seven daily records. `npm run test:smoke` passed all 11 checks, including the live-shape UI mock and localized unavailable state. `npm run test` passed 21 unit tests; typecheck, i18n check, production build, and targeted Biome lint passed.
- Final cross-check found and fixed a timezone edge case: provider-local observation times are now normalized using Open-Meteo's UTC offset, and date-only forecast labels are parsed independently of the viewer's device timezone. The revised production route was rechecked against the live provider and returned all seven days. Final verification: `npm run build`, `npm run test:smoke` (11/11), `npm run test` (21), `npm run typecheck`, `npm run i18n:check`, targeted Biome lint, and `git diff --check` passed.
