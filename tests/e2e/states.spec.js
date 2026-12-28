import { expect, test } from '@playwright/test';
import en from '../../src/i18n/en.json' with { type: 'json' };
import { expectNoAxeViolations, failOnPageErrors } from './helpers.js';

const LIST = '/en/properties';
const DETAILS = '/en/properties/seaside-serenity-villa';

test.beforeEach(({ page }) => failOnPageErrors(page));

/** The colors of a control once its transition has ended. */
async function colorsOf(locator) {
  return locator.evaluate(async (element) => {
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
    const { backgroundColor, borderColor, color } = getComputedStyle(element);
    return `${backgroundColor} ${borderColor} ${color}`;
  });
}

test('every kind of control answers the pointer', async ({ page }) => {
  await page.goto(LIST);
  const main = page.getByRole('main');
  const footer = page.getByRole('contentinfo');
  const controls = {
    'main button': main.getByRole('button', { name: en.forms.submit }),
    'header button': page.getByRole('banner').getByRole('link', { name: en.nav.contact }),
    'navigation link': page.getByRole('banner').getByRole('link', { name: en.nav.about }),
    'arrow button': main.getByRole('button', { name: en.results.next }),
    'search button': main.getByRole('button', { name: en.filters.submit }),
    'search field': main.getByRole('searchbox'),
    filter: page.getByRole('search').getByRole('combobox').first(),
    'text field': main.getByLabel(en.forms.labels.firstName),
    checkbox: main.getByRole('checkbox'),
    'link in a text': main.getByRole('link', { name: en.property.readMore }).first(),
    card: main.getByRole('article').first(),
    'footer link': footer.getByRole('link', { name: en.nav.terms }),
    'social link': footer.locator('a[target=_blank]').first(),
  };
  for (const [name, control] of Object.entries(controls)) {
    await page.mouse.move(0, 0);
    const before = await colorsOf(control);
    await control.hover();
    await expect.poll(() => colorsOf(control), name).not.toBe(before);
  }
});

test('a disabled control does not', async ({ page }) => {
  await page.goto(LIST);
  const previous = page.getByRole('button', { name: en.results.previous });
  const before = await colorsOf(previous);
  await previous.hover();
  await page.waitForTimeout(300);
  expect(await colorsOf(previous)).toBe(before);
});

test('a hovered field keeps its error color', async ({ page }) => {
  await page.goto(DETAILS);
  const form = page.getByRole('form');
  await form.getByRole('button', { name: en.forms.submit }).click();
  const field = form.getByLabel(en.forms.labels.lastName);
  const before = await colorsOf(field);
  await field.hover();
  await page.waitForTimeout(300);
  expect(await colorsOf(field)).toBe(before);
});

test('a click anywhere on a card opens the property', async ({ page }) => {
  await page.goto(LIST);
  await page
    .getByRole('article')
    .first()
    .click({ position: { x: 60, y: 60 } });
  await expect(page).toHaveURL(DETAILS);
});

test('the page works when the browser blocks storage', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
    });
  });
  await page.goto(DETAILS);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Seaside Serenity Villa');
});

test('the style guide has no axe violations', async ({ page }) => {
  await page.goto('/en/style-guide');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.styleGuide.title);
  await expectNoAxeViolations(page);
});

test('an address without a language opens the page in the right one', async ({ page }) => {
  await page.goto('/properties?type=villa');
  await expect(page).toHaveURL('/en/properties?type=villa');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.pages.properties.title);
  await page.goto('/no-such-page');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.errors.notFound.title);
  await expect(page.getByRole('banner')).toBeVisible();
});

test('a filter keeps text that was typed but not submitted', async ({ page }) => {
  await page.goto('/en/properties');
  await page.getByRole('searchbox').fill('villa');
  await page.locator('#search select').first().selectOption('malibu');
  await expect(page).toHaveURL(/search=villa/);
  await expect(page).toHaveURL(/location=malibu/);
  await expect(page.getByRole('searchbox')).toHaveValue('villa');
});

test('writing another message puts the focus on the first field', async ({ page }) => {
  await page.goto('/en/contact');
  const { labels, submit, again } = en.forms;
  const form = page.getByRole('form', { name: en.pages.contact.sections['contact-form'] });
  await form.getByLabel(labels.firstName).fill('Sara');
  await form.getByLabel(labels.lastName).fill('Ali');
  await form.getByLabel(labels.email).fill('sara@example.com');
  await form.getByLabel(labels.phone).fill('+20 100 000 0000');
  await form.getByLabel(labels.message).fill('Hello');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: submit }).click();
  await page.getByRole('button', { name: again }).click();
  await expect(form.getByLabel(labels.firstName)).toBeFocused();
  await expect(form.getByLabel(labels.firstName)).toHaveValue('');
});

test('every page has its own description', async ({ page }) => {
  const seen = new Set();
  const paths = ['', '/about', '/properties', '/services', '/contact', '/terms'];
  for (const path of [...paths, '/properties/seaside-serenity-villa']) {
    await page.goto(`/en${path}`);
    await expect(page.locator('meta[name=description]')).toHaveCount(1);
    seen.add(await page.locator('meta[name=description]').getAttribute('content'));
  }
  expect(seen.size).toBe(paths.length + 1);
});

test('text can be spaced out on a small phone without sideways scroll', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ['/en', '/ar', '/en/properties/seaside-serenity-villa']) {
    await page.goto(path);
    await expect(page.getByRole('status').filter({ hasText: /01/ }).first()).toBeVisible();
    // The values of WCAG 1.4.12.
    await page.addStyleTag({
      content:
        '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important }',
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBe(0);
  }
});

test('every page names its address in each language', async ({ page, baseURL }) => {
  const address = (rel) => page.locator(`head link[rel="${rel}"]`);
  const expectAddresses = async (path) => {
    await expect(address('canonical')).toHaveAttribute('href', `${baseURL}/en${path}`);
    for (const lang of ['en', 'ar']) {
      await expect(page.locator(`head link[hreflang="${lang}"]`)).toHaveAttribute(
        'href',
        `${baseURL}/${lang}${path}`,
      );
    }
    await expect(page.locator('head link[hreflang="x-default"]')).toHaveAttribute(
      'href',
      baseURL + (path || '/'),
    );
    await expect(address('canonical')).toHaveCount(1);
    await expect(address('alternate')).toHaveCount(3);
  };
  await page.goto('/en');
  await expectAddresses('');
  await page.getByRole('banner').getByRole('link', { name: en.nav.properties }).click();
  await expectAddresses('/properties');
  await page.goto('/en/properties?type=villa');
  await expectAddresses('/properties');
});

test('a link to a section moves the focus each time it is pressed', async ({ page }) => {
  await page.goto('/en');
  const link = page.getByRole('contentinfo').locator('a[href="/en#faq"]');
  for (let press = 0; press < 2; press += 1) {
    await link.press('Enter');
    await expect(page.locator('#faq')).toBeFocused();
  }
});

test('a hash that cannot be decoded does not break the page', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.pages.home.title);
  await page.evaluate(() => {
    window.location.hash = '%';
  });
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.pages.home.title);
});

test('gallery keys leave the shortcuts of the browser alone', async ({ page }) => {
  await page.goto(DETAILS);
  const gallery = page.getByRole('region', { name: 'Photos of Seaside Serenity Villa' });
  const photo = (number) =>
    gallery.getByRole('button', { name: `Seaside Serenity Villa, photo ${number} of 9` });
  await photo(1).press('Shift+ArrowRight');
  await expect(photo(1)).toHaveAttribute('aria-current', 'true');
  await photo(1).press('ArrowRight');
  await expect(photo(2)).toHaveAttribute('aria-current', 'true');
});

test('the gallery does not animate when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(DETAILS);
  const strip = page
    .getByRole('region', { name: 'Photos of Seaside Serenity Villa' })
    .locator('ul');
  const moved = await strip.evaluate(async (list) => {
    list.lastElementChild.querySelector('button').click();
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
    return list.scrollLeft >= list.scrollWidth - list.clientWidth - 1;
  });
  expect(moved).toBe(true);
});
