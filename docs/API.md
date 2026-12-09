# Data access contract (Vercel local adapter)

There is no remote product API in the Vercel architecture. UI access belongs in `src/lib/api/`; Zod schemas are in `src/lib/schemas.ts` and local records use Dexie in `src/lib/database.ts`.

| Method | Path | Purpose | Status |
|---|---|---|---|
| `listCrops(locale, season?)` | Returns configured crop examples with provenance/demo flag |
| `getAdvice(input)` | Returns an explicit abstention with no recommendations until reviewed rules and licensed local data are configured |
| `getPrices(input)` | One explicitly illustrative soybean/Pune snapshot; unsupported combinations return an honest empty result |
| `getWeather(input)` | Honest empty response until adapter is configured |
| `listFertilizerTopics(locale)` / `getFertilizerTopic(id, locale)` / `getFertilizerCropNotes(cropId, locale)` | Sourced, trilingual draft education only; no dose quantities or dose calculations |
| `saveFarm(profile)` | Zod validates and stores local profile in IndexedDB where available |
| `createExpertCase(input)` | Creates local draft with idempotency key; sends no message |

Open-Meteo/data.gov.in proxies and signed admin/expert handlers are future work. Secrets remain server-only. This contract can gain a remote adapter later without direct component `fetch` calls. The present legacy UI still has direct `localStorage` state for several screens; facade-only persistence is incomplete.
