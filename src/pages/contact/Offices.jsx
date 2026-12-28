import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { cx } from '../../lib/cx.js';
import { mapLink, OFFICES, phoneLink } from './offices.js';

const REGIONS = ['all', 'regional', 'international'];
const PILL =
  'inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-pill 2xl:px-4.5 2xl:py-3';

/** The offices, and buttons that show one region of them. */
export default function Offices() {
  const { t } = useTranslation();
  const [region, setRegion] = useState('all');
  const offices = OFFICES.filter((office) => region === 'all' || office.region === region);

  return (
    <>
      <div
        role="group"
        aria-label={t('pages.contact.officeList.filter')}
        className="mb-7.5 grid grid-cols-3 gap-2.5 rounded-card bg-surface p-2.5 md:w-fit lg:mb-10 2xl:mb-12.5"
      >
        {REGIONS.map((name) => (
          <Button
            key={name}
            aria-pressed={region === name}
            onClick={() => setRegion(name)}
            variant={region === name ? 'secondary' : 'surface'}
            className={cx(
              'max-md:px-2 forced-colors:aria-pressed:border-[Highlight] forced-colors:aria-pressed:outline-2',
              region !== name && 'not-hover:text-content-muted',
            )}
          >
            {t(`pages.contact.officeList.${name}`)}
          </Button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {t('pages.contact.officeList.count', { count: offices.length })}
      </p>
      <ul className="grid gap-grid lg:grid-cols-2">
        {offices.map((office) => (
          <li key={office.id}>
            <OfficeCard {...office} />
          </li>
        ))}
      </ul>
    </>
  );
}

function OfficeCard({ id, email, phone, map }) {
  const { t } = useTranslation();
  const text = (name) => t(`pages.contact.officeList.items.${id}.${name}`);
  const linkPill = cx(PILL, 'transition-colors hover:border-line-hover hover:bg-line');

  return (
    <article className="flex h-full flex-col gap-5 rounded-card border border-line p-6 transition-colors hover:border-line-hover lg:gap-7.5 xl:p-10 2xl:p-12.5">
      <div className="flex grow flex-col gap-1">
        <p className="text-control">{text('kind')}</p>
        <h3 className="text-price font-semibold">{text('address')}</h3>
        <p className="mt-1.5 text-content-muted">{text('text')}</p>
      </div>
      <ul className="flex flex-wrap gap-2 2xl:gap-2.5">
        <li>
          <a href={`mailto:${email}`} className={linkPill}>
            <Icon name="mail" className="size-5" />
            {email}
          </a>
        </li>
        <li>
          <a href={phoneLink(phone)} className={linkPill}>
            <Icon name="phone" className="size-5" />
            <span dir="ltr">{phone}</span>
          </a>
        </li>
        <li className={PILL}>
          <Icon name="map-pin" className="size-5" />
          {text('city')}
        </li>
      </ul>
      <Button
        href={mapLink(map)}
        variant="primary"
        aria-label={t('pages.contact.officeList.directionsTo', { address: text('address') })}
      >
        {t('pages.contact.officeList.directions')}
      </Button>
    </article>
  );
}
