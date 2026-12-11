# Weather provider and status

## What is connected in the code

- `/api/v1/weather` validates latitude and longitude and calls the server-only provider adapter in `backend/weather/provider.ts`.
- The adapter maps current conditions plus a seven-day temperature and precipitation forecast from Open-Meteo. The browser receives normalized fields only; the provider key is never sent to the client.
- The weather screen supports Baramati, Pune, Nashik, Solapur, and Ahilyanagar, with temperature and precipitation charts, a seven-day summary, last retrieval time, and source attribution.
- If the provider is unavailable or not configured, the UI shows an explicit unavailable state. It no longer presents hard-coded numbers as weather for today.

## What must be configured for live service

Set `OPEN_METEO_API_KEY` as a server-side Vercel environment variable for the deployment environments that need forecasts, then redeploy. Do not name it `NEXT_PUBLIC_*`. Open-Meteo's free API is restricted to non-commercial use; PikNirnay should use a commercial subscription if this product is operated commercially. The screen credits Open-Meteo and Copernicus, and values are presented as forecasts, not verified farm observations.

## Limitations

- No provider key is committed or configured in `.env.example`.
- API key presence is not proof that the live provider request, account plan, coverage, or deployed Vercel function works. Verify with a Vercel preview after configuring the key.
- The listed city coordinates are representative points. This is not a village-level station observation, official IMD warning, or farm-specific advisory.
- IMD's published API documentation describes public-IP whitelisting for its city forecast endpoint, so it was not wired to Vercel without confirmed egress/allowlisting support.

Sources: [Open-Meteo terms](https://open-meteo.com/en/terms), [Open-Meteo pricing and commercial API](https://open-meteo.com/en/pricing), [Open-Meteo API documentation](https://open-meteo.com/en/docs), [IMD API reference](https://api.imd.gov.in/public/api_reference.html).
