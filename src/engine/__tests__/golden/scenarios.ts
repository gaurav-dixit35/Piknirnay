import type { RiskInput } from '../../risk';

// Structural regression inputs only. Expected agronomic outputs await expert review.
export const goldenScenarios: Array<{ id: string; reviewStatus: 'pending-expert-review'; input: RiskInput }> =
  Array.from({ length: 30 }, (_, index) => ({
    id: `scenario-${String(index + 1).padStart(2, '0')}`,
    reviewStatus: 'pending-expert-review' as const,
    input: {
      yield: { mean: 5 + index * 0.1, standardDeviation: 0.4 + (index % 5) * 0.1 },
      price: { mean: 4000 + index * 25, standardDeviation: 250 + (index % 4) * 40 },
      cost: { mean: 12000 + index * 75, standardDeviation: 900 + (index % 3) * 100 },
      yieldPriceCorrelation: [-0.4, 0, 0.35][index % 3], seed: 202600 + index,
    },
  }));
