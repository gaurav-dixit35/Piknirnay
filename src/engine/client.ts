import type { RiskInput, RiskSummary } from './risk';

type WorkerResponse =
  | { ok: true; result: RiskSummary }
  | { ok: false; error: string };

export type SimulationWorker = {
  onmessage: ((event: MessageEvent<WorkerResponse>) => void) | null;
  onerror: ((event: ErrorEvent) => void) | null;
  postMessage(message: RiskInput): void;
  terminate(): void;
};

function createSimulationWorker(): SimulationWorker {
  return new Worker(new URL('./risk.worker.ts', import.meta.url), { type: 'module' });
}

/** Runs only caller-supplied simulation inputs; this does not create agronomic defaults. */
export function simulateRiskInWorker(input: RiskInput, createWorker = createSimulationWorker): Promise<RiskSummary> {
  return new Promise((resolve, reject) => {
    let worker: SimulationWorker | undefined;
    try {
      const activeWorker = createWorker();
      worker = activeWorker;
      activeWorker.onmessage = event => {
        activeWorker.terminate();
        if (event.data.ok) resolve(event.data.result);
        else reject(new Error(event.data.error));
      };
      activeWorker.onerror = event => {
        activeWorker.terminate();
        reject(event.error ?? new Error(event.message || 'Risk simulation worker failed.'));
      };
      activeWorker.postMessage(input);
    } catch (error) {
      worker?.terminate();
      reject(error instanceof Error ? error : new Error('Risk simulation worker failed.'));
    }
  });
}
