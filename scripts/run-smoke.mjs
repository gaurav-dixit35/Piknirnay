import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
let baseUrl = process.env.SMOKE_BASE_URL;
for (let index = 0; index < args.length; index += 1) {
  if (args[index] === '--base-url') baseUrl = args[++index];
  else if (args[index].startsWith('--base-url=')) baseUrl = args[index].slice('--base-url='.length);
  else throw new Error(`Unknown smoke-test argument: ${args[index]}`);
}

if (!baseUrl && !existsSync(resolve('.next/BUILD_ID'))) {
  throw new Error('Build the production app first with npm run build, or pass --base-url for a deployed preview.');
}
if (baseUrl) {
  const parsed = new URL(baseUrl);
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('Smoke-test base URL must use HTTP or HTTPS.');
}

const result = spawnSync(process.execPath, [resolve('node_modules/playwright/cli.js'), 'test', '--config=playwright.smoke.config.ts'], {
  stdio: 'inherit',
  env: { ...process.env, ...(baseUrl ? { SMOKE_BASE_URL: baseUrl } : {}) },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
