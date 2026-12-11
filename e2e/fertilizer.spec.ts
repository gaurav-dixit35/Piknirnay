import { expect, test } from '@playwright/test';

test('fertilizer screen clearly presents sourced draft education without doses', async ({ page }) => {
  await page.goto('/farmer/fertilizer');
  await expect(page.getByRole('heading', { name: 'खतांची मूलभूत माहिती' })).toBeVisible();
  await expect(page.getByText(/तज्ज्ञांची तपासणी बाकी/).first()).toBeVisible();
  await page.getByRole('button', { name: /N, P आणि K म्हणजे काय/ }).click();
  await expect(page.getByRole('heading', { name: 'N, P आणि K म्हणजे काय?' })).toBeVisible();
  await expect(page.getByRole('link', { name: /स्थानिक तज्ज्ञांना विचारा/ })).toBeVisible();
  await expect(page.getByText(/पुनरावलोकनकर्ता: नाही/)).toBeVisible();
});

test('fertilizer catalogue shows more sourced fertilizer groups in each selected language', async ({ page }) => {
  await page.goto('/farmer/fertilizer');
  await expect(page.getByRole('heading', { name: 'खतांचे सामान्य प्रकार' })).toBeVisible();
  await expect(page.locator('.fertilizer-type-card')).toHaveCount(7);
  const language = page.locator('select.lang-select');
  await language.selectOption('hi');
  await expect(page.getByRole('heading', { name: 'उर्वरकों के सामान्य समूह' })).toBeVisible();
  await expect(page.getByText('फॉस्फेटिक और पोटाश उर्वरक')).toBeVisible();
  await language.selectOption('en');
  await expect(page.getByRole('heading', { name: 'Common fertilizer groups' })).toBeVisible();
  await expect(page.getByText('Nitrogen fertilizers')).toBeVisible();
});
