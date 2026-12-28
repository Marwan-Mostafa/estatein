import { expect, test } from '@playwright/test';
import ar from '../../src/i18n/ar.json' with { type: 'json' };
import en from '../../src/i18n/en.json' with { type: 'json' };
import { expectNoAxeViolations, expectNoSidewaysScroll, failOnPageErrors } from './helpers.js';

const LOCALES = [
  { lang: 'en', dir: 'ltr', copy: en.styleGuide },
  { lang: 'ar', dir: 'rtl', copy: ar.styleGuide },
];

test.beforeEach(({ page }) => failOnPageErrors(page));

for (const { lang, dir, copy } of LOCALES) {
  test.describe(lang, () => {
    test('sets the language, direction and title', async ({ page }) => {
      await page.goto(`/${lang}/style-guide`);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('html')).toHaveAttribute('dir', dir);
      await expect(page).toHaveTitle(copy.metaTitle);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(copy.title);
    });

    test('shows form errors, focuses the first one, and accepts valid values', async ({ page }) => {
      await page.goto(`/${lang}/style-guide`);
      const submit = page.getByRole('button', { name: copy.form.submit }).last();
      await submit.click();
      await expect(page.locator('[name=name]')).toBeFocused();
      await expect(page.getByText(copy.form.errors.terms)).toBeVisible();
      await expectNoAxeViolations(page);

      await page.locator('[name=name]').fill('Sara');
      await page.locator('[name=email]').fill('sara@example.com');
      await page.locator('[name=type]').selectOption('villa');
      await page.locator('[name=contact][value=email]').check();
      await page.locator('[name=message]').fill('Hello');
      await page.locator('[name=terms]').check();
      await submit.click();
      await expect(page.getByText(copy.form.success)).toBeVisible();
      await expectNoAxeViolations(page);
    });

    test('never scrolls sideways', async ({ page }) => {
      await page.goto(`/${lang}/style-guide`);
      await expectNoSidewaysScroll(page);
    });

    test('shows a focus indicator on every control', async ({ page }) => {
      await page.goto(`/${lang}/style-guide`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const controls = await page
        .locator('a:visible, button:enabled:visible, input:visible, select, textarea')
        .count();
      // Tab stops once per radio group, and this group has two radios.
      for (let i = 0; i < controls - 1; i += 1) {
        await page.keyboard.press('Tab');
        const visible = await page.evaluate(() => {
          const outlined = (el) => el && getComputedStyle(el).outlineStyle === 'solid';
          const active = document.activeElement;
          return (
            active !== document.body && (outlined(active) || outlined(active.closest('label')))
          );
        });
        expect(visible, `tab stop ${i + 1}`).toBe(true);
      }
    });
  });
}

test('loads the Arabic font for Arabic text', async ({ page }) => {
  await page.goto('/ar/style-guide');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
  });
  expect(loaded.join()).toContain('IBM Plex Sans Arabic');
  expect(loaded.join()).toContain('Urbanist Variable');
});
