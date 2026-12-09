import { FarmProfileSchema, type FarmProfileRecord } from '../lib/schemas';

export type ValidatedFarm = { value?: FarmProfileRecord; issues: string[]; missing: string[]; confidencePenalty: number };

export function validateFarm(input: unknown): ValidatedFarm {
  const result = FarmProfileSchema.safeParse(input);
  if (!result.success) {
    return { issues: result.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`), missing: [], confidencePenalty: 1 };
  }
  const missing = ['district', 'soil', 'water', 'previous'].filter(key => !result.data[key as keyof FarmProfileRecord]);
  return { value: result.data, issues: [], missing, confidencePenalty: Math.min(0.8, missing.length * 0.15) };
}
