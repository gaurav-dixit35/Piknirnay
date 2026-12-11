import { afterEach, describe, expect, it, vi } from 'vitest';
import { getWeatherResponse } from '../backend/api/v1/weather';

describe('weather API adapter', () => {
  const originalApiKey = process.env.OPEN_METEO_API_KEY;
  afterEach(() => {
    vi.unstubAllGlobals();
    if (originalApiKey === undefined) delete process.env.OPEN_METEO_API_KEY;
    else process.env.OPEN_METEO_API_KEY = originalApiKey;
  });

  it('rejects invalid coordinates without contacting the provider', async () => {
    const response = await getWeatherResponse(new Request('https://local.test/api/v1/weather?latitude=999&longitude=74'));
    expect(response.status).toBe(400);
  });

  it('rejects missing coordinates instead of treating them as zero', async () => {
    const response = await getWeatherResponse(new Request('https://local.test/api/v1/weather'));
    expect(response.status).toBe(400);
  });

  it('returns a clear unconfigured response when no commercial key is set', async () => {
    delete process.env.OPEN_METEO_API_KEY;
    const response = await getWeatherResponse(new Request('https://local.test/api/v1/weather?latitude=18.15&longitude=74.57'));
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({ error: 'WEATHER_PROVIDER_NOT_CONFIGURED' });
  });

  it('maps current conditions and daily forecasts from the provider response', async () => {
    process.env.OPEN_METEO_API_KEY = 'test-only-key';
    const payload = {
      timezone: 'Asia/Kolkata',
      current: { time: '2026-12-11T10:00', temperature_2m: 28.2, relative_humidity_2m: 54, apparent_temperature: 29.1, precipitation: 0, wind_speed_10m: 8.4, weather_code: 1 },
      daily: { time: ['2026-12-11'], temperature_2m_min: [18], temperature_2m_max: [30], precipitation_sum: [0.2], weather_code: [1] },
    };
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(payload), { status: 200, headers: { 'Content-Type': 'application/json' } }));
    vi.stubGlobal('fetch', fetchMock);

    const response = await getWeatherResponse(new Request('https://local.test/api/v1/weather?latitude=18.15&longitude=74.57'));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data.current.temperatureC).toBe(28.2);
    expect(body.data.daily).toEqual([{ date: '2026-12-11', minC: 18, maxC: 30, precipitationMm: 0.2, weatherCode: 1 }]);
    expect(body.data.sourceUrl).toBe('https://open-meteo.com/');
    expect(fetchMock.mock.calls[0][0].toString()).toContain('customer-api.open-meteo.com');
  });
});
