import { expect, test } from '@playwright/test';
import ar from '../../src/i18n/ar.json' with { type: 'json' };
import en from '../../src/i18n/en.json' with { type: 'json' };
import { expectNoAxeViolations, expectNoSidewaysScroll, failOnPageErrors } from './helpers.js';

const PAGES = [
  { path: '', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/properties', key: 'properties' },
  { path: '/services', key: 'services' },
  { path: '/contact', key: 'contact' },
  { path: '/terms', key: 'terms' },
];
const LOCALES = { en, ar };
const PHONE = { width: 390, height: 844 };

const heading = (page) => page.getByRole('heading', { level: 1 });
const mainNav = (page, copy) =>
  page.getByRole('navigation', { name: copy.layout.mainNav, exact: true });

for (const [lang, copy] of Object.entries(LOCALES)) {
  test.describe(lang, () => {
    test.beforeEach(({ page }) => failOnPageErrors(page));

    for (const { path, key } of PAGES) {
      test(`${key} has its title, no axe violations and no sideways scroll`, async ({ page }) => {
        await page.goto(`/${lang}${path}`);
        await expect(heading(page)).toHaveText(copy.pages[key].title);
        await expect(page).toHaveTitle(copy.pages[key].metaTitle);
        if (key === 'home') await expect(page.getByRole('article').first()).toBeVisible();
        await expectNoAxeViolations(page);
        await expectNoSidewaysScroll(page);
      });
    }

    test('main navigation opens every page and marks the current one', async ({ page }) => {
      await page.goto(`/${lang}`);
      const nav = mainNav(page, copy);
      for (const key of ['about', 'properties', 'services', 'home']) {
        const link = nav.getByRole('link', { name: copy.nav[key], exact: true });
        await link.click();
        await expect(heading(page)).toHaveText(copy.pages[key].title);
        await expect(link).toHaveAttribute('aria-current', 'page');
        await expect(nav.locator('[aria-current=page]')).toHaveCount(1);
        await expect(page.locator('main')).toBeFocused();
      }
    });

    test('mobile menu opens, closes with Escape, and navigates', async ({ page }) => {
      await page.setViewportSize(PHONE);
      await page.goto(`/${lang}`);
      const openButton = page.getByRole('button', { name: copy.layout.openMenu });
      const menu = page.getByRole('dialog', { name: copy.layout.menu });

      await openButton.click();
      await expect(menu).toBeVisible();
      await expectNoAxeViolations(page);
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(openButton).toBeFocused();

      await openButton.click();
      await menu.getByRole('link', { name: copy.nav.contact }).click();
      await expect(menu).toBeHidden();
      await expect(heading(page)).toHaveText(copy.pages.contact.title);
      await expect(page.locator('main')).toBeFocused();
    });

    test('unknown page keeps the layout', async ({ page }) => {
      await page.goto(`/${lang}/nothing-here`);
      await expect(heading(page)).toHaveText(copy.errors.notFound.title);
      await page.getByRole('link', { name: copy.errors.backHome }).click();
      await expect(heading(page)).toHaveText(copy.pages.home.title);
    });
  });
}

test.describe('shared behavior', () => {
  test.beforeEach(({ page }) => failOnPageErrors(page));

  test('switching language keeps the page, query, hash and scroll', async ({ page }) => {
    await page.goto('/en/services?from=ad');
    await expect(heading(page)).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 60));
    await page.getByRole('link', { name: 'العربية' }).click();
    await expect(page).toHaveURL('/ar/services?from=ad');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('link', { name: 'English' })).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(60);
    await page.goBack();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');

    await page.goto('/en/about#team');
    await page.getByRole('link', { name: 'العربية' }).click();
    await expect(page).toHaveURL('/ar/about#team');
  });

  test('footer links scroll to their section and focus it', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('contentinfo').getByRole('link', { name: 'Our Team' }).click();
    await expect(page).toHaveURL('/en/about#team');
    await expect(page.locator('#team')).toBeInViewport();
    await expect(page.locator('#team')).toBeFocused();
  });

  test('opening a link with a hash scrolls to the section', async ({ page }) => {
    await page.goto('/en/about#clients');
    await expect(page.locator('#clients')).toBeInViewport();
  });

  test('a new page starts at the top, and back restores the scroll', async ({ page }) => {
    await page.goto('/en/about');
    await expect(heading(page)).toBeVisible();
    await page.getByRole('contentinfo').getByRole('link', { name: 'Terms & Conditions' }).click();
    await expect(heading(page)).toHaveText(en.pages.terms.title);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await page.goBack();
    await expect(heading(page)).toHaveText(en.pages.about.title);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  });

  test('the announcement stays closed for the session and focus is not lost', async ({ page }) => {
    await page.goto('/en');
    const bar = page.getByRole('complementary', { name: 'Announcement' });
    await bar.getByRole('button', { name: 'Close announcement' }).click();
    await expect(bar).toBeHidden();
    await expect(page.getByRole('banner')).toBeFocused();
    await page.reload();
    await expect(heading(page)).toBeVisible();
    await expect(bar).toBeHidden();
  });

  test('the skip link moves past the header', async ({ page }) => {
    await page.goto('/en');
    await expect(heading(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
  });

  for (const [name, size] of Object.entries({
    phone: PHONE,
    desktop: { width: 1440, height: 900 },
  })) {
    test(`the header stays on a ${name} and hides nothing that has focus`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto('/en/about#clients');
      const header = page.getByRole('banner');
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
      const { y, height } = await header.boundingBox();
      expect(y).toBe(0);
      const title = await page.locator('#clients h2').boundingBox();
      expect(title.y).toBeGreaterThanOrEqual(height);

      // Backwards from the footer, so the browser scrolls up to each control.
      await page.getByRole('contentinfo').getByRole('link').first().focus();
      for (let step = 0; step < 15; step += 1) {
        await page.keyboard.press('Shift+Tab');
        const top = await page.evaluate(() => {
          const { activeElement } = document;
          return activeElement.closest('header') ? null : activeElement.getBoundingClientRect().top;
        });
        if (top !== null) expect(top).toBeGreaterThanOrEqual(height);
      }

      // Focus inside the header leaves the page where it is.
      const scroll = await page.evaluate(() => window.scrollY);
      expect(scroll).toBeGreaterThan(500);
      await header.getByRole('link').first().focus();
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => window.scrollY)).toBe(scroll);
    });
  }

  test('the header scrolls away in a low window', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto('/en');
    await expect(heading(page)).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(page.getByRole('banner')).not.toBeInViewport();
  });

  test('an open menu closes when the screen becomes wide', async ({ page }) => {
    await page.setViewportSize(PHONE);
    await page.goto('/en');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(mainNav(page, en)).toBeVisible();
  });

  test('the newsletter form confirms a valid email', async ({ page }) => {
    await page.goto('/en');
    await page.getByLabel(en.layout.newsletter.label).fill('sara@example.com');
    await page.keyboard.press('Enter');
    await expect(page.getByText(en.layout.newsletter.success)).toBeVisible();
  });
});

test('an unsupported language opens the site in a supported one', async ({ page }) => {
  await page.goto('/fr/about');
  await expect(page).toHaveURL('/en/about');
  await expect(heading(page)).toHaveText(en.pages.about.title);
  await page.goto('/a/b/c');
  await expect(heading(page)).toHaveText(en.errors.notFound.title);
});

test.describe('first visit', () => {
  test.use({ locale: 'ar-EG' });
  test('opens the browser language', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/ar');
  });
});
