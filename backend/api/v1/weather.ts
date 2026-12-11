import { z } from 'zod';
import { fetchWeatherForecast } from '../../weather/provider';

const coordinate = (min: number, max: number) => z.string().trim().min(1).regex(/^-?\d+(?:\.\d+)?$/).transform(Number).pipe(z.number().finite().min(min).max(max));
const QuerySchema = z.object({
  latitude: coordinate(-90, 90),
  longitude: coordinate(-180, 180),
});

export async function getWeatherResponse(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const parsed = QuerySchema.safeParse({ latitude: url.searchParams.get('latitude') ?? undefined, longitude: url.searchParams.get('longitude') ?? undefined });
  if (!parsed.success) return Response.json({ error: 'Invalid latitude or longitude.' }, { status: 400 });
  try {
    const forecast = await fetchWeatherForecast(parsed.data.latitude, parsed.data.longitude);
    return Response.json({ data: forecast }, { headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' } });
  } catch (error) {
    const code = error instanceof Error ? error.message : 'WEATHER_PROVIDER_ERROR';
    if (code === 'WEATHER_PROVIDER_NOT_CONFIGURED') return Response.json({ error: code }, { status: 503 });
    return Response.json({ error: 'WEATHER_PROVIDER_UNAVAILABLE' }, { status: 502 });
  }
}
