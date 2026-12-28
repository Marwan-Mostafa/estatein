import { expect, test } from '@playwright/test';
import en from '../../src/i18n/en.json' with { type: 'json' };

// What a host answers for a page file that a newer version of the site replaced.
const missingFile = (route) => route.fulfill({ status: 404, body: 'Not found' });
const openAbout = (page) =>
  page.getByRole('banner').getByRole('link', { name: en.nav.about }).click();

test('a tab from before a new version reloads and shows the page', async ({ page }) => {
  await page.goto('/en');
  await page.route('**/assets/AboutPage-*.js', missingFile, { times: 1 });
  await openAbout(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.pages.about.title);
  await expect(page).toHaveURL('/en/about');
});

test('a file that stays missing shows the error page, without endless reloads', async ({
  page,
}) => {
  await page.goto('/en');
  await page.route('**/assets/AboutPage-*.js', missingFile);
  let loads = 0;
  page.on('load', () => {
    loads += 1;
  });
  await openAbout(page);
  await expect.poll(() => loads).toBe(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.errors.unexpected.title);
  await page.waitForTimeout(1000);
  expect(loads).toBe(1);
});
