import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useLoaderData, useRevalidator, useSearchParams } from 'react-router';
import Container from '../../components/ui/Container.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import RequestForm from '../../features/inquiry/RequestForm.jsx';
import {
  FILTER_NAMES,
  hasFilters,
  readQuery,
  updateParams,
} from '../../features/properties/filters.js';
import PropertyResults from '../../features/properties/PropertyResults.jsx';
import PropertySearch from '../../features/properties/PropertySearch.jsx';

/** The filters live in the address, so results can be shared and the back button works. */
export default function PropertiesPage() {
  const { t } = useTranslation();
  const { requestId, results } = useLoaderData();
  const { revalidate } = useRevalidator();
  const [params, setParams] = useSearchParams();
  const listingsRef = useRef(null);
  const query = readQuery(params);

  const setFilters = (changes) =>
    setParams((current) => updateParams(current, changes), { preventScrollReset: true });

  // The button that was pressed goes away with the old results, so focus moves to their section.
  function returnToListings() {
    listingsRef.current.focus({ preventScroll: true });
    listingsRef.current.scrollIntoView();
  }

  function goToPage(page) {
    setFilters({ page: page > 1 ? String(page) : '' });
    returnToListings();
  }

  function clearFilters() {
    setFilters(Object.fromEntries(['search', ...FILTER_NAMES].map((name) => [name, ''])));
    // The new results start where the old ones did, so the page stays in place.
    listingsRef.current.focus({ preventScroll: true });
  }

  function retry() {
    revalidate();
    returnToListings();
  }

  return (
    <>
      <title>{t('pages.properties.metaTitle')}</title>
      <meta name="description" content={t('pages.properties.description')} />
      <PageHero
        title={t('pages.properties.title')}
        description={t('pages.properties.description')}
        className="lg:pb-32 2xl:pb-40"
      />
      <Container className="pb-section">
        <div id="search" className="max-lg:pt-10 lg:-mt-15.5 2xl:-mt-14.5">
          <PropertySearch query={query} onChange={setFilters} />
        </div>

        <section
          ref={listingsRef}
          tabIndex={-1}
          id="listings"
          aria-labelledby="listings-title"
          className="pt-section lg:pt-23 2xl:pt-29"
        >
          <SectionHeading
            id="listings-title"
            title={t('pages.properties.sections.listings')}
            description={t('pages.properties.listingsDescription')}
            className="mb-10 lg:mb-15 2xl:mb-20"
          />
          <PropertyResults
            key={requestId}
            results={results}
            filtered={hasFilters(query)}
            onPageChange={goToPage}
            onClear={clearFilters}
            onRetry={retry}
          />
        </section>

        <section id="request" aria-labelledby="request-title" className="pt-section">
          <SectionHeading
            id="request-title"
            title={t('pages.properties.sections.request')}
            description={t('forms.requestDescription')}
            className="mb-10 lg:mb-15 2xl:mb-20"
          />
          <RequestForm labelledBy="request-title" />
        </section>
      </Container>
    </>
  );
}
