// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n3.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=38';

test('three-by-three county matrix with per-panel counts and labeled axes', async ({ page }) => {
  await page.goto(example);
  await expect(page.locator('g.cell')).toHaveCount(9);
  await expect(page.locator('text.count')).toHaveCount(6);
  await expect(page.locator('text.count').first()).toHaveText('n = 3,144');
  await expect(page.locator('circle')).toHaveCount(6 * 3144);
  await expect(page.locator('text.label', { hasText: 'Below poverty' })).toBeVisible();
  await expect(page.locator('text.label', { hasText: 'ACS 2019–2023' })).toBeVisible();
  await expect(page.locator('p.summary')).toContainText('3,144 counties');
});

test('resizing keeps every point inside its panel', async ({ page }) => {
  await page.goto(example);
  await expect(page.locator('circle')).toHaveCount(6 * 3144);
  await page.setViewportSize({ width: 700, height: 700 });
  const outside = await page.locator('g.cell').evaluateAll(cells => cells.flatMap(cell => {
    const frame = cell.querySelector('rect');
    const max = Number(frame.getAttribute('x')) + Number(frame.getAttribute('width')) + 1;
    return [...cell.querySelectorAll('circle')].filter(circle =>
      Number(circle.getAttribute('cx')) > max || Number(circle.getAttribute('cy')) > max);
  }).length);
  expect(outside).toBe(0);
});

test('a failed request reports the error', async ({ page }) => {
  await page.route('**/cdc_places.csv', route => route.abort());
  await page.goto(example);
  await expect(page.getByRole('alert')).toBeVisible();
});
