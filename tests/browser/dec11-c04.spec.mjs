import { test, expect } from '@playwright/test';
test('033 uses thin black county borders', async ({ page }) => {
  await page.goto('?hideSidebar=true&example=33');
  const county = page.locator('svg path[stroke-width="0.2"]').first();
  await expect(county).toBeVisible();
  await expect(county).toHaveAttribute('stroke', 'black');
});
test('052 fills the capture with two grayscale views', async ({ page }) => {
  await page.setViewportSize({ width: 960, height: 750 });
  await page.goto('?hideSidebar=true&example=52');
  const map = page.getByRole('img', {name: /reported migrant incidents/});
  const histogram = page.getByRole('img', {name: /Monthly total/});
  await expect(map.locator('circle').first()).toHaveAttribute('fill', '#252525');
  await expect(histogram.locator('rect[fill="#555555"]').first()).toBeVisible();
  const box = await histogram.boundingBox();
  expect(box.y + box.height).toBeGreaterThan(710);
});
