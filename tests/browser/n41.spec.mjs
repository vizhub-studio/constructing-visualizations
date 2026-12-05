import { test, expect } from '@playwright/test';
const url = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=';
test('one brush highlights matching counties across projections and resize', async ({page}) => {
  await page.goto(url+38);
  const overlays = page.locator('g.brush .overlay');
  await expect(overlays).toHaveCount(6);
  const box = await overlays.first().boundingBox();
  await page.mouse.move(box.x+box.width*.25,box.y+box.height*.25);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width*.75,box.y+box.height*.75,{steps:4});
  await page.mouse.up();
  const ids = () => page.locator('circle[opacity="0.85"]').evaluateAll(nodes =>
    [...new Set(nodes.map(n => n.__data__.fips))].sort());
  const selected = await ids();
  expect(selected.length).toBeGreaterThan(0);
  await page.setViewportSize({width:760,height:560});
  expect(await ids()).toEqual(selected);
  await overlays.nth(1).click({position:{x:4,y:4}});
  await expect(page.locator('circle[opacity="0.035"]')).toHaveCount(0);
});

test('matrix has a single simple title', async ({page}) => {
  await page.goto(url+38);
  await expect(page.locator('g.cell')).toHaveCount(9);
  await expect(page.locator('text.title')).toHaveText('US county indicators');
  await expect(page.locator('header, footer, .summary')).toHaveCount(0);
});
