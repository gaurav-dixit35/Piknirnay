import { afterEach, describe, expect, it, vi } from 'vitest';
import { getWeatherResponse } from '../backend/api/v1/weather';

describe('weather API adapter', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('rejects invalid coordinates without contacting the provider', async () => {
    const response = await getWeatherResponse(new Request('https://local.test/api/v1/weather?latitude=999&longitude=74'));
    expect(response.status).toBe(400);
  });

  it('rejects missing coordinates instead of treating them as zero', async () => {
    const response = await getWeatherResponse(new Request('https://local.test/api/v1/weather'));
    expect(response.status).toBe(400);
  });

  it('uses the supplied public forecast endpoint and maps current and daily fields without a key', async () => {
    const payload = {
      timezone: 'Asia/Kolkata', utc_offset_seconds: 19800,
      current: { time: '2026-12-11T10:00', temperature_2m: 28.2, relative_humidity_2m: 54, apparent_temperature: 29.1, precipitation: 0, wind_speed_10m: 8.4, weather_code: 1 },
      daily: { time: ['2026-12-11'], temperature_2m_min: [18], temperature_2m_max: [30], precipitation_probability_max: [25], weather_code: [1] },
    };
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(payload), { status: 200, headers: { 'Content-Type': 'application/json' } }));
    vi.stubGlobal('fetch', fetchMock);

    const response = await getWeatherResponse(new Request('https://local.test/api/v1/weather?latitude=19.086115&longitude=72.85291'));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data.current.temperatureC).toBe(28.2);
    expect(body.data.current.observedAt).toBe('2026-12-11T04:30:00.000Z');
    expect(body.data.daily).toEqual([{ date: '2026-12-11', minC: 18, maxC: 30, precipitationProbabilityPct: 25, weatherCode: 1 }]);
    expect(body.data.sourceUrl).toBe('https://open-meteo.com/');
    const providerUrl = new URL(String(fetchMock.mock.calls[0][0]));
    expect(providerUrl.origin).toBe('https://api.open-meteo.com');
    expect(providerUrl.searchParams.get('latitude')).toBe('19.086115');
    expect(providerUrl.searchParams.get('longitude')).toBe('72.85291');
    expect(providerUrl.searchParams.get('daily')).toContain('precipitation_probability_max');
    expect(providerUrl.searchParams.get('timezone')).toBe('Asia/Kolkata');
  });
});
