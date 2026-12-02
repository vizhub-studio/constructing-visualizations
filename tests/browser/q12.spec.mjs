// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q12.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('axis filters survive resize and can be cleared', async ({ page }) => {
  await page.goto(example(39));
  const summary = page.getByText(/^\d+ \/ \d+ complete matching rows$/);
  await expect(summary).toBeVisible();
  const initial = await summary.textContent();
  const brush = page.locator('rect.overlay').first();
  await expect(brush).toBeVisible();
  const {x,y,width,height} = await brush.boundingBox();
  await page.mouse.move(x+width/2,y+height*0.3);
  await page.mouse.down();
  await page.mouse.move(x+width/2,y+height*0.6,{steps:5});
  await page.mouse.up();
  await expect(summary).not.toHaveText(initial);
  const filtered = await summary.textContent();
  await page.setViewportSize({width:500,height:600});
  await expect(page.locator('rect.selection').first()).toBeVisible();
  await expect(summary).toHaveText(filtered);
  await page.getByRole('button',{name:'Clear filters'}).click();
  await expect(summary).toHaveText(initial);
});
test('matrix labels the four fields and draws only finite coordinates', async ({ page }) => {
  await page.goto(example(38));
  await expect(page.locator('g.cell')).toHaveCount(16);
  const dots = page.locator('svg circle');
  await expect(dots.first()).toBeVisible();
  expect(await dots.evaluateAll(nodes => nodes.every(n => ['cx','cy'].every(key =>
    n.hasAttribute(key) && Number.isFinite(Number(n.getAttribute(key))))))).toBe(true);
});
