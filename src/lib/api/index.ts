import { crops } from '../../data/crops';
import { soybeanPuneMonthlyDemo } from '../../data/prices/sample';
import { fertilizerTopics } from '../../data/fertilizer/topics';
import { db } from '../database';
import { CropRecordSchema, ExpertCaseSchema, FarmProfileSchema, FertilizerTopicSchema, LocaleSchema, PriceQuerySchema, WeatherQuerySchema, type ExpertCaseRecord, type FarmProfileRecord, type Locale } from '../schemas';

export interface DataEnvelope<T> { data: T; source: string; retrieved_at: string; demo: boolean; }
const now = () => new Date().toISOString();
const localId = () => globalThis.crypto?.randomUUID?.() ?? `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;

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
export async function getWeather(input: { latitude: number; longitude: number }) {
  WeatherQuerySchema.parse(input);
  return { data: [], source: 'Weather adapter not configured', retrieved_at: now(), demo: false } as const;
}
export async function saveFarm(profile: FarmProfileRecord) {
  const parsed = FarmProfileSchema.parse(profile);
  if (db) await db.farms.put({ ...parsed, id: 'active' });
  return parsed;
}
export async function createExpertCase(input: Omit<ExpertCaseRecord, 'idempotencyKey' | 'status' | 'createdAt'> & { idempotencyKey?: string }) {
  const record = ExpertCaseSchema.parse({ ...input, idempotencyKey: input.idempotencyKey ?? localId(), status: 'draft', createdAt: now() });
  if (db) await db.expertCases.put(record);
  return record;
}
export async function getLocalProfile() { return db ? (await db.farms.get('active')) ?? null : null; }
export async function getLocalExpertCases() { return db ? db.expertCases.orderBy('createdAt').reverse().toArray() : []; }
export async function saveFilterState(key: string, value: unknown) {
  if (db) await db.filters.put({ key, value });
}
export async function listFertilizerTopics(locale: Locale, category?: string) {
  const requestedLocale = LocaleSchema.parse(locale);
  const rows = fertilizerTopics.filter(topic => !category || topic.category === category).map(topic => FertilizerTopicSchema.parse(topic));
  return { data: rows, locale: requestedLocale, source: rows.map(row => row.source), reviewed_status: 'draft', updated_at: now(), demo: false } as const;
}
export async function getFertilizerTopic(id: string, locale: Locale) {
  const result = await listFertilizerTopics(locale);
  return { ...result, data: result.data.find(topic => topic.id === id) ?? null } as const;
}
export async function getFertilizerCropNotes(cropId: string, locale: Locale) {
  const result = await listFertilizerTopics(locale);
  return { ...result, data: result.data.filter(topic => topic.cropId === cropId) } as const;
}
