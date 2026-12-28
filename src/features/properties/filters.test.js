import { expect, test } from 'vitest';
import ar from '../../i18n/ar.json';
import en from '../../i18n/en.json';
import { FEATURES, PROPERTIES } from '../../mocks/properties.js';
import {
  FILTER_OPTIONS,
  filterProperties,
  hasFilters,
  paginate,
  readQuery,
  updateParams,
} from './filters.js';

const query = (address) => readQuery(new URLSearchParams(address));
const slugs = (address) => filterProperties(PROPERTIES, query(address)).map(({ slug }) => slug);

test('reads the filters and ignores values that do not exist', () => {
  expect(query('search=%20villa%20&type=villa&price=cheap&year=toString&page=2')).toEqual({
    search: 'villa',
    page: 2,
    type: 'villa',
    location: '',
    price: '',
    size: '',
    year: '',
  });
  for (const page of ['0', '-1', '1.5', 'x', '']) expect(query(`page=${page}`).page).toBe(1);
});

test('knows if a filter or a search is on', () => {
  expect(hasFilters(query('type=villa'))).toBe(true);
  expect(hasFilters(query('search=sea'))).toBe(true);
  expect(hasFilters(query('page=2&type=castle'))).toBe(false);
});

test('changing a filter keeps the others and returns to the first page', () => {
  const next = updateParams(new URLSearchParams('type=villa&page=3&from=ad'), {
    location: 'miami',
    type: '',
  });
  expect(next.toString()).toBe('from=ad&location=miami');
});

test('combines every filter', () => {
  expect(slugs('')).toHaveLength(PROPERTIES.length);
  expect(slugs('location=malibu&type=villa&price=1m-2m&size=2500-4000&year=2010-2019')).toEqual([
    'seaside-serenity-villa',
  ]);
  expect(slugs('location=malibu&type=cottage')).toEqual([]);
});

test.each(['price', 'size', 'year'])('every property is in exactly one %s range', (name) => {
  const matches = FILTER_OPTIONS[name].flatMap((value) => slugs(`${name}=${value}`));
  expect(matches.sort()).toEqual(PROPERTIES.map(({ slug }) => slug).sort());
});

test('searches names and locations in both languages', () => {
  expect(slugs('search=SERENITY malibu')).toEqual(['seaside-serenity-villa']);
  expect(slugs('search=سكون')).toEqual(['seaside-serenity-villa']);
  expect(slugs('search=ميامى')).toEqual(['lagoon-pool-residence', 'palm-deck-house']);
});

test('pages hold three items, and a page past the end becomes the last', () => {
  const items = [1, 2, 3, 4];
  expect(paginate(items, 1)).toEqual({ items: [1, 2, 3], total: 4, page: 1, pageCount: 2 });
  expect(paginate(items, 9)).toEqual({ items: [4], total: 4, page: 2, pageCount: 2 });
  expect(paginate([], 1)).toEqual({ items: [], total: 0, page: 1, pageCount: 1 });
});

test('the mock data is complete', () => {
  expect(new Set(PROPERTIES.map(({ slug }) => slug)).size).toBe(PROPERTIES.length);
  for (const property of PROPERTIES) {
    const { location, type, category, features, cover, photos, text, keywords } = property;
    for (const [name, copy] of [
      [text.en.name, en],
      [text.ar.name, ar],
    ]) {
      expect(keywords).toContain(`${name} ${copy.property.location[location]}`);
    }
    expect(FILTER_OPTIONS.location).toContain(location);
    expect(FILTER_OPTIONS.type).toContain(type);
    expect(en.property.category).toHaveProperty(category);
    expect(photos).toContain(cover);
    for (const feature of features) expect(FEATURES).toHaveProperty(feature);
  }
});
