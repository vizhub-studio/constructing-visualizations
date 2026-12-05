import { test, expect } from '@playwright/test';
const url = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=';
test('axis filters update before release and clear restores counts',async ({page})=>{
  await page.goto(url+39);
  const brushes=page.locator('.brush .overlay');
  await expect(brushes).toHaveCount(3);
  const count=page.locator('.count');
  const initial=await count.textContent();
  const box=await brushes.first().boundingBox();
  await page.mouse.move(box.x+box.width/2,box.y+box.height*.2);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width/2,box.y+box.height*.6,{steps:5});
  await expect(count).not.toHaveText(initial);
  await page.mouse.up();
  await page.getByRole('button',{name:'Clear filters'}).click();
  await expect(count).toHaveText(initial);
  const paths=page.locator('.marks path');
  await expect(paths).toHaveCount(Number(initial.split('/')[0].trim()));
});
