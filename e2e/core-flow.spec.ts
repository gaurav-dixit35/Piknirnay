import { expect, test } from '@playwright/test';

test('guest season planning reaches sample results', async ({ page }) => {
  await page.goto('/');
  await page.locator('.public-actions select').selectOption('en');
  await page.getByRole('link', { name: /Explore crop advice/i }).click();
  await expect(page).toHaveURL(/farmer\/dashboard/);
  await page.getByRole('button', { name: /Get crop advice/i }).click();
  await expect(page.getByRole('heading', { name: /plan your season/i })).toBeVisible();
  await page.getByRole('button', { name: /Continue/i }).click();
  await expect(page.getByRole('heading', { name: /crop shortlist/i })).toBeVisible();
  await expect(page.getByText(/DEMO DATA|Illustrative demonstration data/i).first()).toBeVisible();
});

test('market filters are reflected in URL and honest empty state', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  await page.goto('/farmer/mandi?crop=soybean&market=Pune&period=12%20months');
  await expect(page.getByTestId('price-chart')).toBeVisible();
  await page.getByRole('button', { name: 'Bar graph' }).click();
  await expect(page.getByRole('button', { name: 'Bar graph' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Area graph' }).click();
  await expect(page.getByRole('button', { name: 'Area graph' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('price-table-toggle').click();
  await expect(page.getByRole('table').getByRole('row')).toHaveCount(13);
  await page.getByTestId('price-table-toggle').click();
  await page.getByTestId('price-crop-filter').selectOption('wheat');
  await expect(page).toHaveURL(/crop=wheat/);
  await expect(page.getByTestId('price-empty')).toContainText('No data for this filter');
});
