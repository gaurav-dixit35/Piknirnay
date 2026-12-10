import { describe, expect, it } from 'vitest';
import { findReviewedSowingWindow } from '../backend/calendar/catalog';
import { ReviewedSowingWindowSchema, type ReviewedSowingWindow } from '../backend/calendar/contracts';
import { fertilizerTopicFromDatabase } from '../backend/fertilizer/contracts';
import { normalizePriceRows } from '../backend/prices/contracts';

const windowRecord = (overrides: Partial<ReviewedSowingWindow> = {}): ReviewedSowingWindow => ({
  id: 'soybean-pune-2026', cropId: 'soybean', season: 'Kharif', district: 'Pune', taluka: null,
  earliestStart: '2026-06-01', preferredStart: '2026-06-10', preferredEnd: '2026-06-20', latestEnd: '2026-06-30',
  validFrom: '2026-01-01', validUntil: '2026-12-31', sourceName: 'Agriculture Department',
  sourceUrl: 'https://example.gov.in/calendar', sourceSeason: '2026 Kharif', reviewer: 'Agronomist',
  reviewedAt: '2026-01-02T00:00:00.000Z', status: 'reviewed', ...overrides,
});

describe('sowing-window contracts', () => {
  it('rejects unordered dates and reviewed windows outside their validity year', () => {
    expect(ReviewedSowingWindowSchema.safeParse(windowRecord({ preferredStart: '2026-07-01' })).success).toBe(false);
    expect(ReviewedSowingWindowSchema.safeParse(windowRecord({ validUntil: '2026-06-20' })).success).toBe(false);
  });

  it('matches the requested crop/location, prefers taluka coverage, and rejects ambiguity', () => {
    const district = windowRecord();
    const taluka = windowRecord({ id: 'soybean-baramati-2026', taluka: 'Baramati' });
    const query = { cropId: 'soybean', season: 'Kharif', district: 'pune', taluka: 'baramati', year: 2026 };
    expect(findReviewedSowingWindow(query, [district, taluka])?.id).toBe('soybean-baramati-2026');
    expect(findReviewedSowingWindow({ ...query, district: 'Nashik' }, [district, taluka])).toBeNull();
    expect(findReviewedSowingWindow(query, [district, windowRecord({ id: 'second-district-record' })])).toBeNull();
    expect(findReviewedSowingWindow({ ...query, year: 2027 }, [district, taluka])).toBeNull();
  });
});

describe('market and fertilizer row adapters', () => {
  it('drops invalid price rows and deduplicates by source ID without inventing values', () => {
    const valid = {
      commodityId: 'soybean', commodity: 'Soybean', marketId: 'pune', market: 'Pune', district: 'Pune',
      observedOn: '2026-01-01', minPrice: 4000, modalPrice: 4500, maxPrice: 5000, unit: 'INR/quintal',
      sourceRecordId: 'r1', sourceUrl: 'https://data.gov.in/r1',
    };
    const updated = { ...valid, modalPrice: 4600 };
    const rows = normalizePriceRows([valid, { ...valid, sourceRecordId: 'bad', modalPrice: 6000 }, updated]);
    expect(rows).toHaveLength(1);
    expect(rows[0].modalPrice).toBe(4600);
  });

  it('maps stored fertilizer JSON to the reviewed trilingual UI contract', () => {
    const topic = fertilizerTopicFromDatabase({
      id: 'soil-test', category: 'Soil health',
      title: { en: 'Soil testing', mr: 'माती तपासणी', hi: 'मिट्टी जाँच' },
      summary: { en: 'Summary', mr: 'सारांश', hi: 'सार' },
      content: { points: [{ en: 'Point', mr: 'मुद्दा', hi: 'बात' }] },
      safety: { en: 'Safety', mr: 'सुरक्षा', hi: 'सुरक्षा' }, source_name: 'Source',
      source_url: 'https://example.gov.in/source', reviewer: 'Reviewer',
      reviewed_at: '2026-01-02T00:00:00.000Z', status: 'reviewed',
    });
    expect(topic.points[0].mr).toBe('मुद्दा');
    expect(topic.reviewed_by).toBe('Reviewer');
    expect(topic.status).toBe('reviewed');
  });
});
