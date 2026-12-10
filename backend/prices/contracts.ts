import { z } from 'zod';

/** Canonical row shape for a source-backed daily mandi observation. */
export const DailyPriceObservationSchema = z.object({
  commodityId: z.string().min(1),
  commodity: z.string().min(1),
  marketId: z.string().min(1),
  market: z.string().min(1),
  district: z.string().min(1),
  observedOn: z.iso.date(),
  minPrice: z.number().finite().nonnegative(),
  maxPrice: z.number().finite().nonnegative(),
  modalPrice: z.number().finite().nonnegative(),
  unit: z.string().min(1),
  variety: z.string().optional(),
  sourceRecordId: z.string().min(1),
  sourceUrl: z.url().startsWith('https://'),
}).refine(row => row.maxPrice >= row.minPrice && row.modalPrice >= row.minPrice && row.modalPrice <= row.maxPrice, {
  message: 'Price bounds must satisfy minimum ≤ modal ≤ maximum.',
});

export const PriceSeriesSchema = z.object({
  data: z.array(DailyPriceObservationSchema),
  source: z.string().min(1),
  sourceUrl: z.url().startsWith('https://'),
  retrievedAt: z.iso.datetime(),
  stale: z.boolean(),
  demo: z.boolean(),
});

export const PriceSeriesQuerySchema = z.object({
  cropId: z.string().trim().min(1).max(80),
  market: z.string().trim().min(1).max(120),
  months: z.coerce.number().int().min(1).max(24).default(12),
});

export type DailyPriceObservation = z.infer<typeof DailyPriceObservationSchema>;
export type PriceSeries = z.infer<typeof PriceSeriesSchema>;
export type PriceSeriesQuery = z.infer<typeof PriceSeriesQuerySchema>;

/**
 * Validate untrusted provider rows, discard malformed records, and keep the
 * last encountered copy of a source record ID. No value is synthesized or interpolated.
 */
export function normalizePriceRows(rows: unknown[]): DailyPriceObservation[] {
  const bySourceId = new Map<string, DailyPriceObservation>();
  for (const row of rows) {
    const parsed = DailyPriceObservationSchema.safeParse(row);
    if (!parsed.success) continue;
    bySourceId.set(parsed.data.sourceRecordId, parsed.data);
  }
  return [...bySourceId.values()].sort((a, b) => a.observedOn.localeCompare(b.observedOn));
}
