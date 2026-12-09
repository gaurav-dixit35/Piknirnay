export type Trapezoid = readonly [number, number, number, number];
export type SuitabilityFactor = { name: string; membership: number; weight: number };
export type CropRule = { cropId: string; season: string; minimumWater: number; preferredSoils: string[]; previousCropExclusions?: string[] };
export type FarmConditions = { season: string; waterAvailable: number; soil: string; previousCrop: string; sowingWindowOpen: boolean };

export function trapezoidMembership(value: number, [a, b, c, d]: Trapezoid): number {
  if (![value, a, b, c, d].every(Number.isFinite) || a > b || b > c || c > d) throw new Error('Invalid trapezoid membership input.');
  if (value < a || value > d) return 0;
  if (value >= b && value <= c) return 1;
  if (value < b) return b === a ? 1 : (value - a) / (b - a);
  return d === c ? 1 : (d - value) / (d - c);
}

export function scoreSuitability(rule: CropRule, farm: FarmConditions, factors: SuitabilityFactor[]) {
  const vetoes: string[] = [];
  if (rule.season !== farm.season) vetoes.push('season_mismatch');
  if (!farm.sowingWindowOpen) vetoes.push('sowing_window_closed');
  if (farm.waterAvailable < rule.minimumWater) vetoes.push('insufficient_water');
  if (rule.previousCropExclusions?.includes(farm.previousCrop)) vetoes.push('rotation_constraint');
  const totalWeight = factors.reduce((sum, item) => sum + Math.max(0, item.weight), 0);
  const raw = totalWeight ? factors.reduce((sum, item) => sum + Math.max(0, item.membership) * Math.max(0, item.weight), 0) / totalWeight : 0;
  const soilAdjustment = rule.preferredSoils.includes(farm.soil) ? 0.05 : 0;
  return { cropId: rule.cropId, score: vetoes.length ? 0 : Math.min(1, Math.max(0, raw + soilAdjustment)), vetoes, eligible: vetoes.length === 0 };
}
