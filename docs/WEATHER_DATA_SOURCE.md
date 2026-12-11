# Weather provider and status

## What is connected in the code

- `/api/v1/weather` validates latitude and longitude and calls the server-only provider adapter in `backend/weather/provider.ts`.
- The adapter calls `https://api.open-meteo.com/v1/forecast` with the current temperature, humidity, apparent temperature, precipitation, wind speed and weather code, plus daily min/max temperatures, precipitation probability and weather code. It uses `Asia/Kolkata`, converts provider-local observation times using the returned UTC offset, and does not need an API key.
- The weather screen supports Baramati, Pune, Nashik, Solapur, Ahilyanagar and Mumbai. Mumbai uses the coordinates from the URL supplied by the user (`19.086115, 72.85291`). It shows temperature and rain-probability charts, a seven-day summary, last retrieval time, and source attribution.
- If the provider is unavailable or not configured, the UI shows an explicit unavailable state. It no longer presents hard-coded numbers as weather for today.

## What must be configured for live service

No API key or Vercel environment variable is required for the provided public endpoint. Open-Meteo restricts its free endpoint to non-commercial use; if PikNirnay is operated commercially, obtain a commercial plan and switch to its customer endpoint before production use. The screen credits Open-Meteo and Copernicus, and values are forecasts, not verified farm observations.

## Limitations

- A local API mock verifies request parameters and response mapping, but a successful mock does not prove the deployed Vercel function can reach Open-Meteo. Verify the live request on a Vercel preview.
- The listed city coordinates are representative points. This is not a village-level station observation, official IMD warning, or farm-specific advisory.
- IMD's published API documentation describes public-IP whitelisting for its city forecast endpoint, so it was not wired to Vercel without confirmed egress/allowlisting support.

Sources: [Open-Meteo terms](https://open-meteo.com/en/terms), [Open-Meteo pricing and commercial API](https://open-meteo.com/en/pricing), [Open-Meteo API documentation](https://open-meteo.com/en/docs), [IMD API reference](https://api.imd.gov.in/public/api_reference.html).
