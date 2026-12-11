import { z } from 'zod';

const OpenMeteoSchema = z.object({
  timezone: z.string().min(1),
  utc_offset_seconds: z.number().int(),
  current: z.object({
    time: z.string(), temperature_2m: z.number(), relative_humidity_2m: z.number(),
    apparent_temperature: z.number(), precipitation: z.number(), wind_speed_10m: z.number(), weather_code: z.number(),
  }),
  daily: z.object({
    time: z.array(z.iso.date()), temperature_2m_min: z.array(z.number()), temperature_2m_max: z.array(z.number()),
    precipitation_probability_max: z.array(z.number().min(0).max(100)), weather_code: z.array(z.number()),
  }),
});

export type WeatherForecast = {
  current: { observedAt: string; temperatureC: number; humidityPct: number; feelsLikeC: number; precipitationMm: number; windKmh: number; weatherCode: number };
  daily: Array<{ date: string; minC: number; maxC: number; precipitationProbabilityPct: number; weatherCode: number }>;
  timezone: string;
  source: string;
  sourceUrl: string;
  retrievedAt: string;
};

/** Fetches the requested Open-Meteo forecast without exposing any provider secret to the browser. */
export async function fetchWeatherForecast(latitude: number, longitude: number): Promise<WeatherForecast> {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: String(latitude), longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code',
    forecast_days: '7', timezone: 'Asia/Kolkata',
  }).toString();

  const response = await fetch(url, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`WEATHER_PROVIDER_HTTP_${response.status}`);
  const parsed = OpenMeteoSchema.safeParse(await response.json());
  if (!parsed.success) throw new Error('WEATHER_PROVIDER_INVALID_RESPONSE');
  const value = parsed.data;
  const observedAt = new Date(Date.parse(`${value.current.time}Z`) - value.utc_offset_seconds * 1000).toISOString();
  const daily = value.daily.time.map((date, index) => ({
    date,
    minC: value.daily.temperature_2m_min[index],
    maxC: value.daily.temperature_2m_max[index],
    precipitationProbabilityPct: value.daily.precipitation_probability_max[index],
    weatherCode: value.daily.weather_code[index],
  })).filter(day => Number.isFinite(day.minC) && Number.isFinite(day.maxC) && Number.isFinite(day.precipitationProbabilityPct));
  if (daily.length !== value.daily.time.length || daily.length === 0) throw new Error('WEATHER_PROVIDER_INVALID_RESPONSE');

  return {
    current: {
      observedAt, temperatureC: value.current.temperature_2m,
      humidityPct: value.current.relative_humidity_2m, feelsLikeC: value.current.apparent_temperature,
      precipitationMm: value.current.precipitation, windKmh: value.current.wind_speed_10m,
      weatherCode: value.current.weather_code,
    },
    daily, timezone: value.timezone, source: 'Open-Meteo',
    sourceUrl: 'https://open-meteo.com/', retrievedAt: new Date().toISOString(),
  };
}
