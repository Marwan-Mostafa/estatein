import { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Await, useRevalidator } from 'react-router';
import { HEADING_SPACE } from '../../components/sections/CarouselSection.jsx';
import Button from '../../components/ui/Button.jsx';
import Carousel from '../../components/ui/Carousel.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import Message from '../../features/properties/Message.jsx';
import PropertyCard, { PropertyCardSkeleton } from '../../features/properties/PropertyCard.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';

/** @param {{ properties: Promise<import('../../lib/api/properties.js').Property[]> }} props */
export default function FeaturedProperties({ properties }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();
  const { revalidate, state } = useRevalidator();
  const title = t('pages.home.sections.featured-properties');

  const viewAll = (
    <Button to={localize('/properties')} variant="surface">
      {t('pages.home.featured.viewAll')}
    </Button>
  );

  return (
    <section id="featured-properties" aria-labelledby="featured-title">
      <SectionHeading
        id="featured-title"
        title={title}
        description={t('pages.home.featured.description')}
        action={viewAll}
        className={HEADING_SPACE}
      />
      <Suspense fallback={<LoadingCards />}>
        <Await
          resolve={properties}
          errorElement={
            <Message
              title={t('results.errorTitle')}
              text={t('results.errorDescription')}
              role="alert"
            >
              <Button onClick={revalidate} loading={state === 'loading'}>
                {t('results.retry')}
              </Button>
            </Message>
          }
        >
          {(items) => (
            <Carousel label={title} action={viewAll}>
              {items.map((property) => (
                <PropertyCard key={property.slug} property={property} variant="featured" />
              ))}
            </Carousel>
          )}
        </Await>
      </Suspense>
    </section>
  );
}

/** As many cards as fit in one page of the carousel at each width. */
function LoadingCards() {
  const { t } = useTranslation();

  return (
    <>
      <p role="status" className="sr-only">
        {t('results.loading')}
      </p>
      <div className="grid gap-grid max-lg:*:last:hidden max-md:*:not-first:hidden md:grid-cols-2 lg:grid-cols-3">
        <PropertyCardSkeleton />
        <PropertyCardSkeleton />
        <PropertyCardSkeleton />
      </div>
    </>
  );
}
