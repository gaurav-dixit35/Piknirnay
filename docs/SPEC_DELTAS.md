# Specification deltas

## Vercel addendum (2026-12-09)

- Overrides the master prompt's separate Python API, Postgres, Redis, and backend endpoint plan. Target is one Next.js App Router deployment on Vercel with typed local data access and IndexedDB.
- The earlier Phase 1 turn added a minimal FastAPI scaffold. It is not used by the app and conflicts with this addendum. It was moved intact to `legacy/python-foundation/`; no runtime calls depend on it.
- Production user state is local-device state; no cross-device sync, real OTP, real expert inbox, or cross-user analytics.
- Existing crop figures remain DEMO DATA until licensed/provenanced records replace them. No licensed price/yield snapshots are configured.
- Fertilizer is knowledge-only; dose guidance remains prohibited pending guide approval and expert sign-off.
- Translations are machine drafts and need native review; golden scenarios need agronomist review.
