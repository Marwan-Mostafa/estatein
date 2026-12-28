import { expect, test } from 'vitest';
import en from '../../i18n/en.json';
import { mapLink, OFFICES, phoneLink } from './offices.js';

test('every office has its texts', () => {
  expect(OFFICES.map(({ id }) => id)).toEqual(Object.keys(en.pages.contact.officeList.items));
});

test('phone and map links have no characters that break them', () => {
  expect(phoneLink('+1 (123) 456-7890')).toBe('tel:+11234567890');
  expect(mapLink('New Cairo, Egypt')).toMatch(/query=New%20Cairo%2C%20Egypt$/);
});
