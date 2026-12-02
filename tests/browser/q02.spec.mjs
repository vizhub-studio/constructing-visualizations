// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q02.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('each of the eight responsive panels illustrates five marks', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto(example(25));
  await expect(page.locator('figure')).toHaveCount(8);
  for (const panel of await page.locator('figure').all()) {
    await expect(panel.locator('path')).toHaveCount(5);
    await expect(panel.locator('figcaption')).toBeVisible();
  }
  const sizePanel = page.locator('figure').filter({ hasText: 'Size (area)' });
  const shapes = await sizePanel.locator('path').evaluateAll(paths => paths.map(p => p.getAttribute('d')));
  expect(new Set(shapes).size).toBe(5);
});
