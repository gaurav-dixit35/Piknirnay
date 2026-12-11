import { crops } from '../../data/crops';
import { soybeanPuneMonthlyDemo } from '../../data/prices/sample';
import { fertilizerTopics } from '../../data/fertilizer/topics';
import { db } from '../database';
import { CropRecordSchema, ExpertCaseSchema, FarmProfileSchema, FertilizerTopicSchema, LocaleSchema, PriceQuerySchema, WeatherQuerySchema, type ExpertCaseRecord, type FarmProfileRecord, type Locale } from '../schemas';
import { hasCloudSyncConsent } from '../backend/cloud-consent';
import { getBackendSession, requestBackend } from '../backend/api-client';

export interface DataEnvelope<T> { data: T; source: string; retrieved_at: string; demo: boolean; }
const now = () => new Date().toISOString();
const localId = () => globalThis.crypto?.randomUUID?.() ?? 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, part => {
  const random = Math.floor(Math.random() * 16);
  return (part === 'x' ? random : (random & 0x3) | 0x8).toString(16);
});

export async function listCrops(locale: Locale, season?: string) {
  void locale;
  const rows = crops.filter(crop => !season || crop.season === season).map(crop => CropRecordSchema.parse({ ...crop, provenance: { source: 'src/data/crops.ts demonstration catalogue', retrieved_at: now(), demo: true } }));
  return { data: rows, source: 'Local demonstration catalogue', retrieved_at: now(), demo: true } satisfies DataEnvelope<typeof rows>;
}
export async function getAdvice(_input: { profile: FarmProfileRecord; season: string; risk: string; locale: Locale }) {
  return {
    status: 'abstain' as const,
    recommendations: [] as never[],
    reason: 'reviewed_rules_and_sources_unavailable' as const,
    source: 'No agronomist-reviewed crop rules or licensed local data are configured.',
    retrieved_at: now(),
    demo: true as const,
  };
}
export async function getPrices(input: { cropId: string; market: string; period?: '6 months' | '12 months' }) {
  const query = PriceQuerySchema.parse(input);
  const matches = query.cropId === soybeanPuneMonthlyDemo.cropId && query.market === soybeanPuneMonthlyDemo.market;
  const points = matches ? soybeanPuneMonthlyDemo.points.slice(query.period === '6 months' ? 6 : 0) : [];
  return {
    data: points, source: matches ? soybeanPuneMonthlyDemo.source : 'No snapshot for this crop and market',
    retrieved_at: matches ? soybeanPuneMonthlyDemo.retrieved_at : now(), demo: matches && soybeanPuneMonthlyDemo.demo,
    unit: 'INR/quintal', cropId: query.cropId, market: query.market,
  } as const;
}
export async function getWeather(input: { latitude: number; longitude: number; retry?: number }) {
  const query = WeatherQuerySchema.parse(input);
  const params = new URLSearchParams({ latitude: String(query.latitude), longitude: String(query.longitude) });
  if (input.retry) params.set('retry', String(input.retry));
  const response = await fetch(`/api/v1/weather?${params}`, { headers: { Accept: 'application/json' }, cache: 'no-store' });
  const body = await response.json().catch(() => null) as { data?: unknown; error?: string } | null;
  if (!response.ok) throw new Error(body?.error ?? 'WEATHER_PROVIDER_UNAVAILABLE');
  if (!body?.data || typeof body.data !== 'object') throw new Error('WEATHER_PROVIDER_INVALID_RESPONSE');
  return body.data as {
    current: { observedAt: string; temperatureC: number; humidityPct: number; feelsLikeC: number; precipitationMm: number; windKmh: number; weatherCode: number };
    daily: Array<{ date: string; minC: number; maxC: number; precipitationProbabilityPct: number; weatherCode: number }>;
    timezone: string; source: string; sourceUrl: string; retrievedAt: string;
  };
}
async function getSyncSession() {
  const session = await getBackendSession();
  return session && hasCloudSyncConsent(session.user.id) ? session : null;
}

export async function getFarmProfileForCurrentUser() {
  const session = await getSyncSession();
  if (session) {
    const result = await requestBackend<{ data: { farm_data: unknown } | null }>('/api/v1/profile');
    if (result.data?.farm_data) {
      const parsed = FarmProfileSchema.parse(result.data.farm_data);
      return { profile: parsed, storage: 'account' as const };
    }
  }
  return { profile: db ? (await db.farms.get('active')) ?? null : null, storage: 'device' as const };
}

export async function saveFarm(profile: FarmProfileRecord) {
  const parsed = FarmProfileSchema.parse(profile);
  const session = await getSyncSession();
  if (session) {
    await requestBackend('/api/v1/profile', { method: 'PUT', body: JSON.stringify(parsed) });
  } else if (db) {
    await db.farms.put({ ...parsed, id: 'active' });
  }
  return { profile: parsed, storage: session ? 'account' as const : 'device' as const };
}
export async function createExpertCase(input: Omit<ExpertCaseRecord, 'idempotencyKey' | 'status' | 'createdAt'> & { idempotencyKey?: string }) {
  const record = ExpertCaseSchema.parse({ ...input, message: input.message.trim(), idempotencyKey: input.idempotencyKey ?? localId(), status: 'draft', createdAt: now() });
  const session = await getSyncSession();
  if (!session) {
    if (db) await db.expertCases.put(record);
    return record;
  }

  const response = await requestBackend<{ data: { id: string; idempotency_key: string; category: string; message: string; status: string; expert_reply: string | null; created_at: string } }>('/api/v1/expert-cases', {
    method: 'POST',
    body: JSON.stringify({ category: record.category, message: record.message, idempotencyKey: record.idempotencyKey }),
  });
  const saved = ExpertCaseSchema.parse({
    ...record,
    idempotencyKey: response.data.idempotency_key,
    category: response.data.category,
    message: response.data.message,
    status: ['answered', 'closed'].includes(response.data.status) ? 'answered_by_you' : 'sent_by_you',
    createdAt: response.data.created_at,
    ...(response.data.expert_reply ? { answer: response.data.expert_reply } : {}),
  });
  return saved;
}
export async function getLocalProfile() { return db ? (await db.farms.get('active')) ?? null : null; }
export async function getLocalExpertCases() { return db ? db.expertCases.orderBy('createdAt').reverse().toArray() : []; }
export async function getExpertCasesForCurrentUser() {
  const localCases = await getLocalExpertCases();
  const session = await getSyncSession();
  if (!session) return localCases;
  const response = await requestBackend<{ data: Array<{ idempotency_key: string; category: string; message: string; status: string; expert_reply: string | null; created_at: string }> }>('/api/v1/expert-cases');
  const remoteCases = response.data.map(row => ExpertCaseSchema.parse({
    idempotencyKey: row.idempotency_key,
    category: row.category,
    message: row.message,
    status: ['answered', 'closed'].includes(row.status) ? 'answered_by_you' : 'sent_by_you',
    createdAt: row.created_at,
    ...(row.expert_reply ? { answer: row.expert_reply } : {}),
  }));
  const remoteKeys = new Set(remoteCases.map(record => record.idempotencyKey));
  return [...remoteCases, ...localCases.filter(record => !remoteKeys.has(record.idempotencyKey))]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function syncLocalFarmProfileToAccount() {
  const session = await getBackendSession();
  if (!session || !hasCloudSyncConsent(session.user.id)) throw new Error('Sign in and enable account sync before uploading the farm profile.');
  const profile = await getLocalProfile();
  if (!profile) return null;
  const parsed = FarmProfileSchema.parse(profile);
  const response = await requestBackend<{ data: { farm_data: unknown } }>('/api/v1/profile', { method: 'PUT', body: JSON.stringify(parsed) });
  return FarmProfileSchema.parse(response.data.farm_data);
}
export async function saveFilterState(key: string, value: unknown) {
  if (db) await db.filters.put({ key, value });
}
export async function listFertilizerTopics(locale: Locale, category?: string) {
  const requestedLocale = LocaleSchema.parse(locale);
  const rows = fertilizerTopics.filter(topic => !category || topic.category === category).map(topic => FertilizerTopicSchema.parse(topic));
  const reviewed_status = rows.length === 0 ? 'none' : rows.every(row => row.status === 'reviewed') ? 'reviewed' : rows.every(row => row.status === 'draft') ? 'draft' : 'mixed';
  return { data: rows, locale: requestedLocale, source: rows.map(row => row.source), reviewed_status, updated_at: now(), demo: false } as const;
}
export async function getFertilizerTopic(id: string, locale: Locale) {
  const result = await listFertilizerTopics(locale);
  return { ...result, data: result.data.find(topic => topic.id === id) ?? null } as const;
}
export async function getFertilizerCropNotes(cropId: string, locale: Locale) {
  const result = await listFertilizerTopics(locale);
  return { ...result, data: result.data.filter(topic => topic.cropId === cropId) } as const;
}
