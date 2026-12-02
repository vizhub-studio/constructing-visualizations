// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q11.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('Cartesian and radial modes render the same country hierarchy', async ({ page }) => {
  await page.goto(example(36));
  const nodes = page.locator('svg circle');
  await expect(nodes.first()).toBeVisible();
  const count = await nodes.count();
  const link = page.locator('svg path').first();
  const cartesian = await link.getAttribute('d');
  await page.getByRole('radio',{name:'Radial'}).check();
  await expect(link).not.toHaveAttribute('d',cartesian);
  await expect(nodes).toHaveCount(count);
  await page.getByRole('radio',{name:'Cartesian'}).check();
  await expect(link).toHaveAttribute('d',cartesian);
});
test('treemap tooltips retain island, species and count', async ({ page }) => {
  await page.goto(example(37));
  await expect(page.locator('rect title').first()).toHaveText(/.+ \/ .+: \d+/);
});
