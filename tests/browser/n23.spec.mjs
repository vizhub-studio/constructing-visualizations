import { test, expect } from '@playwright/test';
test('V toggles overlay and keeps hover working', async ({ page }) => {
  await page.goto('http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=41');
  const area = page.getByTestId('lookup-area'), overlay = page.getByTestId('voronoi-overlay');
  await expect(area).toBeVisible(); await expect(overlay).toHaveCount(0);
  await page.keyboard.press('v'); await expect(overlay.locator('path')).toHaveCount(1);
  await area.hover({ position: { x: 20, y: 20 } }); await expect(page.locator('output')).toContainText('%');
  await page.locator('select').focus(); await page.keyboard.press('v'); await expect(overlay).toHaveCount(1);
  await page.locator('select').evaluate(el => el.blur()); await page.keyboard.press('v'); await expect(overlay).toHaveCount(0);
});
