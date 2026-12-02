// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q04.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

for (const id of [27, 28, 29]) {
  test('Penguin composition ' + id, async ({ page }) => {
    await page.goto(example(id));
    const bars = page.locator('svg rect');
    await expect(bars).toHaveCount(9);
    await expect(page.getByText('Island', { exact: true })).toBeVisible();
    if (id !== 29) return;
    const totals = await bars.evaluateAll(nodes => {
      const sums = new Map();
      for (const node of nodes) {
        const { x, height } = node.getBBox();
        sums.set(x, (sums.get(x) ?? 0) + height);
      }
      return [...sums.values()];
    });
    expect(totals.length).toBe(3);
    expect(totals[0]).toBeGreaterThan(0);
    for (const total of totals) expect(total).toBeCloseTo(totals[0], 3);
    await expect(page.getByText('100%', { exact: true })).toBeVisible();
  });
}
