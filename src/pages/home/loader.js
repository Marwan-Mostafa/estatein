import { getFeaturedProperties } from '../../lib/api/properties.js';

/** Does not wait for the properties, so the page shows at once with their loading state. */
export function loadHome({ params }) {
  return { featured: getFeaturedProperties(params.lang) };
}
