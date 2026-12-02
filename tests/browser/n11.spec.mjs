// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n11.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=44';

test('dendrogram aligns every country at the right edge', async ({ page }) => {
  await page.goto(example);
  await expect(page.locator('svg circle')).toHaveCount(279);
  await expect(page.locator('svg path')).toHaveCount(278);
  await expect(page.locator('text.leaf')).toHaveCount(249);
  const leafX = await page.locator('text.leaf').evaluateAll(texts => [...new Set(texts.map(t => t.getAttribute('x')))]);
  expect(leafX).toHaveLength(1);
  await expect(page.locator('text.group', { hasText: 'Southern Asia' })).toHaveCount(1);
  await expect(page.locator('svg circle title').first()).toContainText('World');
});

test('a failed request reports the error', async ({ page }) => {
  await page.route('**/un_m49_hierarchy.csv', route => route.abort());
  await page.goto(example);
  await expect(page.getByRole('alert')).toBeVisible();
});
