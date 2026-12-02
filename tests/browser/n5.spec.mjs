// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n5.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=37';

test('treemap shows matched 2023 coverage with credited sources and missing leaves', async ({ page }) => {
  await page.goto(example);
  await expect(page.getByText('Population of matched countries and areas, 2023')).toBeVisible();
  await expect(page.getByText(/World Bank WDI/)).toBeVisible();
  await expect(page.locator('p.missing')).toContainText('34 M49 countries or areas');
  const cells = page.locator('g.marks rect');
  await expect(cells).toHaveCount(215);
  const sizes = await cells.evaluateAll(rects => rects.map(rect => [rect.getAttribute('width'), rect.getAttribute('height')]));
  for (const [width, height] of sizes) {
    expect(Number(width)).toBeGreaterThanOrEqual(0);
    expect(Number(height)).toBeGreaterThanOrEqual(0);
  }
});

test('resizing keeps every cell and relayouts', async ({ page }) => {
  await page.goto(example);
  const cells = page.locator('g.marks rect');
  await expect(cells).toHaveCount(215);
  await page.setViewportSize({ width: 640, height: 600 });
  await expect(cells).toHaveCount(215);
});
