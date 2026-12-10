import { z } from 'zod';

const LocalizedTextSchema = z.object({
  mr: z.string().trim().min(1),
  hi: z.string().trim().min(1),
  en: z.string().trim().min(1),
});

export const FertilizerTopicSchema = z.object({
  id: z.string().min(1),
  category: z.string().min(1),
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  points: z.array(LocalizedTextSchema).min(1),
  safety: LocalizedTextSchema,
  cropId: z.string().optional(),
  source: z.object({ title: z.string().min(1), url: z.url().startsWith('https://') }),
  reviewed_by: z.string().trim().min(1).nullable(),
  reviewed_at: z.iso.datetime().nullable(),
  status: z.enum(['draft', 'reviewed']),
}).superRefine((topic, context) => {
  const missingReview = topic.reviewed_by === null || topic.reviewed_at === null;
  if ((topic.status === 'draft') !== missingReview) {
    context.addIssue({ code: 'custom', path: ['status'], message: 'Draft topics have no reviewer metadata; reviewed topics require a reviewer and review time.' });
  }
});

const FertilizerTopicDatabaseSchema = z.object({
  id: z.string().min(1),
  category: z.string().min(1),
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  content: z.object({ points: z.array(LocalizedTextSchema).min(1) }),
  safety: LocalizedTextSchema,
  source_name: z.string().min(1),
  source_url: z.url().startsWith('https://'),
  reviewer: z.string().trim().min(1).nullable(),
  reviewed_at: z.iso.datetime().nullable(),
  status: z.enum(['draft', 'reviewed']),
});

export type FertilizerTopicRecord = z.infer<typeof FertilizerTopicSchema>;

/** Converts the reviewed-content table shape into the locale-ready UI contract. */
export function fertilizerTopicFromDatabase(input: unknown): FertilizerTopicRecord {
  const row = FertilizerTopicDatabaseSchema.parse(input);
  return FertilizerTopicSchema.parse({
    id: row.id,
    category: row.category,
    title: row.title,
    summary: row.summary,
    points: row.content.points,
    safety: row.safety,
    source: { title: row.source_name, url: row.source_url },
    reviewed_by: row.reviewer,
    reviewed_at: row.reviewed_at,
    status: row.status,
  });
}
