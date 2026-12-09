import { describe, expect, it } from 'vitest';
import { confidenceScore, scoreSuitability, simulateNetReturns, simulateRiskInWorker, trapezoidMembership, validateFarm, type SimulationWorker } from '../index';
import { goldenScenarios } from './golden/scenarios';

describe('engine primitives', () => {
  it('round-trips caller-supplied simulation inputs through the worker protocol and terminates', async () => {
    const input = { yield: { mean: 2, standardDeviation: 0.2 }, price: { mean: 30, standardDeviation: 3 }, cost: { mean: 20, standardDeviation: 2 }, yieldPriceCorrelation: 0.2, seed: 17, draws: 100 };
    let terminated = false;
    const fakeWorker: SimulationWorker = {
      onmessage: null,
      onerror: null,
      postMessage(message) {
        queueMicrotask(() => this.onmessage?.({ data: { ok: true, result: simulateNetReturns(message) } } as MessageEvent));
      },
      terminate() { terminated = true; },
    };
    await expect(simulateRiskInWorker(input, () => fakeWorker)).resolves.toEqual(simulateNetReturns(input));
    expect(terminated).toBe(true);
  });
  it('calculates trapezoid membership and rejects invalid breakpoints', () => {
    expect(trapezoidMembership(5, [0, 2, 8, 10])).toBe(1);
    expect(trapezoidMembership(1, [0, 2, 8, 10])).toBe(0.5);
    expect(() => trapezoidMembership(1, [2, 1, 8, 10])).toThrow();
  });
  it('vetoes hard suitability constraints', () => {
    const result = scoreSuitability({ cropId: 'x', season: 'Kharif', minimumWater: 500, preferredSoils: ['black'] }, { season: 'Rabi', waterAvailable: 0, soil: 'red', previousCrop: 'x', sowingWindowOpen: false }, []);
    expect(result.eligible).toBe(false);
    expect(result.score).toBe(0);
    expect(result.vetoes).toHaveLength(3);
  });
  it('records missing profile inputs and lowers confidence without imputing', () => {
    const result = validateFarm({ area: 1, unit: 'guntha' });
    expect(result.missing).toContain('soil');
    expect(result.confidencePenalty).toBeGreaterThan(0);
    expect(result.value?.soil).toBeUndefined();
  });
  it('supports hard abstention from insufficient confidence', () => {
    expect(confidenceScore({ dataCompleteness: 0, sourceFreshness: 0, geographicFit: 0, validationCoverage: 0 }).abstain).toBe(true);
  });
});

describe('golden scenario reproducibility (expert review pending)', () => {
  it('covers 30 deterministic input cases without non-finite outputs', () => {
    expect(goldenScenarios).toHaveLength(30);
    for (const scenario of goldenScenarios) {
      expect(scenario.reviewStatus).toBe('pending-expert-review');
      const first = simulateNetReturns(scenario.input);
      const second = simulateNetReturns(scenario.input);
      expect(first).toEqual(second);
      expect([first.p10, first.p50, first.p90, first.cvar10, first.lossProbability, first.breakEvenPrice].every(Number.isFinite)).toBe(true);
      expect(first.draws).toBe(5000);
      expect(first.p10).toBeLessThanOrEqual(first.p50);
      expect(first.p50).toBeLessThanOrEqual(first.p90);
    }
  });
});
