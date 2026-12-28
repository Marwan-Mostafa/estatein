import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';
import { formatPrice } from '../../lib/format.js';
import { getCosts } from './costs.js';

/** Each item is a key of `getCosts`, or a cost that depends on the lender (`text`). */
const GROUPS = [
  {
    id: 'fees',
    items: [
      'transferTax',
      'legalFees',
      'inspection',
      'yearlyInsurance',
      { key: 'mortgageFees', text: 'costs.varies' },
    ],
  },
  { id: 'monthly', items: ['monthlyTax', 'monthlyFee'], isSingleColumn: true },
  { id: 'initial', items: ['price', 'additionalFees', 'downPayment', 'mortgage'] },
  {
    id: 'expenses',
    // The first two already have their notes in the monthly costs.
    items: [
      { key: 'monthlyTax', hideNote: true },
      { key: 'monthlyFee', hideNote: true },
      { key: 'mortgagePayment', text: 'costs.variesByTerms' },
      'monthlyInsurance',
    ],
  },
];

/** @param {{ property: import('../../lib/api/properties.js').Property }} props */
export default function PropertyPricing({ property }) {
  const { t } = useTranslation();
  const costs = getCosts(property);

  return (
    <div className="flex flex-col gap-7.5 lg:gap-10 2xl:gap-12.5">
      <p className="flex flex-col gap-2.5 rounded-card border border-line bg-surface p-5 md:flex-row md:items-center md:gap-5 lg:px-10 2xl:px-12.5 2xl:py-7.5">
        <strong className="text-card-title font-semibold">{t('details.note')}</strong>
        <span className="border-line text-control text-content-muted md:border-s md:py-1 md:ps-5">
          {t('details.noteText')}
        </span>
      </p>

      <div className="grid gap-7.5 lg:grid-cols-[11.5rem_1fr] lg:gap-12.5 2xl:grid-cols-[15rem_1fr]">
        <p>
          <span className="block text-content-muted">{t('details.listingPrice')}</span>
          <span dir="ltr" className="text-figure font-semibold">
            {formatPrice(property.price)}
          </span>
        </p>
        <div className="flex flex-col gap-5 lg:gap-10 2xl:gap-12.5">
          {GROUPS.map((group) => (
            <CostGroup key={group.id} costs={costs} {...group} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CostGroup({ id, items, isSingleColumn, costs }) {
  const { t, i18n } = useTranslation();
  const localize = useLocalizedPath();
  const title = t(`costs.groups.${id}`);

  return (
    <section
      aria-labelledby={`costs-${id}`}
      className="rounded-card border border-line p-5 lg:p-10 2xl:p-12.5"
    >
      <div className="flex items-center justify-between gap-5 pb-5 lg:pb-7.5 2xl:pb-10">
        <h3 id={`costs-${id}`} className="text-card-title font-semibold">
          {title}
        </h3>
        <Button
          to={localize('/contact#contact-form')}
          variant="surface"
          aria-label={t('details.learnMoreAbout', { topic: title })}
        >
          {t('details.learnMore')}
        </Button>
      </div>
      <dl className={cx('grid', !isSingleColumn && 'xl:grid-cols-2')}>
        {items.map((item) => {
          const { key, text, hideNote } = typeof item === 'string' ? { key: item } : item;
          const hasNote = !hideNote && i18n.exists(`costs.notes.${key}`);
          return (
            <div
              key={key}
              className={cx(
                'border-t border-line py-5 last:pb-0 lg:py-7.5 2xl:py-10',
                !isSingleColumn &&
                  'relative xl:before:absolute xl:before:inset-y-7.5 xl:before:inset-s-0 xl:before:border-line xl:last:before:bottom-0 xl:last:odd:col-span-2 xl:even:ps-5 xl:even:before:border-s xl:nth-last-[2]:odd:pb-0 2xl:before:inset-y-10',
              )}
            >
              <dt className="text-control text-content-muted">{t(`costs.labels.${key}`)}</dt>
              <dd className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2 2xl:mt-3.5">
                <span dir={text ? undefined : 'ltr'} className="text-card-title font-semibold">
                  {text ? t(text) : formatPrice(costs[key])}
                </span>
                {hasNote && (
                  <span className="rounded-2xl border border-line bg-surface px-3 py-1 text-pill text-content-muted 2xl:px-4 2xl:py-2">
                    {t(`costs.notes.${key}`)}
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
