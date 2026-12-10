# Phase 0 — Scope and decision record

**Status:** Analysis complete. The Supabase foundation has been scaffolded, but project setup and connection are deferred. Supabase account/region, data scope, and source/reviewer decisions remain pending.  
**Reviewed:** 2026-12-10  
**Scope:** Price graph, crop/location sowing calendar, production backend, and expanded fertilizer library.

## 1. Current-state findings

| Request | What the repository does now | Gap to close |
|---|---|---|
| Price graph | `src/components/MandiDataPage.tsx` already renders a Recharts line graph and offers crop, market, period, and table controls. The controls call `getPrices` through `src/lib/api/index.ts`. | `getPrices` only returns one clearly marked illustrative soybean/Pune monthly series from `src/data/prices/sample.ts`; every other crop/market combination is empty. The current period option selects 6 or 12 months, not a live query. |
| Sowing calendar | `Calendar` in `src/App.tsx` displays a fixed eight-week window based on Kharif/Rabi. | The crop heading is always Soybean, the weeks are fixed, and neither the farm's district/taluka nor a selected crop affects the calendar. The crop catalogue has seven examples: Kharif soybean, tur, maize, cotton; Rabi chana, wheat, jowar. Its `window` values are demo copy, not validated local guidance. |
| Backend | `src/lib/api/index.ts` is a local adapter. `src/lib/database.ts` uses browser IndexedDB. Some state also remains in `localStorage`. | There are no product API route handlers, hosted database, user identity, protected roles, remote expert dispatch, or configured live weather/market adapters. `getWeather` returns an empty result and expert questions remain local drafts. |
| Fertilizer | `src/data/fertilizer/topics.ts` contains four multilingual draft topics across Basics, Soil health, Organic, and Bio-fertilizers. The UI supports search/filter/detail. | The library needs more reviewed topics and possibly more categories. Content currently has no named reviewer/date and is explicitly not dosage advice. |

The current Vercel addendum established a local-first deployment and moved the old FastAPI scaffold to `legacy/python-foundation/`. The new request for a “proper backend” reopens the product scope for a remote service, while retaining Next.js/Vercel as the deployment target. On the user's instruction to continue Phase 1, the code uses the proposed Supabase default. No Supabase project, region selection, or live-data credential is configured in the repo. The old Python service remains inactive.

## 2. Proposed defaults for client approval

These defaults are a concrete starting point; none should be represented as approved until the client confirms them.

| Decision | Proposed default | Why / what still needs confirmation |
|---|---|---|
| Hosting | Keep the Next.js app and put authenticated server endpoints in Next.js Route Handlers deployed as Vercel Functions. | Fits the current deployment target and allows secrets to remain server-side. Confirm the Vercel project supports the required environment configuration and function budget. |
| Database and identity | Evaluate Supabase Postgres + Auth as the default managed option; use row-level policies plus server-side authorization for farmer, expert, and admin roles. Keep `src/lib/api/` as the UI boundary so the app does not call provider SDKs directly from each screen. | One managed service could cover relational data and sign-in. Client must approve vendor, region, budget, ownership, sign-in methods, and data retention. A short integration spike should validate the chosen Next.js/session approach before migration. |
| Pilot geography | Start with Maharashtra, but do not silently assume Pune/Baramati is the pilot. Add only districts/talukas selected by the client and covered by source data. | The repo has Maharashtra examples but the pilot geography is explicitly undecided. User-facing content must handle unsupported locations honestly. |
| Market-price source | Evaluate the Government of India's OGD/AGMARKNET daily commodity-market dataset first. The catalog describes daily wholesale minimum, maximum, and modal prices. Use only after API access, terms, schema, and update cadence are verified. | It is a relevant official source, but access and product-use terms have not yet been accepted or configured. If unavailable, the client must select a licensed alternative. |
| Price graph definition | For an agreed crop/market, plot daily modal price and a minimum–maximum band; allow a chosen 6/12-month window. Label market, commodity, unit, source, observation date, last fetch, and stale/unavailable state. | This uses the fields described in the official market dataset. Confirm whether the client wants daily or monthly aggregation and which markets/crops to launch first. Never substitute illustrative values into a live-looking chart. |
| Calendar definition | Require crop + season + district (taluka where available); display source-backed earliest/preferred/latest sowing windows and validity/review metadata. Offer no recommended window when coverage is missing. | Calendar windows need a crop/location source and agronomist review. Do not infer exact dates just by shifting the current soybean weeks. |
| Fertilizer expansion | Target ten total topics as a proposal (six additions), across existing and added categories. Add general topics such as soil-test interpretation, compost/vermicompost, green manure, legume inoculants, micronutrients, and safe handling/storage. | The target count and topic list need the client's preference and a qualified reviewer. Keep the section educational; no product/dose prescription without explicit agronomist approval and source-backed crop/soil context. |
| Roles | Farmer: own profile/questions; expert: assigned question queue and replies; admin: account/content/data-source management with audit trail. | Confirm whether account creation is open or invite-only, who grants roles, and whether admin screens are in this launch. UI routes alone are not authorization. |
| Guest and migration behavior | Keep an explicit guest/demo mode. Do not silently upload existing local profiles or drafts; add an opt-in migration after sign-in if cross-device storage is wanted. | Confirm whether cross-device profile sync and migrating local drafts are required. Explain collected data and provide delete/export behavior before collecting personal information. |

## 3. Data and backend contracts to implement after approval

### Price observations

Store normalized records with commodity/crop mapping, market/APMC, observation date, minimum price, maximum price, modal price, unit, source record identifier, source URL, fetched-at time, and source revision where available. Validate the upstream response; deduplicate by source identity; retain provenance; cache server-side; and expose `fresh`, `stale`, `unavailable`, or `demo` explicitly. API keys and provider credentials remain server-only. A graph response must state its aggregation and currency/unit.

### Sowing windows

Represent windows as crop, season, geography level and identifier, earliest/preferred/latest dates or date ranges, source/citation, source season/year, reviewer, review date, and status. Model uncertainty and missing coverage. Provide a location-specific result only for a matching approved record; otherwise explain that no reviewed window is available.

### Application records and authorization

Initial domain entities: user/profile and role; geographic catalogue; crop catalogue; sowing-window records; market observations; fertilizer topics/sources/review status; expert cases and replies; consent/preferences; and audit events for privileged changes. Each table needs ownership rules, retention/deletion behavior, and migration/backup policy before production data is stored. Rate-limit public endpoints, validate inputs on the server, protect mutations with authentication/authorization, and avoid exposing service-role secrets to the browser.

### Reliability and provider constraints

Use Vercel Route Handlers for the app-facing API and keep provider access behind adapter modules. Verify provider credentials, terms, rate limits, data freshness, and function-to-database region before choosing cache durations. Define behavior for provider timeouts and database unavailability. Keep sample fixtures isolated to tests/demo mode; production mode must not disguise a failed live request as current data.

## 4. Acceptance criteria to carry into implementation

1. A selected crop, market, and period produces a graph and table for all supported combinations, with matching query state and server response.
2. The price view names the source, unit, observation range, last retrieval, and stale/demo/unavailable status. Unsupported filters never imply a current price.
3. Selecting crop, season, or supported location changes the calendar to the matching reviewed record. Unsupported combinations show an explicit no-data state; no soybean/Pune fallback is shown.
4. Sign-in and server-side permission checks protect data and expert/admin mutations. Tests prove cross-user access is denied, and untrusted client role fields cannot grant privileges.
5. Farmer profiles and expert cases persist to the approved service for signed-in users; guest mode remains visibly local. Case submission has pending/error/success states and an idempotency rule.
6. Fertilizer topics are sourced, trilingual, searchable, categorized, and visibly marked draft/reviewed. Any reviewed claim has reviewer identity/date; no unapproved dosage is displayed.
7. Unit/contract tests cover parsing, validation, timeouts, stale source data, empty records, and duplicate ingestion. End-to-end tests cover each supported filter, permissions, guest/auth transitions, and server failures.
8. Build, typecheck, unit/API/E2E tests, keyboard/accessibility review, and a Vercel preview pass before release. Live integrations are not declared ready until source access and content review are evidenced.

## 5. Proposed implementation phases after Phase 0

1. **Backend foundation:** approved hosting/database/auth decision, environment handling, schema/migrations, server endpoints, role authorization, audit baseline, and API contracts.
2. **Price source and graph:** verify access/terms; ingest and normalize observations; connect filters/graph/table; add freshness and error behavior.
3. **Crop/location calendar:** build reviewed crop/season/geography records and replace fixed soybean calendar with supported-data selection.
4. **Fertilizer library:** add approved topics, sources, categories, locale QA, and reviewer metadata.
5. **Workflow integration:** connect profile and expert case workflows to remote identity/data while preserving explicit guest mode; convert relevant admin/expert actions to protected operations.
6. **Release verification:** security/permission testing, data-quality checks, accessibility and responsive review, production-like Vercel preview, rollback and operational runbook.

Ordering can change after provider/source access is confirmed. In particular, UI integration can be built against typed contracts before live data credentials arrive, but real price/calendar output cannot be claimed without them.

## 6. Client decisions required to exit Phase 0

Reply with changes to the proposed defaults or confirm them:

1. **Backend:** approve evaluation of Vercel Route Handlers + Supabase Postgres/Auth, or name the required provider. Confirm region and who owns Vercel/database credentials and billing.
2. **Pilot:** name the first districts/talukas and whether the first price graph should cover all seven catalogue crops or a smaller launch set. Name initial APMCs/markets if known.
3. **Sources:** approve evaluation of OGD/AGMARKNET for prices and provide any existing API key/access approval; identify the source owner/reviewer for sowing calendars and fertilizer material.
4. **Accounts:** confirm guest + account sign-in method, whether farmer registration is open or invite-only, who grants expert/admin roles, and whether cross-device sync is required.
5. **Fertilizer:** confirm the proposed six additional topics/ten-topic total and nominate the agronomist/content reviewer.

Until these are answered, implement schemas and isolated adapters using fixtures only; do not create live-looking data, real user accounts, or production crop guidance.

## 7. Sources checked for this scope

- OGD India describes its AGMARKNET-derived daily dataset as including wholesale minimum, maximum, and modal commodity prices: [Current daily price of various commodities from various markets (Mandi)](https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi).
- IMD publishes a list of weather API products, and its API documentation states that access for the listed services may require public-IP whitelisting and following IMD terms: [IMD API documentation](https://mausam.imd.gov.in/imd_latest/contents/api.pdf) and [IMD API terms/contact note](https://mausam.imd.gov.in/Forecast/marquee_data/API_doc.pdf).
- Vercel documents Next.js App Router Route Handlers as Vercel Functions and supports selecting function regions: [Vercel Functions](https://vercel.com/docs/functions).
- Supabase documents cookie-based SSR auth for Next.js and row-level authorization capabilities; the exact package/session strategy should be verified in the backend spike before adoption: [Supabase server package guidance](https://supabase.com/docs/guides/auth/choosing-a-server-package), [Supabase Auth](https://supabase.com/docs/guides/auth).
