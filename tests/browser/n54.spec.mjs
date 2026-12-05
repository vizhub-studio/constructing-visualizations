import { test, expect } from '@playwright/test';
const url = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;
test('brush is grayscale', async ({ page }) => {
  await page.goto(url(18));
  const overlay = page.locator('.overlay').first();
  await expect(overlay).toBeVisible();
  const b = await overlay.boundingBox();
  await page.mouse.move(b.x+b.width/4,b.y+b.height/4);
  await page.mouse.down();
  await page.mouse.move(b.x+b.width*.7,b.y+b.height*.7,{steps:10});
  await page.mouse.up();
  await expect(page.locator('.selection').first()).toHaveAttribute('fill','#000000');
  await expect(page.locator('.selection').first()).toHaveAttribute('stroke','#666666');
});
