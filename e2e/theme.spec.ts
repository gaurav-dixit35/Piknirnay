import { expect, test } from '@playwright/test';

test('theme control follows the selected app language and updates browser theme metadata', async ({ page }) => {
  await page.goto('/farmer/dashboard');
  await page.getByRole('combobox', { name: /Language|भाषा/ }).selectOption('en');
  const theme = page.getByTestId('theme-toggle');
  await theme.click();
  await expect(theme).toHaveAttribute('aria-label', 'Day');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#245c3a');
  await theme.click();
  await expect(theme).toHaveAttribute('aria-label', 'Night');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#1c2420');
});
