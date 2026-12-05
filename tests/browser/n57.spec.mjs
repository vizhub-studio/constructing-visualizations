import { test, expect } from '@playwright/test';
const url = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;
test('record filtering does not resize charts', async ({page}) => {
  await page.goto(url(24));
  const charts = page.locator('main > div.grid');
  const table = page.locator('main > section');
  await expect(table.locator('tbody tr').first()).toBeVisible();
  const before = await charts.boundingBox();
  const lower = await table.boundingBox();
  expect(Math.abs(before.height-2*lower.height)).toBeLessThan(3);
  const b = await charts.locator('.overlay').first().boundingBox();
  await page.mouse.move(b.x+2,b.y+b.height/2);
  await page.mouse.down();
  await page.mouse.move(b.x+15,b.y+b.height/2,{steps:5});
  await page.mouse.up();
  expect(Math.abs((await charts.boundingBox()).height-before.height)).toBeLessThan(2);
  expect(Math.abs((await table.boundingBox()).height-lower.height)).toBeLessThan(2);
});
