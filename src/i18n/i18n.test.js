import { expect, test } from 'vitest';
import ar from './ar.json';
import en from './en.json';
import i18n from './index.js';
import { addLanguage, detectLanguage, isSupportedLanguage, localizePath } from './languages.js';

const PLURAL = /_(zero|one|two|few|many|other)$/;

function keysOf(value, path = '') {
  if (typeof value === 'string') return [path.replace(PLURAL, '')];
  return Object.entries(value).flatMap(([key, child]) => keysOf(child, `${path}.${key}`));
}

test('Arabic and English have the same keys', () => {
  expect([...new Set(keysOf(ar))].sort()).toEqual([...new Set(keysOf(en))].sort());
});

test('Arabic uses the right plural form', async () => {
  await i18n.changeLanguage('ar');
  const count = (n) => i18n.t('common.propertyCount', { count: n });
  expect([0, 1, 2, 5, 12, 100].map(count)).toEqual([
    'لا توجد عقارات',
    'عقار واحد',
    'عقاران',
    '5 عقارات',
    '12 عقارًا',
    '100 عقار',
  ]);
});

test('changing the language updates the document', async () => {
  await i18n.changeLanguage('ar');
  expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  expect(document.documentElement).toHaveAttribute('lang', 'ar');
  await i18n.changeLanguage('en');
  expect(document.documentElement).toHaveAttribute('dir', 'ltr');
});

test('picks the first supported browser language', () => {
  expect(detectLanguage(['fr-FR', 'ar-EG', 'en-US'])).toBe('ar');
  expect(detectLanguage(['fr-FR'])).toBe('en');
  expect(detectLanguage()).toBe('en');
});

test('rejects unknown and inherited names', () => {
  expect(isSupportedLanguage('ar')).toBe(true);
  expect(isSupportedLanguage('fr')).toBe(false);
  expect(isSupportedLanguage('toString')).toBe(false);
  expect(isSupportedLanguage(undefined)).toBe(false);
});

test('adds the language to an address that has none, or an unknown one', () => {
  expect(addLanguage('/about', ['ar-EG'])).toBe('/ar/about');
  expect(addLanguage('/properties/palm-villa', [])).toBe('/en/properties/palm-villa');
  expect(addLanguage('/fr/about', ['ar'])).toBe('/ar/about');
  expect(addLanguage('/AR/about', ['en'])).toBe('/ar/about');
  expect(addLanguage('/fr', [])).toBe('/en');
});

test('changes only the language part of a path', () => {
  expect(localizePath('/en/properties/en-villa', 'ar')).toBe('/ar/properties/en-villa');
  expect(localizePath('/en', 'ar')).toBe('/ar');
});
