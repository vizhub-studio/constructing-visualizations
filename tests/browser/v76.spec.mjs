import { test, expect } from '@playwright/test';

test('grid picks the low left rate, clears on leave and adapts to resize', async ({ page }) => {
  await page.route('**/fred_macro.csv', route => route.fulfill({
    contentType: 'text/csv',
    body: 'date,fed_funds_rate,treasury_10y\n2020-01-01,1,5\n2020-02-01,2,6\n',
  }));
  await page.goto('http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=41');
  const plot = page.getByTestId('lookup-area');
  for (const width of [1000, 600]) {
    await page.setViewportSize({ width, height: 600 });
    await expect(plot).toBeVisible();
    const bounds = await plot.boundingBox();
    await plot.hover({ position: { x: 2, y: Math.floor(bounds.height * 5 / 6) } });
    await expect(page.locator('output')).toHaveText('Federal funds rate · 2020-01-01 · 1%');
    await page.mouse.move(0, 0);
    await expect(page.locator('output')).toHaveText('');
  }
});
