import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { FRAMED_CARD } from './styles.js';
import { cx } from '../../lib/cx.js';

/** The clients are fictional, so their website is the address reserved for examples. */
const WEBSITE = 'https://example.com/';

export default function ClientCard({ name, year, domain, category, quote }) {
  const { t } = useTranslation();

  return (
    <article
      className={cx(
        FRAMED_CARD,
        'flex h-full flex-col gap-7.5 p-6 lg:p-7.5 xl:p-10 2xl:gap-10 2xl:p-12.5',
      )}
    >
      <header className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-content-muted">{t('pages.about.clients.since', { year })}</p>
          <h3 className="text-price font-semibold">{name}</h3>
        </div>
        <Button
          href={WEBSITE}
          variant="surface"
          aria-label={t('pages.about.clients.visitName', { name })}
          className="shrink-0"
        >
          {t('pages.about.clients.visit')}
        </Button>
      </header>
      <dl className="grid grid-cols-2">
        <Fact icon="squares" label={t('pages.about.clients.domain')} value={domain} />
        <Fact
          icon="bolt-outline"
          label={t('pages.about.clients.category')}
          value={category}
          className="border-s border-line ps-4 xl:ps-5"
        />
      </dl>
      <figure className="grow rounded-card border border-line p-5 xl:p-6 2xl:p-7.5">
        <figcaption className="mb-3 text-content-muted">
          {t('pages.about.clients.said')} <span aria-hidden="true">🤗</span>
        </figcaption>
        <blockquote>{quote}</blockquote>
      </figure>
    </article>
  );
}

function Fact({ icon, label, value, className }) {
  return (
    <div className={cx('pe-3', className)}>
      <dt className="mb-1 flex items-center gap-1 text-control text-content-muted">
        <Icon name={icon} className="size-5 2xl:size-6" />
        {label}
      </dt>
      <dd>{value}</dd>
    </div>
  );
}
