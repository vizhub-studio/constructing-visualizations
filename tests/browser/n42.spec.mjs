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

test('light mode, multiple brushes and resize preserve selected IDs', async ({page}) => {
  await page.goto(url+39);
  const overlays = page.locator('.brush .overlay');
  await expect(overlays).toHaveCount(3);
  await expect(page.locator('.baseline-lines path').first()).toHaveAttribute('stroke','#d0d0d0');
  await expect(page.locator('.marks path').first()).toHaveAttribute('stroke','#000');
  for (let i=0; i<2; i++) {
    const b = await overlays.nth(i).boundingBox();
    await page.mouse.move(b.x+b.width/2,b.y+b.height*.25);
    await page.mouse.down();
    await page.mouse.move(b.x+b.width/2,b.y+b.height*.75,{steps:10});
    await page.mouse.up();
  }
  const ids = () => page.locator('.marks path[visibility="visible"]').evaluateAll(xs => xs.map(x=>x.getAttribute('data-model-id')).sort());
  const selected = await ids();
  await page.setViewportSize({width:760,height:560});
  await expect.poll(ids).toEqual(selected);
  await page.getByRole('button',{name:'Clear filters'}).click();
  await expect(page.locator('.marks path[visibility="visible"]')).toHaveCount(335);
});
