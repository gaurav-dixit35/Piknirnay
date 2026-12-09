import { simulateNetReturns, type RiskInput } from './risk';

self.onmessage = (event: MessageEvent<RiskInput>) => {
  try {
    self.postMessage({ ok: true, result: simulateNetReturns(event.data) });
  } catch (error) {
    self.postMessage({ ok: false, error: error instanceof Error ? error.message : 'Simulation failed.' });
  }
};
