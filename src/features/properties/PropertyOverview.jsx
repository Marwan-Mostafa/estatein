import { useTranslation } from 'react-i18next';
import Icon from '../../components/ui/Icon.jsx';
import { formatArea, padCount } from '../../lib/format.js';

const CARD = 'rounded-card border border-line p-5 lg:p-10 2xl:p-12.5';

/**
 * The description with the room counts, next to the list of features.
 * @param {{ property: import('../../lib/api/properties.js').Property }} props
 */
export default function PropertyOverview({ property }) {
  const { t, i18n } = useTranslation();
  const { description, features, bedrooms, bathrooms, area } = property;
  const facts = [
    { icon: 'bed', label: t('property.bedrooms'), value: padCount(bedrooms) },
    { icon: 'bath', label: t('property.bathrooms'), value: padCount(bathrooms) },
    {
      icon: 'area',
      label: t('property.area'),
      value: t('property.areaValue', { value: formatArea(area, i18n.language) }),
    },
  ];

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2 2xl:gap-7.5">
      <section aria-labelledby="description-title" className={CARD}>
        <h2 id="description-title" className="text-card-title font-semibold">
          {t('details.description')}
        </h2>
        <p className="mt-2.5 text-content-muted">{description}</p>
        <dl className="mt-5 grid grid-cols-2 gap-y-4 border-t border-line pt-4 md:grid-cols-[1fr_1fr_1.25fr] lg:mt-10 xl:grid-cols-3 2xl:mt-12.5">
          {facts.map(({ icon, label, value }, index) => (
            <div
              key={icon}
              className={
                index === 0
                  ? undefined
                  : 'border-line max-md:not-last:border-s max-md:not-last:ps-4 last:max-md:col-span-full last:max-md:border-t last:max-md:pt-4 md:border-s md:ps-2.5'
              }
            >
              <dt className="flex items-center gap-1 text-control text-content-muted">
                <Icon name={icon} className="size-5 2xl:size-6" />
                {label}
              </dt>
              <dd className="mt-1.5 text-card-title font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="features-title" className={CARD}>
        <h2 id="features-title" className="text-card-title font-semibold">
          {t('details.features')}
        </h2>
        <ul className="mt-5 flex flex-col gap-5 lg:mt-7.5 2xl:mt-10 2xl:gap-7.5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2.5 border-s border-primary bg-linear-to-r from-surface to-transparent px-3 py-3 text-content-muted lg:px-4 lg:py-3.5 2xl:py-4.5 rtl:bg-linear-to-l"
            >
              <Icon name="bolt" className="size-5 text-content 2xl:size-6" />
              {feature}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
