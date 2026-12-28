import { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Await } from 'react-router';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { PAGE_SIZE } from './filters.js';
import Message from './Message.jsx';
import Pagination from './Pagination.jsx';
import PropertyCard, { PropertyCardSkeleton } from './PropertyCard.jsx';

const GRID = 'grid gap-grid md:grid-cols-2 lg:grid-cols-3';

/**
 * The number of properties and their list, with its loading, empty and error states.
 *
 * @param {{
 *   results: ReturnType<typeof import('../../lib/api/properties.js').getProperties>,
 *   filtered: boolean,
 *   onPageChange: (page: number) => void,
 *   onClear: () => void,
 *   onRetry: () => void,
 * }} props Give a new `key` with each new `results`, so the loading state shows again.
 */
export default function PropertyResults({ results, filtered, onPageChange, onClear, onRetry }) {
  const { t } = useTranslation();
  const clearButton = (
    <Button variant="surface" onClick={onClear}>
      <Icon name="close" className="size-5" />
      {t('filters.clear')}
    </Button>
  );

  return (
    <>
      <div className="mb-5 flex min-h-control flex-wrap items-center justify-between gap-x-5 gap-y-2.5 2xl:mb-7.5">
        <p role="status" className="text-lead">
          <Suspense fallback={<span className="text-content-muted">{t('results.loading')}</span>}>
            {/* An empty element, because `null` would send the error to the page's error screen. */}
            <Await resolve={results} errorElement={<></>}>
              {({ total }) => t('common.propertyCount', { count: total })}
            </Await>
          </Suspense>
        </p>
        {filtered && (
          <Suspense fallback={clearButton}>
            <Await resolve={results} errorElement={<></>}>
              {/* Without results, the message below has this button. */}
              {({ total }) => total > 0 && clearButton}
            </Await>
          </Suspense>
        )}
      </div>
      <Suspense fallback={<LoadingCards />}>
        <Await
          resolve={results}
          errorElement={
            <Message
              title={t('results.errorTitle')}
              text={t('results.errorDescription')}
              role="alert"
            >
              <Button onClick={onRetry}>{t('results.retry')}</Button>
            </Message>
          }
        >
          {({ items, page, pageCount }) =>
            items.length === 0 ? (
              <Message title={t('results.emptyTitle')} text={t('results.emptyDescription')}>
                <Button onClick={onClear}>{t('filters.clear')}</Button>
              </Message>
            ) : (
              <>
                <ul className={GRID}>
                  {items.map((property) => (
                    <li key={property.slug}>
                      <PropertyCard property={property} />
                    </li>
                  ))}
                </ul>
                <Pagination page={page} pageCount={pageCount} onChange={onPageChange} />
              </>
            )
          }
        </Await>
      </Suspense>
    </>
  );
}

function LoadingCards() {
  return (
    <div className={GRID}>
      {Array.from({ length: PAGE_SIZE }, (_, index) => (
        <PropertyCardSkeleton key={index} />
      ))}
    </div>
  );
}
