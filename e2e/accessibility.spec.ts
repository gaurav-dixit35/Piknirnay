import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = ['/', '/farmer/dashboard', '/farmer/advisory/results', '/farmer/mandi', '/farmer/fertilizer', '/farmer/settings', '/expert/dashboard', '/admin/dashboard'];
const translationsAndThemes = ['/','/farmer/dashboard','/farmer/fertilizer','/admin/dashboard'];

test('primary public, farmer and workspace routes have no WCAG 2.1 A/AA violations', async ({ page }) => {
  test.setTimeout(300_000);
  const violations: Array<{ route: string; id: string; impact: string | null; nodes: string[][] }> = [];
  const scan = async (route: string, label = route) => {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page }).exclude('nextjs-portal').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    violations.push(...results.violations.map(item => ({ route: label, id: item.id, impact: item.impact, nodes: item.nodes.map(node => node.target) })));
  };
  for (const route of routes) await scan(route);
  for (const locale of ['mr','hi','en']) {
    for (const theme of ['day','night']) {
      await page.context().addCookies([{ name: 'pn-theme', value: theme, url: 'http://127.0.0.1:3200' }]);
      for (const route of translationsAndThemes) {
        await page.goto(route);
        await page.evaluate(value => localStorage.setItem('pn-lang', JSON.stringify(value)), locale);
        await page.reload();
        await page.waitForLoadState('networkidle');
        const results = await new AxeBuilder({ page }).exclude('nextjs-portal').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        violations.push(...results.violations.map(item => ({ route: `${route} (${locale}/${theme})`, id: item.id, impact: item.impact, nodes: item.nodes.map(node => node.target) })));
      }
    }
  }
  expect(violations).toEqual([]);
});
