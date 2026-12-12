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

test('chapter links, single view, preview and download', async ({ page }) => {
  await page.goto('./?page=diagrams&hideSidebar=1');
  await page.getByRole('link', { name: 'Chapter 7', exact: true }).press('Enter');
  await expect(page.locator('#chapter-7 h2')).toBeInViewport();
  await page.locator('#histogram-binning').getByText('View alone').click();
  await expect(page.locator('main figure')).toHaveCount(1);
  await page.getByLabel(/publication width/).check();
  const image = page.locator('main figure img');
  await expect(image).toHaveCSS('max-width', '528px');
  const pending = page.waitForEvent('download');
  await page.getByText('Download SVG').click();
  expect((await pending).suggestedFilename()).toBe('histogram-binning.svg');
  await page.getByText('All diagrams').click();
  await expect(page.locator('#histogram-binning')).toBeInViewport();
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto('./?page=diagrams&hideSidebar=1#ownership');
  await expect(page.locator('#ownership')).toBeInViewport();
  expect(await page.locator('main').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
});
