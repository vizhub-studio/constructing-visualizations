import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const registry = JSON.parse(readFileSync('docs/example-registry.json', 'utf8'));
const ordered = [...registry].sort((a,b) =>
  a.chapter - b.chapter || a.teachingOrder - b.teachingOrder);
const ids = ordered.map(e => String(Number(e.id)));
for (const entry of registry) {
  const id = String(Number(entry.id));
  test('stable numeric deep link ' + id, async ({page}) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('?example=' + id);
    await expect(page.locator('[data-example-id="' + id + '"]'))
      .toHaveAttribute('aria-current', 'page');
    await expect(page.getByText('Example not found')).toHaveCount(0);
    if (entry.vizhub?.url)
      await expect(page.getByRole('link', {name:'Open in VizHub'}))
        .toHaveAttribute('href', entry.vizhub.url);
    expect(errors).toEqual([]);
  });
}
test('navigation order, default and sidebar behavior remain stable', async ({page}) => {
  await page.goto('./');
  const nav = page.getByRole('navigation', {name:'Examples'});
  await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  expect(await nav.locator('[data-example-id]').evaluateAll(
    buttons => buttons.map(b => b.dataset.exampleId))).toEqual(ids);
  await nav.locator('[data-example-id="' + ids[0] + '"]').click();
  await expect(page).toHaveURL(/example=1(?:&|$)/);
  await page.keyboard.press('ArrowDown');
  await expect(nav.locator('[aria-current="page"]'))
    .toHaveAttribute('data-example-id', ids[1]);
  await page.goto('?example=' + ids[1] + '&hideSidebar=true');
  await expect(nav).toHaveCount(0);
  await expect(page.getByText('Example not found')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(nav).toBeVisible();
});
