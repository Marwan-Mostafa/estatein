import { readQuery } from '../../features/properties/filters.js';
import { getProperties, getPropertyBySlug } from '../../lib/api/properties.js';

let requestCount = 0;

/**
 * Does not wait for the results, so the page shows at once with its loading state.
 * `requestId` is new for each request, so the page knows when to show that state again.
 */
export function loadProperties({ request, params }) {
  const query = readQuery(new URL(request.url).searchParams);
  requestCount += 1;
  return { requestId: requestCount, results: getProperties(query, params.lang) };
}

export async function loadPropertyDetails({ params }) {
  const property = await getPropertyBySlug(params.slug, params.lang);
  if (!property) throw new Response('Not found', { status: 404 });
  return property;
}
