import { z } from 'zod';

const IsoDate = z.iso.date();

export const ReviewedSowingWindowSchema = z.object({
  id: z.string().min(1),
  cropId: z.string().min(1),
  season: z.enum(['Kharif', 'Rabi']),
  district: z.string().trim().min(1),
  taluka: z.string().trim().min(1).nullable(),
  earliestStart: IsoDate,
  preferredStart: IsoDate,
  preferredEnd: IsoDate,
  latestEnd: IsoDate,
  validFrom: IsoDate,
  validUntil: IsoDate,
  sourceName: z.string().trim().min(1),
  sourceUrl: z.url().startsWith('https://'),
  sourceSeason: z.string().trim().min(1),
  reviewer: z.string().trim().min(1),
  reviewedAt: z.iso.datetime(),
  status: z.literal('reviewed'),
}).refine(window =>
  window.earliestStart <= window.preferredStart
  && window.preferredStart <= window.preferredEnd
  && window.preferredEnd <= window.latestEnd
  && window.validFrom <= window.validUntil
  && window.earliestStart >= window.validFrom
  && window.latestEnd <= window.validUntil,
{ message: 'Sowing dates must be ordered and fall within the reviewed validity period.' });

export const SowingWindowQuerySchema = z.object({
  cropId: z.string().trim().min(1).max(80),
  season: z.enum(['Kharif', 'Rabi']),
  district: z.string().trim().min(1).max(120),
  taluka: z.string().trim().max(120).optional(),
  year: z.number().int().min(2020).max(2100),
});

export type ReviewedSowingWindow = z.infer<typeof ReviewedSowingWindowSchema>;
export type SowingWindowQuery = z.infer<typeof SowingWindowQuerySchema>;
