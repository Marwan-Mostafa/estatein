import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';
import { formatPrice } from '../../lib/format.js';
import PropertyPhoto from './PropertyPhoto.jsx';

const CARD = 'flex flex-col rounded-card border border-line p-5 lg:p-6 xl:p-7.5 2xl:p-10';
const PHOTO = 'aspect-[353/250] 2xl:aspect-[432/318] w-full rounded-[10px]';
const PILL =
  'inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-pill';

/**
 * @param {{
 *   property: import('../../lib/api/properties.js').Property,
 *   variant?: 'listing' | 'featured',
 * }} props `listing` shows the category above the name, `featured` shows the rooms below the text.
 */
export default function PropertyCard({ property, variant = 'listing' }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();
  const { name, summary, category, type, bedrooms, bathrooms, price, cover } = property;
  const path = localize(`/properties/${property.slug}`);

  return (
    <article
      className={cx(CARD, 'group relative h-full transition-colors hover:border-line-hover')}
    >
      <div className={cx(PHOTO, 'overflow-hidden')}>
        <PropertyPhoto
          name={cover}
          alt=""
          loading="lazy"
          sizes="(width >= 64rem) 30vw, (width >= 48rem) 45vw, 90vw"
          className="size-full transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>

      <div className="mt-5 mb-5 flex grow flex-col items-start xl:mt-6 xl:mb-6 2xl:mt-7.5 2xl:mb-7.5">
        {variant === 'listing' && (
          <p className={cx(PILL, 'mb-4 2xl:mb-5')}>{t(`property.category.${category}`)}</p>
        )}
        <h3 className="text-card-title font-semibold">{name}</h3>
        <p className="mt-1 text-content-muted">
          {summary}…{' '}
          <Link
            to={path}
            aria-label={`${t('property.readMore')}: ${name}`}
            className="relative z-1 text-content underline underline-offset-2 transition-colors hover:text-primary-soft"
          >
            {t('property.readMore')}
          </Link>
        </p>
        {variant === 'featured' && (
          <ul className="mt-5 flex flex-wrap gap-1.5 2xl:mt-7.5 2xl:gap-2.5">
            <li className={PILL}>
              <Icon name="bed" className="size-5" />
              {t('property.bedroomCount', { count: bedrooms })}
            </li>
            <li className={PILL}>
              <Icon name="bath" className="size-5" />
              {t('property.bathroomCount', { count: bathrooms })}
            </li>
            <li className={PILL}>
              <Icon name="home" className="size-5" />
              {t(`property.type.${type}`)}
            </li>
          </ul>
        )}
      </div>

      <div className="flex items-center gap-5 lg:max-xl:flex-col lg:max-xl:items-stretch lg:max-xl:gap-4 xl:gap-7.5 2xl:gap-12.5">
        <p className="shrink-0">
          <span className="block text-control text-content-muted">{t('property.price')}</span>
          <span dir="ltr" className="text-card-title font-semibold">
            {formatPrice(price)}
          </span>
        </p>
        {/* The link covers the whole card, so a click anywhere on it opens the property. */}
        <Button
          to={path}
          variant="primary"
          aria-label={`${t('property.view')}: ${name}`}
          className="grow after:absolute after:inset-0 after:rounded-card max-xl:px-3"
        >
          {t('property.view')}
        </Button>
      </div>
    </article>
  );
}

/** The empty shape of a card, shown while the real ones load. */
export function PropertyCardSkeleton() {
  return (
    <div aria-hidden="true" className={cx(CARD, 'animate-pulse *:bg-surface')}>
      <div className={PHOTO} />
      <div className="mt-6 h-8 w-3/4 rounded-full" />
      <div className="mt-4 h-7 w-1/2 rounded-control" />
      <div className="mt-2 h-14 rounded-control" />
      <div className="mt-6 h-control rounded-control" />
    </div>
  );
}
