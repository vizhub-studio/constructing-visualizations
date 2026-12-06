import { test, expect } from '@playwright/test';
const url = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;
test('species bars stay black across measures', async ({ page }) => {
  await page.goto(url(16));
  const bars = page.locator('.bars rect');
  await expect(bars).toHaveCount(3);
  const menu = page.locator('select');
  for (const value of await menu.locator('option').evaluateAll(xs => xs.map(x => x.value))) {
    await menu.selectOption(value);
    await expect(bars.first()).toHaveAttribute('fill', 'black');
    expect(await bars.evaluateAll(xs => xs.map(x => x.getAttribute('fill')))).toEqual(['black','black','black']);
  }
});
