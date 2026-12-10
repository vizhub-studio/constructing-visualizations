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

test('the plot exposes its controls and 40 px overlay consistently', async ({ page }) => {
  await page.goto('http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=41');
  const chart = page.getByRole('group', { name: 'Two monthly US interest rates' });
  await expect(chart.getByTestId('lookup-area')).toBeVisible();
  await page.keyboard.press('v');
  const overlay = chart.getByTestId('voronoi-overlay');
  await expect(overlay.locator('path')).toBeVisible();
  const defaultCells = await overlay.locator('rect').count();
  const menu = page.getByRole('combobox', { name: 'Grid cell size' });
  await menu.selectOption('40');
  await expect.poll(() => overlay.locator('rect').count()).toBeLessThan(defaultCells);
  await menu.focus();
  await page.keyboard.press('v');
  await expect(overlay).toBeVisible();
  await chart.getByTestId('lookup-area').hover();
  await expect(page.locator('output')).toHaveText(/\d{4}-\d{2}-\d{2} · [\d.]+%/);
});
