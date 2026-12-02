// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q03.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('ten countries appear in descending population order', async ({ page }) => {
  await page.goto(example(26));
  const bars = page.locator('svg rect');
  await expect(bars).toHaveCount(10);
  await expect(bars.first()).toHaveAttribute('fill', 'black');
  const widths = await bars.evaluateAll(nodes => nodes.map(node => Number(node.getAttribute('width'))));
  expect(widths).toEqual([...widths].sort((a,b) => b-a));
  await expect(page.getByText('Country', { exact: true })).toBeVisible();
  await expect(page.getByText('Population', { exact: true })).toBeVisible();
});
