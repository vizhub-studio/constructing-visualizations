import { test, expect } from '@playwright/test';
const url = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=';
test('responsive and clickable circles retain geometry and selection',async({page})=>{
  await page.setViewportSize({width:960,height:500});
  await page.goto(url+5);
  await expect(page.locator('svg circle')).toHaveCount(6);
  await expect(page.locator('svg circle').first()).toHaveAttribute('r','34');
  await page.goto(url+9);
  const marks=page.locator('svg circle');
  await expect(marks).toHaveCount(6);
  await marks.first().click();
  const fill=await marks.first().getAttribute('fill');
  await page.setViewportSize({width:480,height:250});
  await expect(marks.first()).toHaveAttribute('fill',fill);
});
test('scatterplot retains marks axes and labels',async({page})=>{
  await page.goto(url+8);
  await expect(page.locator('g.marks circle')).toHaveCount(342);
  await expect(page.locator('g.labels .title')).toHaveText('Palmer Penguins');
  await expect(page.locator('g.x-axis .tick').first()).toBeVisible();
  await expect(page.locator('g.y-axis .tick').first()).toBeVisible();
});
