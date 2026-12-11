import { expect, test } from '@playwright/test';

const routes = [
  '/', '/how-it-works', '/language', '/welcome',
  '/farmer/dashboard', '/farmer/farm-profile', '/farmer/advisory/setup', '/farmer/advisory/results',
  '/farmer/advisory/compare', '/farmer/advisory/why/soybean', '/farmer/sowing-calendar', '/farmer/mandi',
  '/farmer/fertilizer', '/farmer/weather', '/farmer/expert', '/farmer/history', '/farmer/settings',
  '/expert/dashboard', '/expert/cases', '/expert/crop-rules',
  '/admin/dashboard', '/admin/users', '/admin/crops', '/admin/data-sources', '/admin/data-freshness',
  '/admin/models', '/admin/expert-cases', '/admin/audit-logs',
];

test('production routes return a page without browser errors or blank content', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1').first(), route).toBeVisible();
  }
  expect(pageErrors).toEqual([]);
});

test('application language switches the shared navigation for Marathi, Hindi and English', async ({ page }) => {
  await page.goto('/farmer/dashboard');
  const language = page.locator('select.lang-select');
  for (const [locale, label] of [['mr', 'खत'], ['hi', 'उर्वरक'], ['en', 'Fertilizer']]) {
    await language.selectOption(locale);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
  await page.goto('/farmer/fertilizer');
  for (const [locale, heading] of [['mr', 'खतांची मूलभूत माहिती'], ['hi', 'उर्वरक की मूल बातें'], ['en', 'Fertilizer basics']]) {
    await language.selectOption(locale);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  }
  await page.goto('/farmer/mandi');
  for (const [locale, heading, cropLabel] of [['mr', 'बाजारभाव', 'पीक'], ['hi', 'मंडी भाव', 'फ़सल'], ['en', 'Market prices', 'Crop']]) {
    await language.selectOption(locale);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await expect(page.getByRole('combobox', { name: cropLabel })).toBeVisible();
  }
});

test('Marathi and Hindi translations apply to headings across farmer screens', async ({ page }) => {
  await page.goto('/farmer/advisory/setup');
  const language = page.locator('select.lang-select');
  const translatedScreens = [
    { route: '/farmer/advisory/setup', mr: 'तुमच्या हंगामाचे नियोजन करूया', hi: 'अपने मौसम की योजना बनाएँ' },
    { route: '/farmer/advisory/results', mr: 'तुमची पीक यादी', hi: 'आपकी फ़सल सूची' },
    { route: '/farmer/sowing-calendar', mr: 'पेरणी दिनदर्शिका', hi: 'बुवाई कैलेंडर' },
    { route: '/farmer/weather', mr: 'हवामान', hi: 'मौसम' },
    { route: '/farmer/expert', mr: 'तज्ञांना विचारा', hi: 'विशेषज्ञ से पूछें' },
    { route: '/farmer/settings', mr: 'सेटिंग्ज', hi: 'सेटिंग्स' },
  ];
  for (const locale of ['mr', 'hi'] as const) {
    await language.selectOption(locale);
    for (const screen of translatedScreens) {
      await page.goto(screen.route);
      await expect(page.getByRole('heading', { level: 1, name: screen[locale] }), `${locale} ${screen.route}`).toBeVisible();
    }
    await page.goto('/farmer/expert');
    await expect(page.getByPlaceholder(locale === 'mr' ? 'उदाहरण: माझी २ एकर जिरायती जमीन आहे. या खरीप हंगामात कोणती पिके विचारात घ्यावीत?' : 'उदाहरण: मेरे पास २ एकड़ वर्षा आधारित ज़मीन है। इस खरीफ़ में कौन सी फ़सलें देखूँ?')).toBeVisible();
    await page.goto('/expert/cases');
    await expect(page.getByRole('combobox', { name: locale === 'mr' ? 'प्रकरणे गाळा' : 'मामले छाँटें' })).toBeVisible();
  }
});

test('weather view changes location, removes fabricated values, and localizes its unavailable state', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  await page.route('**/api/v1/weather**', route => route.fulfill({ status: 502, contentType: 'application/json', body: JSON.stringify({ error: 'WEATHER_PROVIDER_UNAVAILABLE' }) }));
  await page.goto('/farmer/weather');
  const language = page.locator('select.lang-select');
  await expect(page.getByRole('heading', { name: 'Weather data could not be loaded' })).toBeVisible();
  await expect(page.getByText('29°')).toHaveCount(0);
  await expect(page.getByRole('option', { name: 'Mumbai' })).toBeAttached();
  await page.getByRole('combobox', { name: 'Choose location' }).selectOption('nashik');
  await language.selectOption('mr');
  await expect(page.getByRole('heading', { name: 'हवामानाची माहिती लोड झाली नाही' })).toBeVisible();
  await language.selectOption('hi');
  await expect(page.getByRole('heading', { name: 'मौसम की जानकारी लोड नहीं हो सकी' })).toBeVisible();
});

test('weather screen renders the provider forecast and rain-probability chart', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  const daily = Array.from({ length: 7 }, (_, index) => ({
    date: `2026-12-${String(11 + index).padStart(2, '0')}`,
    minC: 17 + index,
    maxC: 28 + index,
    precipitationProbabilityPct: index * 10,
    weatherCode: index < 3 ? 1 : 61,
  }));
  await page.route('**/api/v1/weather**', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ data: {
      current: { observedAt: '2026-12-11T04:30:00.000Z', temperatureC: 29, humidityPct: 47, feelsLikeC: 30, precipitationMm: 0, windKmh: 8, weatherCode: 1 },
      daily,
      timezone: 'Asia/Kolkata', source: 'Open-Meteo', sourceUrl: 'https://open-meteo.com/', retrievedAt: '2026-12-11T10:00:00.000Z',
    } }),
  }));
  await page.goto('/farmer/weather');
  await expect(page.getByRole('heading', { name: 'Weather forecast' })).toBeVisible();
  await expect(page.getByText('29°', { exact: true })).toBeVisible();
  await expect(page.locator('.forecast-day')).toHaveCount(7);
  await page.getByRole('button', { name: 'Rain chance' }).click();
  await expect(page.getByRole('img', { name: 'Seven-day rain probability chart' })).toBeVisible();
  await expect(page.getByText('Open-Meteo')).toBeVisible();
});

test('key layouts do not overflow at target phone, tablet and desktop widths', async ({ page }) => {
  for (const width of [360, 390, 412, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    for (const route of ['/', '/farmer/dashboard', '/farmer/mandi', '/farmer/fertilizer', '/admin/dashboard']) {
      await page.goto(route);
      await expect(page.locator('h1').first()).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        layout: (() => { const el=document.querySelector('.admin-layout') as HTMLElement|null; const p=el?.parentElement; return {rect:el?.getBoundingClientRect().toJSON(), style:el?{width:getComputedStyle(el).width,margin:getComputedStyle(el).margin,grid:getComputedStyle(el).gridTemplateColumns}:null,parent:p?.getBoundingClientRect().toJSON(),parentWidth:p&&getComputedStyle(p).width}; })(),
        offenders: Array.from(document.querySelectorAll('body *')).map(element => {
          const rect = element.getBoundingClientRect();
          return { tag: element.tagName, className: typeof element.className === 'string' ? element.className : '', right: Math.round(rect.right), width: Math.round(rect.width) };
        }).filter(item => item.right > document.documentElement.clientWidth + 1).slice(0, 6),
      }));
      if (Math.max(dimensions.document, dimensions.body) > dimensions.viewport + 1) console.log(`${route} at ${width}px overflow`, dimensions);
      expect(Math.max(dimensions.document, dimensions.body), `${route} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  }
});

test('production service worker returns the offline fallback when navigation loses network', async ({ page, context }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  await page.goto('/');
  await page.waitForFunction(() => document.querySelector('[data-testid="pwa-status-ready"]')?.getAttribute('data-ready') === 'true');
  await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) throw new Error('Service workers unavailable');
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), { timeout: 10_000 });
  await context.setOffline(true);
  await expect(page.getByRole('status')).toContainText('You are offline');
  await page.goto('/farmer/dashboard');
  await expect(page.getByRole('heading', { name: 'You are offline' })).toBeVisible();
  await context.setOffline(false);
});

test('install prompt UI responds to the browser install event', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  await page.goto('/');
  await page.waitForFunction(() => document.querySelector('[data-testid="pwa-status-ready"]')?.getAttribute('data-ready') === 'true');
  const eventStatus = await page.evaluate(() => {
    const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      prompt: async () => undefined,
      userChoice: Promise.resolve({ outcome: 'accepted' as const }),
    });
    window.dispatchEvent(event);
    return { prevented: event.defaultPrevented, ready: document.querySelector('[data-testid="pwa-status-ready"]')?.getAttribute('data-ready') };
  });
  expect(eventStatus).toEqual({ prevented: true, ready: 'true' });
  const install = page.getByRole('button', { name: 'Install PikNirnay' });
  await expect(install).toBeVisible();
  await install.click();
  await expect(install).toBeHidden();
});

test('install prompt can be dismissed and stays hidden after later install events', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  await page.goto('/');
  await page.waitForFunction(() => document.querySelector('[data-testid="pwa-status-ready"]')?.getAttribute('data-ready') === 'true');
  const dispatchInstallEvent = () => page.evaluate(() => {
    const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      prompt: async () => undefined,
      userChoice: Promise.resolve({ outcome: 'dismissed' as const }),
    });
    window.dispatchEvent(event);
  });
  await dispatchInstallEvent();
  await page.getByRole('button', { name: 'Dismiss install prompt' }).click();
  await expect(page.getByRole('button', { name: 'Install PikNirnay' })).toBeHidden();
  await page.reload();
  await page.waitForFunction(() => document.querySelector('[data-testid="pwa-status-ready"]')?.getAttribute('data-ready') === 'true');
  await dispatchInstallEvent();
  await expect(page.getByRole('button', { name: 'Install PikNirnay' })).toBeHidden();
});

test('demo disclosures, notifications and admin chart filters explain their local behavior', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pn-lang', JSON.stringify('en')));
  await page.goto('/farmer/dashboard');
  await page.getByRole('button', { name: 'About this sample' }).click();
  await expect(page.getByRole('dialog')).toContainText('not live forecasts');
  await page.getByRole('button', { name: 'Close' }).last().click();
  await page.getByRole('button', { name: 'Notifications' }).click();
  await expect(page.getByRole('dialog')).toContainText('A live notification service is not connected.');
  await page.getByRole('button', { name: 'Close' }).last().click();

  await page.goto('/admin/dashboard');
  const period = page.getByTestId('admin-chart-period');
  await period.selectOption({ label: 'Last 7 days' });
  await expect(page.getByTestId('admin-chart-window')).toHaveText('Showing 1 sample week · Last 7 days');
  await period.selectOption({ label: 'This season' });
  await expect(page.getByTestId('admin-chart-window')).toHaveText('Showing 6 sample weeks · This season');
});

test('accessibility preferences persist and control text size and read-aloud actions', async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('pn-lang') === null) localStorage.setItem('pn-lang', JSON.stringify('en'));
    if (localStorage.getItem('pn-voice') === null) localStorage.setItem('pn-voice', 'true');
    if (localStorage.getItem('pn-large-text') === null) localStorage.setItem('pn-large-text', 'false');
  });
  await page.goto('/farmer/settings');
  await page.getByRole('switch', { name: 'Larger text' }).click();
  await expect(page.locator('html')).toHaveClass(/large-text/);
  await page.getByRole('switch', { name: 'Voice prompts' }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('pn-voice'))).toBe('false');
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/large-text/);
  await expect(page.getByRole('switch', { name: 'Voice prompts' })).toHaveAttribute('aria-checked', 'false');
  await page.goto('/farmer/mandi');
  await expect(page.getByTestId('price-speak')).toHaveCount(0);
});
