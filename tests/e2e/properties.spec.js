import { expect, test } from '@playwright/test';
import ar from '../../src/i18n/ar.json' with { type: 'json' };
import en from '../../src/i18n/en.json' with { type: 'json' };
import { expectNoAxeViolations, expectNoSidewaysScroll, failOnPageErrors } from './helpers.js';

const NAMES = { en: 'Seaside Serenity Villa', ar: 'فيلا سكون البحر' };
const cards = (page) => page.getByRole('article');
const filter = (page, copy, name) =>
  page.getByRole('search').getByLabel(copy.filters.names[name], { exact: true });

// React Router logs the failure that one test below causes on purpose.
test.beforeEach(({ page }) => failOnPageErrors(page, { except: 'Mock request failed' }));

for (const [lang, copy] of Object.entries({ en, ar })) {
  const { labels } = copy.forms;
  const fillContact = async (form) => {
    await form.getByLabel(labels.firstName).fill('Sara');
    await form.getByLabel(labels.lastName).fill('Ali');
    await form.getByRole('textbox', { name: labels.email }).fill('sara@example.com');
    await form.getByRole('textbox', { name: labels.phone }).fill('+20 100 000 0000');
    await form.getByLabel(labels.message).fill('Hello');
    await form.getByRole('checkbox').check();
  };

  test(`${lang}: from search to a sent inquiry`, async ({ page }) => {
    await page.goto(`/${lang}/properties`);
    await expect(cards(page)).toHaveCount(3);
    await filter(page, copy, 'location').selectOption('malibu');
    await expect(cards(page)).toHaveCount(2);
    await page.getByRole('searchbox').fill(NAMES[lang]);
    await page.keyboard.press('Enter');
    await expect(cards(page)).toHaveCount(1);

    await page.getByRole('link', { name: `${copy.property.view}: ${NAMES[lang]}` }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(NAMES[lang]);
    await expect(page).toHaveTitle(`${NAMES[lang]} | Estatein`);
    await expectNoAxeViolations(page);
    await expectNoSidewaysScroll(page);

    const form = page.getByRole('form');
    await form.getByRole('button', { name: copy.forms.submit }).click();
    await expect(form.getByLabel(labels.firstName)).toBeFocused();
    await expectNoAxeViolations(page);
    await fillContact(form);
    await form.getByRole('button', { name: copy.forms.submit }).click();
    await expect(page.getByText(copy.forms.sentDescription)).toBeVisible();
  });

  for (const width of [320, 390, 768, 1024]) {
    test(`${lang}: both pages fit a ${width}px screen without axe violations`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(`/${lang}/properties`);
      await expect(cards(page)).toHaveCount(3);
      await expectNoAxeViolations(page);
      await expectNoSidewaysScroll(page);
      await page.goto(`/${lang}/properties/seaside-serenity-villa`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(NAMES[lang]);
      await expectNoAxeViolations(page);
      await expectNoSidewaysScroll(page);
    });
  }

  test(`${lang}: the gallery works with buttons and arrow keys`, async ({ page }) => {
    await page.goto(`/${lang}/properties/seaside-serenity-villa`);
    const gallery = page.getByRole('region', {
      name: copy.gallery.label.replace('{{name}}', NAMES[lang]),
    });
    const current = gallery.locator('[aria-current=true]');
    const photo = (number) =>
      copy.gallery.photo
        .replace('{{name}}', NAMES[lang])
        .replace('{{number}}', number)
        .replace('{{count}}', 9);

    const previous = gallery.getByRole('button', { name: copy.gallery.previous, exact: true });
    await expect(previous).toHaveAttribute('aria-disabled', 'true');
    await gallery.getByRole('button', { name: copy.gallery.next, exact: true }).click();
    await expect(current).toHaveAccessibleName(photo(2));
    await page.keyboard.press(lang === 'ar' ? 'ArrowLeft' : 'ArrowRight');
    await expect(current).toHaveAccessibleName(photo(3));
    await page.keyboard.press(lang === 'ar' ? 'ArrowRight' : 'ArrowLeft');
    await expect(current).toHaveAccessibleName(photo(2));
    await gallery.getByRole('button', { name: photo(9) }).click();
    await expect(current).toHaveAccessibleName(photo(9));
  });

  test(`${lang}: a request for a property can be sent`, async ({ page }) => {
    await page.goto(`/${lang}/properties`);
    const form = page.getByRole('form');
    await form.getByLabel(labels.type).selectOption('villa');
    await form.getByRole('radio', { name: copy.forms.byPhone }).check();
    await fillContact(form);
    await form.getByRole('button', { name: copy.forms.submit }).click();
    await expect(page.getByText(copy.forms.sentDescription)).toBeVisible();
  });
}

test('a shared link shows the same results, and back and forward work', async ({ page }) => {
  await page.goto('/en/properties?type=apartment&price=under-500k');
  await expect(cards(page)).toHaveCount(2);
  await expect(filter(page, en, 'type')).toHaveValue('apartment');

  await filter(page, en, 'price').selectOption('');
  await expect(cards(page)).toHaveCount(3);
  await expect(page).toHaveURL('/en/properties?type=apartment');
  await page.goBack();
  await expect(cards(page)).toHaveCount(2);
  await expect(filter(page, en, 'price')).toHaveValue('under-500k');
  await page.goForward();
  await expect(cards(page)).toHaveCount(3);

  await page.getByRole('link', { name: 'العربية' }).click();
  await expect(page).toHaveURL('/ar/properties?type=apartment');
  await expect(cards(page)).toHaveCount(3);
});

test('a filter does not move the page or the focus', async ({ page }) => {
  await page.goto('/en/properties');
  await expect(cards(page)).toHaveCount(3);
  await page.evaluate(() => window.scrollTo(0, 200));
  await filter(page, en, 'type').focus();
  await filter(page, en, 'type').selectOption('villa');
  await expect(page).toHaveURL('/en/properties?type=villa');
  await expect(cards(page)).toHaveCount(3);
  await expect(filter(page, en, 'type')).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(200);
});

test('pages of results change and return to the top of the list', async ({ page }) => {
  await page.goto('/en/properties');
  await page.getByRole('button', { name: en.results.next }).click();
  await expect(page).toHaveURL('/en/properties?page=2');
  await expect(page.getByText('02 of 04')).toBeVisible();
  await expect(page.locator('#listings')).toBeFocused();
  await expect(page.locator('#listings')).toBeInViewport();
});

test('no results can be cleared', async ({ page }) => {
  await page.goto('/en/properties?search=castle');
  await expect(page.getByText(en.results.emptyTitle)).toBeVisible();
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: en.filters.clear }).click();
  await expect(cards(page)).toHaveCount(3);
  await expect(page).toHaveURL('/en/properties');
  await expect(page.getByRole('searchbox')).toHaveValue('');
});

test('the number of results is visible, and filters are cleared above the list', async ({
  page,
}) => {
  await page.goto('/en/properties');
  await expect(page.getByRole('status').getByText('12 properties')).toBeVisible();
  const clear = page.getByRole('button', { name: en.filters.clear });
  await expect(clear).toHaveCount(0);

  await filter(page, en, 'location').selectOption('malibu');
  await expect(page.getByRole('status').getByText('2 properties')).toBeVisible();
  await page.getByRole('searchbox').fill('typed, not submitted');
  await clear.click();
  await expect(cards(page)).toHaveCount(3);
  await expect(page).toHaveURL('/en/properties');
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await expect(filter(page, en, 'location')).toHaveValue('');
  await expect(page.locator('#listings')).toBeFocused();
  await expect(clear).toHaveCount(0);
});

test('a search keeps the focus in its field', async ({ page }) => {
  await page.goto('/en/properties');
  await page.getByRole('searchbox').fill('villa');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/en/properties?search=villa');
  await expect(page.getByRole('searchbox')).toBeFocused();
});

test('a failed request can be tried again', async ({ page }) => {
  await page.goto('/en/properties');
  await expect(cards(page)).toHaveCount(3);
  await page.evaluate(() => sessionStorage.setItem('estatein:fail-requests', '1'));
  await filter(page, en, 'type').selectOption('villa');
  await expect(page.getByRole('alert')).toContainText(en.results.errorTitle);
  await page.evaluate(() => sessionStorage.removeItem('estatein:fail-requests'));
  await page.getByRole('button', { name: en.results.retry }).click();
  await expect(cards(page)).toHaveCount(3);
});

test('an unknown property shows the not-found page', async ({ page }) => {
  await page.goto('/en/properties/no-such-villa');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.errors.notFound.title);
});
