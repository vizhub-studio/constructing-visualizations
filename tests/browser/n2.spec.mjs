// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n2.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=42';

test('three ranked language bars with the total shown separately', async ({ page }) => {
  await page.goto(example);
  const bars = page.locator('g.marks rect');
  await expect(bars).toHaveCount(3, { timeout: 30000 });
  const ticks = page.locator('g.y-axis .tick text');
  await expect(ticks).toHaveText(['Swedish', 'Other (residual category)', 'Finnish']);
  await expect(page.locator('text.total')).toContainText('30,129');
  await expect(page.locator('g.marks text.value')).toHaveText(['25,986', '2,738', '1,405']);
  const widths = await bars.evaluateAll(rects => rects.map(rect => Number(rect.getAttribute('width'))));
  expect(widths[0]).toBeGreaterThan(widths[1]);
  expect(widths[1]).toBeGreaterThan(widths[2]);
  await expect(page.locator('text.source')).toContainText('UNSD');
});

test('a failed request reports the error', async ({ page }) => {
  await page.route('**/un_population_by_language.csv', route => route.abort());
  await page.goto(example);
  await expect(page.getByRole('alert')).toBeVisible();
});
