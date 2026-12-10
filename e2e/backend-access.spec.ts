import { expect, test } from '@playwright/test';

test('protected case mutation routes reject anonymous requests', async ({ request }) => {
  const caseId = '550e8400-e29b-41d4-a716-446655440000';
  const [list, submit, assign, answer] = await Promise.all([
    request.get('/api/v1/expert-cases'),
    request.post('/api/v1/expert-cases', { data: {} }),
    request.put(`/api/v1/expert-cases/${caseId}`, { data: {} }),
    request.patch(`/api/v1/expert-cases/${caseId}`, { data: {} }),
  ]);
  expect([list.status(), submit.status(), assign.status(), answer.status()]).toEqual([401, 401, 401, 401]);
});

test('account page clearly preserves guest mode before backend setup', async ({ page }) => {
  await page.goto('/farmer/account');
  await expect(page.getByTestId('account-not-configured')).toBeVisible();
});
