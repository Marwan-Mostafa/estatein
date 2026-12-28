import { matchesSearch } from '../../lib/search.js';

export const PAGE_SIZE = 3;

/** Ranges include `min` and stop before `max`. Prices are in US dollars and sizes in square feet. */
const RANGES = {
  price: {
    'under-500k': { max: 500_000 },
    '500k-1m': { min: 500_000, max: 1_000_000 },
    '1m-2m': { min: 1_000_000, max: 2_000_000 },
    'over-2m': { min: 2_000_000 },
  },
  size: {
    'under-1500': { max: 1500 },
    '1500-2500': { min: 1500, max: 2500 },
    '2500-4000': { min: 2500, max: 4000 },
    'over-4000': { min: 4000 },
  },
  year: {
    'before-2000': { max: 2000 },
    '2000-2009': { min: 2000, max: 2010 },
    '2010-2019': { min: 2010, max: 2020 },
    'since-2020': { min: 2020 },
  },
};

/** The values of each filter, in display order. Their labels are in the translation files. */
export const FILTER_OPTIONS = {
  location: ['malibu', 'new-york', 'miami', 'chicago', 'austin', 'seattle', 'aspen'],
  type: ['villa', 'apartment', 'townhouse', 'cottage'],
  price: Object.keys(RANGES.price),
  size: Object.keys(RANGES.size),
  year: Object.keys(RANGES.year),
};
export const FILTER_NAMES = Object.keys(FILTER_OPTIONS);

/**
 * @typedef {{
 *   search: string, page: number,
 *   location: string, type: string, price: string, size: string, year: string,
 * }} PropertyQuery an empty string means the filter is off
 */

/**
 * Reads the filters from the address. Anyone can edit an address, so unknown values are ignored.
 * @param {URLSearchParams} params
 * @returns {PropertyQuery}
 */
export function readQuery(params) {
  const page = Number(params.get('page'));
  const query = {
    search: params.get('search')?.trim() ?? '',
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
  for (const name of FILTER_NAMES) {
    const value = params.get(name);
    query[name] = FILTER_OPTIONS[name].includes(value) ? value : '';
  }
  return query;
}

/** @param {PropertyQuery} query */
export function hasFilters(query) {
  return Boolean(query.search) || FILTER_NAMES.some((name) => query[name]);
}

/** Changes some filters, drops empty ones, and goes back to the first page. */
export function updateParams(params, changes) {
  const next = new URLSearchParams(params);
  next.delete('page');
  for (const [name, value] of Object.entries(changes)) {
    if (value) next.set(name, value);
    else next.delete(name);
  }
  return next;
}

function isInRange(value, { min = 0, max = Infinity }) {
  return value >= min && value < max;
}

/** @param {PropertyQuery} query */
export function filterProperties(properties, query) {
  return properties.filter(
    (property) =>
      (!query.location || property.location === query.location) &&
      (!query.type || property.type === query.type) &&
      (!query.price || isInRange(property.price, RANGES.price[query.price])) &&
      (!query.size || isInRange(property.area, RANGES.size[query.size])) &&
      (!query.year || isInRange(property.year, RANGES.year[query.year])) &&
      matchesSearch(property.keywords, query.search),
  );
}

/** A page past the end becomes the last one. */
export function paginate(items, requestedPage) {
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const page = Math.min(requestedPage, pageCount);
  return {
    items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: items.length,
    page,
    pageCount,
  };
}
