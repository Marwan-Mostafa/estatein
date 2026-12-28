import { expect, test } from '@playwright/test';
import ar from '../../src/i18n/ar.json' with { type: 'json' };
import en from '../../src/i18n/en.json' with { type: 'json' };
import { expectNoAxeViolations, failOnPageErrors } from './helpers.js';

const LOCALES = { en, ar };

const carousel = (page, label) => {
  const group = page.getByRole('group', { name: label, exact: true });
  return {
    group,
    cards: group.getByRole('list', { name: label, exact: true }).locator('> li'),
    counter: group.getByRole('status'),
  };
};
const arrow = (page, copy, name, label) =>
  page.getByRole('button', { name: copy.carousel[name].replace('{{label}}', label), exact: true });

for (const [lang, copy] of Object.entries(LOCALES)) {
  test.describe(lang, () => {
    test.beforeEach(({ page }) => failOnPageErrors(page));

    test('carousel arrows move through the pages and stop at the ends', async ({ page }) => {
      await page.goto(`/${lang}`);
      const label = copy.pages.home.sections['featured-properties'];
      const { cards, counter } = carousel(page, label);
      const previous = arrow(page, copy, 'previous', label);
      const next = arrow(page, copy, 'next', label);
      await expect(cards).toHaveCount(6);
      await expect(counter).toContainText(/01.*02/);
      await expect(previous).toHaveAttribute('aria-disabled', 'true');
      await expect(cards.nth(3)).not.toBeInViewport();

      await next.click();
      await expect(counter).toContainText(/02.*02/);
      await expect(cards.nth(3)).toBeInViewport({ ratio: 0.3 });
      await expect(cards.nth(0)).not.toBeInViewport();
      await expect(next).toHaveAttribute('aria-disabled', 'true');
      await expect(next).toBeFocused();

      await previous.click();
      await expect(counter).toContainText(/01.*02/);
      await expect(cards.nth(0)).toBeInViewport({ ratio: 0.3 });
    });

    test('a phone shows one card at a time, and quick presses add up', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`/${lang}`);
      const label = copy.pages.home.sections.testimonials;
      const { cards, counter } = carousel(page, label);
      await expect(counter).toContainText(/01.*06/);
      const next = arrow(page, copy, 'next', label);
      await next.click();
      await next.click();
      await expect(counter).toContainText(/03.*06/);
      await expect(cards.nth(2)).toBeInViewport({ ratio: 0.3 });
    });

    test('"view all" shows every card, and "less" goes back', async ({ page }) => {
      await page.goto(`/${lang}`);
      const section = page.locator('#testimonials');
      await section.getByRole('button', { name: copy.testimonials.viewAll }).click();
      await expect(section.getByRole('figure')).toHaveCount(6);
      await expect(section.getByRole('status')).toHaveCount(0);
      const less = section.getByRole('button', { name: copy.carousel.showLess });
      await expect(less).toBeFocused();
      await less.click();
      await expect(section.getByRole('status')).toBeVisible();
    });

    test('"view all" keeps the focus on a phone too', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`/${lang}`);
      const section = page.locator('#testimonials');
      await section.getByRole('button', { name: copy.testimonials.viewAll }).click();
      await expect(section.getByRole('button', { name: copy.carousel.showLess })).toBeFocused();
    });

    test('a question opens and closes its answer', async ({ page }) => {
      await page.goto(`/${lang}/properties/seaside-serenity-villa`);
      const [first] = copy.faq.items;
      const card = page.locator('#faq').getByRole('article').first();
      await expect(card.getByText(first.answer)).toBeHidden();
      const button = card.getByRole('button', { name: `${copy.faq.readMore} ${first.question}` });
      await button.click();
      await expect(card.getByText(first.answer)).toBeVisible();
      await expectNoAxeViolations(page);
      await card.getByRole('button').click();
      await expect(card.getByText(first.answer)).toBeHidden();
    });

    test('the office filter shows one region', async ({ page }) => {
      await page.goto(`/${lang}/contact`);
      const copyOffices = copy.pages.contact.officeList;
      const offices = page.locator('#offices');
      await expect(offices.getByRole('article')).toHaveCount(4);
      const international = offices.getByRole('button', { name: copyOffices.international });
      await international.click();
      await expect(international).toHaveAttribute('aria-pressed', 'true');
      await expect(offices.getByRole('article')).toHaveCount(2);
      await expect(offices.getByText(copyOffices.items.cairo.address)).toBeVisible();
      await expect(offices.getByText(copyOffices.items.regional.address)).toBeHidden();
    });

    test('the contact form checks its fields, then thanks the visitor', async ({ page }) => {
      await page.goto(`/${lang}/contact`);
      const { labels, errors, submit, sentTitle } = copy.forms;
      const form = page.getByRole('form', { name: copy.pages.contact.sections['contact-form'] });
      await form.getByRole('button', { name: submit }).click();
      await expect(form.getByLabel(labels.firstName)).toBeFocused();
      await expect(form.getByText(errors.message)).toBeVisible();

      await form.getByLabel(labels.firstName).fill('Sara');
      await form.getByLabel(labels.lastName).fill('Ali');
      await form.getByLabel(labels.email).fill('sara@example.com');
      await form.getByLabel(labels.phone).fill('+20 100 000 0000');
      await form.getByLabel(labels.inquiryType).selectOption('investment');
      await form.getByLabel(labels.message).fill('Hello');
      await form.getByRole('checkbox').check();
      await form.getByRole('button', { name: submit }).click();
      await expect(
        page.getByRole('heading', { name: sentTitle.replace('{{name}}', 'Sara') }),
      ).toBeFocused();
    });
  });
}

test('the home page explains a failed request and recovers', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('estatein:fail-requests', '1'));
  await page.goto('/en');
  const section = page.locator('#featured-properties');
  await expect(section.getByRole('alert')).toContainText(en.results.errorTitle);
  await page.evaluate(() => sessionStorage.removeItem('estatein:fail-requests'));
  await section.getByRole('button', { name: en.results.retry }).click();
  await expect(section.getByRole('article')).toHaveCount(6);
});

test('links lead to the right place', async ({ page }) => {
  failOnPageErrors(page);
  await page.goto('/en');
  await page.locator('#features').getByRole('link', { name: en.quickLinks.management }).click();
  await expect(page).toHaveURL('/en/services#property-management');
  await expect(page.locator('#property-management')).toBeInViewport();

  await page.getByRole('contentinfo').getByRole('link', { name: en.footer.closing }).click();
  await expect(page.locator('#closing')).toBeFocused();

  await page.goto('/en/about');
  await page.getByRole('link', { name: 'Say Hello to Max Mitchell' }).click();
  await expect(page).toHaveURL('/en/contact#contact-form');
});

test('every image on the new pages loads', async ({ page }) => {
  for (const path of ['', '/about', '/services', '/contact']) {
    await page.goto(`/en${path}`);
    if (!path) await expect(page.getByRole('article').first()).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const broken = await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach((image) => {
        image.loading = 'eager';
      });
      const failed = await Promise.all(
        images.map((image) =>
          image.decode().then(
            () => null,
            () => image.src,
          ),
        ),
      );
      return failed.filter(Boolean);
    });
    expect(broken).toEqual([]);
  }
});

test('controls on the new pages answer the pointer', async ({ page }) => {
  const look = (locator) =>
    locator.evaluate((element) => {
      const { backgroundColor, borderColor, color } = getComputedStyle(element);
      return `${backgroundColor} ${borderColor} ${color}`;
    });
  const controls = {
    '/en': [
      ['tile', '#features li'],
      ['testimonial', '#testimonials figure'],
      ['question', '#faq article'],
      ['badge', '#hero a[aria-label] >> visible=true'],
    ],
    '/en/about': [
      ['value card', '#values ul'],
      ['person', '#team article'],
      ['hello', '#team a[href*="contact"]'],
      ['client', '#clients article'],
    ],
    '/en/services': [['service', '#property-value li']],
    '/en/contact': [
      ['office filter', '#offices button[aria-pressed=false]'],
      ['office link', '#offices a[href^=mailto]'],
      ['directions', '#offices a[target=_blank]'],
    ],
  };
  for (const [path, list] of Object.entries(controls)) {
    await page.goto(path);
    for (const [name, selector] of list) {
      const control = page.locator(selector).first();
      await page.mouse.move(0, 0);
      await control.scrollIntoViewIfNeeded();
      const before = await look(control);
      await control.hover();
      await expect.poll(() => look(control), name).not.toBe(before);
    }
  }
});
