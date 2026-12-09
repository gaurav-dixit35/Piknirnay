# PikNirnay (पीक निर्णय)

An interactive, frontend-only crop advisory demonstration for Maharashtra. It shows how a farmer could compare crop suitability, estimated costs and returns, loss risk, sowing windows, and the reasons behind a recommendation.

> **Important:** All crop, market, weather, and dashboard figures are illustrative demonstration data. They are not verified agricultural advice or live information. Confirm decisions with a local agriculture officer.

## Run locally

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

## Vercel foundation and local data (Phase 1)

The app uses Next.js App Router for Vercel deployment. The current UI remains a demonstration; the typed local data facade is being introduced and recommendation computation is not available yet.

```powershell
npm ci
npm run dev
```

Build with `npm run build`; run production output with `npm start`. Run unit checks with `npm run test`, browser flows with `npm run test:e2e`, production smoke checks with `npm run test:smoke`, and locale key parity with `npm run i18n:check`. No database seed command exists. The superseded FastAPI scaffold is not used by the Vercel app.

### Environment variables

The current demo does not consume environment variables. `.env.example` is a reminder to document a variable only after the corresponding integration exists. Do not add secrets to `NEXT_PUBLIC_*` values.

Create a production build with `npm run build`; preview it with `npm run preview`. Next.js serves the App Router catch-all and the client-side React Router routes; nested routes were checked against a local production server.

## Routes

- Public: `/`, `/how-it-works`, `/language`, `/welcome`, `/demo-access`
- Farmer: `/farmer/dashboard`, `/farmer/farm-profile`, `/farmer/advisory/setup`, `/farmer/advisory/results`, `/farmer/advisory/compare`, `/farmer/advisory/why/:cropId`, `/farmer/sowing-calendar`, `/farmer/mandi`, `/farmer/weather`, `/farmer/expert`, `/farmer/history`, `/farmer/settings`
- Expert: `/expert/dashboard`, `/expert/cases`, `/expert/cases/:caseId`, `/expert/crop-rules`
- Admin: `/admin/dashboard`, `/admin/crops`, `/admin/data-sources`, `/admin/data-freshness`, `/admin/users`, `/admin/expert-cases`, `/admin/models`, `/admin/audit-logs`

Expert routes share the interactive sample case desk. Admin routes provide the sample overview, tables, and detail views.

## Data and persistence

The configurable crop catalogue lives in `src/data/crops.ts`; interface translations live in `messages/` and `src/i18n/translations.ts`. Some records use IndexedDB through the typed facade; legacy UI preferences and demo state also use browser `localStorage`. The demonstration does not use a server, account system, OTP, live weather, live mandi prices, or a trained prediction model.

## Deploy to Vercel

Import this repository into Vercel or run the Vercel CLI from the project folder after signing in. Build with `npm run build`; Next.js manages output. Region is configured as `bom1` in `vercel.json`. Optional server secrets belong only in Vercel environment settings, never in client code.

## Known limits and next work

- The pilot district is intentionally not selected. Location examples are configurable.
- Crop return, cost, risk, suitability, weather and market examples have not been reviewed or validated by agronomists.
- Language switching is persisted and Marathi/Hindi/English labels are provided for core navigation and selected content; much explanatory content remains in English in this prototype.
- Read-aloud controls use browser speech synthesis where available. They do not provide a guided voice workflow. Real expert responses, live data integrations, authentication, saved-advice offline access, and production administration are not connected.
- There is no cross-device sync, real OTP, real expert inbox, or cross-user analytics. User data is intended to stay on this device.
- Price and yield values are demonstration data until licensed snapshots are loaded. Translations remain machine drafts pending native review; golden scenarios need agronomist sign-off.
- A remote adapter can later replace the local facade under `src/lib/api/` without components making direct network calls.
- Before a real pilot, validate the crop rules and data sources with local experts, build and test translations and voice flows with farmers, evaluate any prediction model against baselines, and define privacy, safety, and operational processes.
