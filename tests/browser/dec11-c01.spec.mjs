import { test, expect } from '@playwright/test';
test('009 pointer selection has no outline, keyboard focus stays visible', async ({ page }) => {
  await page.goto('?hideSidebar=true&example=9');
  const circle = page.locator('g.marks circle').first();
  await circle.click();
  await expect(circle).toHaveAttribute('aria-pressed', 'true');
  await expect(circle).toHaveCSS('outline-style', 'none');
  await page.keyboard.press('Tab');
  await expect(page.locator('g.marks circle:focus')).toHaveCSS('outline-style', 'solid');
});
test('010 has ten large circles inside the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 960, height: 500 });
  await page.goto('?hideSidebar=true&example=10');
  const circles = page.locator('svg circle');
  await expect(circles).toHaveCount(10);
  await expect(circles.first()).toHaveAttribute('r', '34');
  expect(await circles.evaluateAll(nodes => nodes.every(n => {
    const b = n.getBoundingClientRect(), s = n.ownerSVGElement.getBoundingClientRect();
    return b.left >= s.left && b.right <= s.right && b.top >= s.top && b.bottom <= s.bottom;
  }))).toBe(true);
});
