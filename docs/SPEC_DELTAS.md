# Specification deltas

## Vercel addendum (2026-12-09)

- Overrides the master prompt's separate Python API, Postgres, Redis, and backend endpoint plan. Target is one Next.js App Router deployment on Vercel with typed local data access and IndexedDB.
- The earlier Phase 1 turn added a minimal FastAPI scaffold. It is not used by the app and conflicts with this addendum. It was moved intact to `legacy/python-foundation/`; no runtime calls depend on it.
- Production user state is local-device state; no cross-device sync, real OTP, real expert inbox, or cross-user analytics.
- Existing crop figures remain DEMO DATA until licensed/provenanced records replace them. No licensed price/yield snapshots are configured.
- Fertilizer is knowledge-only; dose guidance remains prohibited pending guide approval and expert sign-off.
- Translations are machine drafts and need native review; golden scenarios need agronomist review.

## Client backend/data request (2026-12-10)

- The client has now requested a proper backend, price graph improvements, crop/location-specific sowing calendars, and additional fertilizer topics. This reopens the previous local-only backend scope while retaining Vercel/Next.js as the deployment target unless the client changes it.
- No database/auth vendor, pilot geography, live price-data access, calendar source, or agronomist/content reviewer has been confirmed. `docs/PHASE_0_SCOPE.md` records proposed defaults and approval gates.
- Do not claim production backend, live prices, location-specific sowing guidance, or reviewed fertilizer guidance until the corresponding provider, data access, and reviewers are confirmed and tested.

## Phase 1 backend implementation basis (2026-12-11)

- At the user's direction to continue Phase 1, implementation proceeds with the proposed Next.js/Vercel Route Handler + Supabase Postgres/Auth pattern. This is a code-level implementation basis, not evidence that a client-owned Supabase project, region, billing choice, or production connection is approved/configured.
- The app uses a public publishable key with RLS and caller-scoped bearer tokens; no service-role key is required by the current routes. The real connection becomes ready only after the client creates the Supabase project, applies the migration, and configures environment variables.
- The current UI still uses local adapters. Remote workflow wiring and live data ingestion remain separate phases.
