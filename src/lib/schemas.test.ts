import { describe, expect, it } from 'vitest';
import { FarmProfileSchema } from './schemas';
import { getAdvice, getPrices, listCrops, listFertilizerTopics } from './api';

describe('FarmProfileSchema', () => {
  it('accepts boundary areas and pH values', () => {
    expect(FarmProfileSchema.safeParse({ area: 1, unit: 'guntha', ph: 3.5 }).success).toBe(true);
    expect(FarmProfileSchema.safeParse({ area: 10, unit: 'acres', ph: 10 }).success).toBe(true);
  });
  it('rejects invalid area and out-of-range pH instead of silently normalizing', () => {
    expect(FarmProfileSchema.safeParse({ area: 0, unit: 'guntha' }).success).toBe(false);
    expect(FarmProfileSchema.safeParse({ area: 1, unit: 'acres', ph: 10.1 }).success).toBe(false);
  });
});

describe('local data facade', () => {
  it('returns an explicit abstention until crop rules and local sources are reviewed', async () => {
    const result = await getAdvice({ profile: { area: 2, unit: 'acres' }, season: 'Kharif', risk: 'Balanced', locale: 'mr' });
    expect(result.status).toBe('abstain');
    expect(result.recommendations).toHaveLength(0);
    expect(result.reason).toBe('reviewed_rules_and_sources_unavailable');
  });
  it('labels crop catalogue records as demo data with a source', async () => {
    const result = await listCrops('mr', 'Kharif');
    expect(result.demo).toBe(true);
    expect(result.data.length).toBeGreaterThan(0);
    expect(result.data.every(crop => crop.provenance.demo && crop.provenance.source)).toBe(true);
  });
  it('returns explicit sample provenance or an empty result for unsupported filters', async () => {
    const sample = await getPrices({ cropId: 'soybean', market: 'Pune', period: '12 months' });
    expect(sample.demo).toBe(true);
    expect(sample.data).toHaveLength(12);
    const absent = await getPrices({ cropId: 'wheat', market: 'Pune' });
    expect(absent.data).toHaveLength(0);
    expect(absent.demo).toBe(false);
    await expect(getPrices({ cropId: '', market: 'Pune' })).rejects.toThrow();
  });
  it('serves only sourced draft fertilizer education with all three locales', async () => {
    const topics = await listFertilizerTopics('mr');
    expect(topics.reviewed_status).toBe('draft');
    expect(topics.data.length).toBeGreaterThan(0);
    expect(topics.data.every(topic => topic.reviewed_by === null && topic.source.url)).toBe(true);
    expect(topics.data.every(topic => topic.title.mr && topic.title.hi && topic.title.en)).toBe(true);
    expect(JSON.stringify(topics)).not.toMatch(/\b\d+(?:\.\d+)?\s*(?:kg|kilograms?|g)\s*(?:per|\/)\s*(?:acre|guntha)\b/i);
  });
});
