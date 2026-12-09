export type ConfidenceInputs = { dataCompleteness: number; sourceFreshness: number; geographicFit: number; validationCoverage: number };
export function confidenceScore(input: ConfidenceInputs) {
  const parts = Object.values(input);
  if (!parts.every(value => Number.isFinite(value) && value >= 0 && value <= 1)) throw new Error('Confidence components must be between 0 and 1.');
  const score = parts.reduce((sum, value) => sum + value, 0) / parts.length;
  return { score, level: score >= 0.75 ? 'high' as const : score >= 0.45 ? 'medium' as const : 'low' as const, abstain: score < 0.3 };
}
