// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q10.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('resizing reuses the marks and keeps nodes inside the new bounds', async ({ page }) => {
  await page.goto(example(35));
  const circles = page.locator('svg circle');
  await expect(circles).toHaveCount(10);
  await page.setViewportSize({width: 360,height: 450});
  await expect(page.locator('svg')).toHaveAttribute('width','360');
  await expect.poll(() => circles.evaluateAll(nodes => nodes.every(node => {
    const x = Number(node.getAttribute('cx')), y = Number(node.getAttribute('cy'));
    return x >= 20 && x <= 340 && y >= 20 && y <= 430;
  }))).toBe(true);
  await expect(page.locator('svg line')).toHaveCount(11);
});
