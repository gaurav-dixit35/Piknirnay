import { z } from 'zod';
import { FertilizerTopicSchema } from '../../backend/fertilizer/contracts';

export { FertilizerTopicSchema };

export const LocaleSchema = z.enum(['mr', 'hi', 'en']);
export const ProvenanceSchema = z.object({ source: z.string().min(1), retrieved_at: z.string().datetime(), demo: z.boolean() });
export const CropRecordSchema = z.object({ id: z.string().min(1), name: z.string().min(1), local: z.string().min(1), season: z.enum(['Kharif', 'Rabi']), provenance: ProvenanceSchema });
export const PriceQuerySchema = z.object({ cropId: z.string().min(1), market: z.string().min(1), period: z.enum(['6 months', '12 months']).optional() });
export const WeatherQuerySchema = z.object({ latitude: z.number().min(-90).max(90), longitude: z.number().min(-180).max(180) });
export const FarmProfileSchema = z.object({
  district: z.string().optional(), taluka: z.string().optional(), village: z.string().optional(),
  area: z.number().finite().positive().max(400), unit: z.enum(['acres', 'guntha']), soil: z.string().optional(),
  water: z.string().optional(), previous: z.string().optional(), ph: z.number().finite().min(3.5).max(10).optional(),
}).superRefine((farm, context) => {
  const guntha = farm.unit === 'acres' ? farm.area * 40 : farm.area;
  if (guntha < 1 || guntha > 400) context.addIssue({ code: 'custom', path: ['area'], message: 'Farm area must be 1–400 guntha.' });
});
export const ExpertCaseSchema = z.object({
  idempotencyKey: z.string().min(8), category: z.string().min(1), message: z.string().min(1).max(500),
  status: z.enum(['draft', 'sent_by_you', 'answered_by_you']), createdAt: z.string().datetime(), answer: z.string().max(2000).optional(),
});
export const ExpertCaseSubmissionSchema = z.object({
  category: z.enum(['Crop choice', 'Soil & water', 'Weather', 'Market prices', 'Pest or disease', 'Other']),
  message: z.string().trim().min(4).max(500),
  idempotencyKey: z.string().uuid(),
}).strict();
export const ExpertCaseResponseSchema = z.object({
  status: z.enum(['answered', 'closed']),
  expertReply: z.string().trim().max(2000).optional(),
}).strict().superRefine((value, context) => {
  if (value.status === 'answered' && !value.expertReply?.trim()) {
    context.addIssue({ code: 'custom', path: ['expertReply'], message: 'An answer is required to mark a case answered.' });
  }
});
export const ExpertCaseAssignmentSchema = z.object({ assignedExpertId: z.string().uuid() }).strict();
export type Locale = z.infer<typeof LocaleSchema>;
export type FarmProfileRecord = z.infer<typeof FarmProfileSchema>;
export type ExpertCaseRecord = z.infer<typeof ExpertCaseSchema>;
