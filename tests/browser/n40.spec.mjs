import { test, expect } from '@playwright/test';
const url = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=';
test('interrupted layout changes preserve the leaf identities', async ({page}) => {
  await page.goto(url+36);
  const nodes = page.locator('svg circle');
  await expect(nodes.first()).toHaveAttribute('fill','#000');
  const names = () => nodes.locator('title').allTextContents();
  const initial = await names();
  await page.getByLabel('Radial',{exact:true}).check();
  await page.getByLabel('Cartesian',{exact:true}).check();
  await page.getByLabel('Radial',{exact:true}).check();
  await expect(page.locator('svg')).toHaveAttribute('aria-label',/radial/);
  expect(await names()).toEqual(initial);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByLabel('Cartesian',{exact:true}).check();
  await expect(nodes.first()).toHaveAttribute('cy','35');
});
