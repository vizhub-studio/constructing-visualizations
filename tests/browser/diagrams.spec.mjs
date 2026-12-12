import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

test('diagram gallery loads independently of examples and supports navigation', async ({ page }) => {
  await page.goto('./');
  const diagrams = page.getByRole('button', { name: 'Diagrams', exact: true });
  await diagrams.click();
  await expect(page).toHaveURL(/page=diagrams/);
  await expect(diagrams).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('main figure')).toHaveCount(JSON.parse(readFileSync('docs/diagram-registry.json', 'utf8')).length);
  for (const image of await page.locator('main figure img').all()) {
    await expect.poll(() => image.evaluate(el => el.naturalWidth)).toBeGreaterThan(0);
  }
  await diagrams.press('ArrowUp');
  await expect(page).toHaveURL(/example=/);
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Diagrams', exact: true })).toBeVisible();
  await page.goto('./?page=diagrams#join-lifecycle');
  await expect(page.locator('#join-lifecycle')).toBeInViewport();
  await page.goto('./?page=diagrams#animation-frame-throttling');
  await expect(page.locator('#animation-frame-throttling')).toBeInViewport();
  const response = await page.request.get('./diagrams/animation-frame-throttling.svg');
  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toContain('xmlns="http://www.w3.org/2000/svg"');
  await page.keyboard.press('Escape');
  await expect(diagrams).toHaveCount(0);
});
