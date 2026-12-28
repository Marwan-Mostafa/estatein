import { filterProperties, paginate } from '../../features/properties/filters.js';
import { FEATURES, PROPERTIES } from '../../mocks/properties.js';
import { mockRequest } from './client.js';

/**
 * @typedef {{
 *   slug: string, name: string, summary: string, description: string, features: string[],
 *   location: string, type: string, category: string,
 *   price: number, monthlyFee: number,
 *   bedrooms: number, bathrooms: number, area: number, year: number,
 *   cover: string, photos: string[],
 * }} Property `area` is in square feet and prices are in US dollars.
 */

const FEATURED_COUNT = 6;

/** @returns {Property} the property with its texts in one language */
function localize({ text, features, ...property }, language) {
  return {
    ...property,
    ...text[language],
    features: features.map((key) => FEATURES[key][language]),
  };
}

/**
 * One page of the properties that match the filters.
 *
 * @param {import('../../features/properties/filters.js').PropertyQuery} query
 * @param {'en' | 'ar'} language
 * @returns {Promise<{ items: Property[], total: number, page: number, pageCount: number }>}
 */
export function getProperties(query, language) {
  return mockRequest(() => {
    const { items, ...rest } = paginate(filterProperties(PROPERTIES, query), query.page);
    return { ...rest, items: items.map((property) => localize(property, language)) };
  });
}

/**
 * The first properties of the list, for the home page.
 *
 * @param {'en' | 'ar'} language
 * @returns {Promise<Property[]>}
 */
export function getFeaturedProperties(language) {
  return mockRequest(() =>
    PROPERTIES.slice(0, FEATURED_COUNT).map((property) => localize(property, language)),
  );
}

/**
 * @param {string} slug
 * @param {'en' | 'ar'} language
 * @returns {Promise<Property | null>} null when there is no such property
 */
export function getPropertyBySlug(slug, language) {
  return mockRequest(() => {
    const property = PROPERTIES.find((candidate) => candidate.slug === slug);
    return property ? localize(property, language) : null;
  });
}
