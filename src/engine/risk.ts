import { mulberry32, normalRandom } from './random';

export type DistributionInput = { mean: number; standardDeviation: number };
export type RiskInput = {
  yield: DistributionInput; price: DistributionInput; cost: DistributionInput;
  yieldPriceCorrelation: number; seed: number; draws?: number;
};
export type RiskSummary = {
  p10: number; p50: number; p90: number; lossProbability: number; cvar10: number;
  breakEvenPrice: number; draws: number; seed: number;
};
const quantile = (sorted: number[], q: number) => sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * q))];

/** Generic simulator. Caller must supply source-backed distributions; no defaults/data are invented here. */
export function simulateNetReturns(input: RiskInput): RiskSummary {
  const draws = input.draws ?? 5000;
  const values = [input.yield.mean, input.yield.standardDeviation, input.price.mean, input.price.standardDeviation, input.cost.mean, input.cost.standardDeviation, input.yieldPriceCorrelation];
  if (!values.every(Number.isFinite) || input.yield.mean <= 0 || input.price.mean <= 0 || input.cost.mean < 0 || input.yield.standardDeviation < 0 || input.price.standardDeviation < 0 || input.cost.standardDeviation < 0 || input.yieldPriceCorrelation < -1 || input.yieldPriceCorrelation > 1 || !Number.isInteger(draws) || draws < 1 || draws > 100_000) throw new Error('Invalid risk simulation inputs.');
  const random = mulberry32(input.seed);
  const returns: number[] = [];
  const rho = input.yieldPriceCorrelation;
  for (let i = 0; i < draws; i++) {
    const zy = normalRandom(random);
    const zp = rho * zy + Math.sqrt(1 - rho * rho) * normalRandom(random);
    const zc = normalRandom(random);
    const yieldValue = Math.max(0, input.yield.mean + input.yield.standardDeviation * zy);
    const priceValue = Math.max(0, input.price.mean + input.price.standardDeviation * zp);
    const costValue = Math.max(0, input.cost.mean + input.cost.standardDeviation * zc);
    returns.push(yieldValue * priceValue - costValue);
  }
  returns.sort((a, b) => a - b);
  const tail = returns.slice(0, Math.max(1, Math.ceil(draws * 0.1)));
  return {
    p10: quantile(returns, 0.1), p50: quantile(returns, 0.5), p90: quantile(returns, 0.9),
    lossProbability: returns.filter(value => value < 0).length / draws,
    cvar10: tail.reduce((sum, value) => sum + value, 0) / tail.length,
    breakEvenPrice: input.yield.mean > 0 ? input.cost.mean / input.yield.mean : 0,
    draws, seed: input.seed,
  };
}
