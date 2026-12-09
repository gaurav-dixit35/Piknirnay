import { expect, test } from '@playwright/test';

test('keyboard users can choose a season and continue through the demo flow', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  await page.goto('/farmer/advisory/setup');
  const rabi = page.getByRole('button', { name: /Rabi/ });
  await rabi.focus();
  await page.keyboard.press('Space');
  await expect(rabi).toHaveClass(/chosen/);

  const continueButton = page.getByRole('button', { name: /Continue/i });
  await continueButton.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/farmer\/advisory\/results/);
  await expect(page.getByRole('status')).toContainText('No farm-specific recommendation is available yet.');
});

test('keyboard users can filter and reset the sample market chart', async ({ page }) => {
  await page.goto('/farmer/mandi');
  const market = page.getByTestId('price-market-filter');
  await market.focus();
  await page.keyboard.press('End');
  await expect(page).toHaveURL(/market=Ahmednagar/);
  await expect(page.getByTestId('price-empty')).toBeVisible();

  const reset = page.getByTestId('price-filter-reset');
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/market=Pune/);
  await expect(page.getByTestId('price-chart')).toBeVisible();
});
