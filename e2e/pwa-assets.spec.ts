import { expect, test } from '@playwright/test';

test('PWA shell resources are served and manifest icons resolve', async ({ request }) => {
  const [manifestResponse, workerResponse, offlineResponse] = await Promise.all([
    request.get('/manifest.webmanifest'),
    request.get('/service-worker.js'),
    request.get('/offline.html'),
  ]);
  expect(manifestResponse.ok()).toBeTruthy();
  expect(workerResponse.ok()).toBeTruthy();
  expect(offlineResponse.ok()).toBeTruthy();
  const manifest = await manifestResponse.json();
  expect(manifest.display).toBe('standalone');
  for (const icon of manifest.icons) {
    const response = await request.get(icon.src);
    expect(response.ok(), `icon should resolve: ${icon.src}`).toBeTruthy();
  }
  expect(await workerResponse.text()).toContain("request.mode === 'navigate'");
  expect(await offlineResponse.text()).toContain('offline');
});
