import { test, expect } from '@playwright/test';
const url = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=';
for (const id of [27,28,29,31,32,41]) test('Tableau marks in '+id, async ({page}) => {
  await page.goto(url+id);
  const selector = [31,41].includes(id) ? 'path[stroke="#4e79a7"]' : '[fill="#4e79a7"]';
  await expect(page.locator('main svg '+selector).first()).toBeVisible();
});
