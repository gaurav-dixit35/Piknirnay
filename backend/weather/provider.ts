import { z } from 'zod';

const OpenMeteoSchema = z.object({
  timezone: z.string().min(1),
  current: z.object({
    time: z.string(), temperature_2m: z.number(), relative_humidity_2m: z.number(),
    apparent_temperature: z.number(), precipitation: z.number(), wind_speed_10m: z.number(), weather_code: z.number(),
  }),
  daily: z.object({
    time: z.array(z.iso.date()), temperature_2m_min: z.array(z.number()), temperature_2m_max: z.array(z.number()),
    precipitation_sum: z.array(z.number()), weather_code: z.array(z.number()),
  }),
});

export type WeatherForecast = {
  current: { observedAt: string; temperatureC: number; humidityPct: number; feelsLikeC: number; precipitationMm: number; windKmh: number; weatherCode: number };
  daily: Array<{ date: string; minC: number; maxC: number; precipitationMm: number; weatherCode: number }>;
  timezone: string;
  source: string;
  sourceUrl: string;
  retrievedAt: string;
};

/** Uses Open-Meteo's customer endpoint so the app does not rely on its non-commercial free tier. */
export async function fetchWeatherForecast(latitude: number, longitude: number): Promise<WeatherForecast> {
  const apiKey = process.env.OPEN_METEO_API_KEY?.trim();
  if (!apiKey) throw new Error('WEATHER_PROVIDER_NOT_CONFIGURED');
  const url = new URL('https://customer-api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: String(latitude), longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
    forecast_days: '7', timezone: 'auto', apikey: apiKey,
  }).toString();

  const response = await fetch(url, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`WEATHER_PROVIDER_HTTP_${response.status}`);
  const parsed = OpenMeteoSchema.safeParse(await response.json());
  if (!parsed.success) throw new Error('WEATHER_PROVIDER_INVALID_RESPONSE');
  const value = parsed.data;
  const daily = value.daily.time.map((date, index) => ({
    date,
    minC: value.daily.temperature_2m_min[index],
    maxC: value.daily.temperature_2m_max[index],
    precipitationMm: value.daily.precipitation_sum[index],
    weatherCode: value.daily.weather_code[index],
  })).filter(day => Number.isFinite(day.minC) && Number.isFinite(day.maxC) && Number.isFinite(day.precipitationMm));
  if (daily.length !== value.daily.time.length || daily.length === 0) throw new Error('WEATHER_PROVIDER_INVALID_RESPONSE');

  return {
    current: {
      observedAt: value.current.time, temperatureC: value.current.temperature_2m,
      humidityPct: value.current.relative_humidity_2m, feelsLikeC: value.current.apparent_temperature,
      precipitationMm: value.current.precipitation, windKmh: value.current.wind_speed_10m,
      weatherCode: value.current.weather_code,
    },
    daily, timezone: value.timezone, source: 'Open-Meteo commercial API',
    sourceUrl: 'https://open-meteo.com/', retrievedAt: new Date().toISOString(),
  };
}
