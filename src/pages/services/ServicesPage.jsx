import { useTranslation } from 'react-i18next';
import wavesPattern from '../../assets/waves-pattern.svg';
import { HEADING_SPACE } from '../../components/sections/CarouselSection.jsx';
import QuickLinks from '../../components/sections/QuickLinks.jsx';
import Button from '../../components/ui/Button.jsx';
import Container from '../../components/ui/Container.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import RingIcon from '../../components/ui/RingIcon.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';

const SECTIONS = {
  'property-value': [
    { id: 'valuation', icon: 'chart-bar' },
    { id: 'marketing', icon: 'chart-pie' },
    { id: 'negotiation', icon: 'coins' },
    { id: 'closing', icon: 'megaphone' },
  ],
  'property-management': [
    { id: 'tenants', icon: 'squares-plus' },
    { id: 'maintenance', icon: 'swatch' },
    { id: 'finance', icon: 'sparkles' },
    { id: 'legal', icon: 'sun' },
  ],
};
const INVESTMENTS = [
  { id: 'insight', icon: 'chart-bar' },
  { id: 'returns', icon: 'fire' },
  { id: 'strategies', icon: 'light-bulb' },
  { id: 'diversification', icon: 'sun' },
];
const CARD = 'rounded-card border border-line p-6 xl:p-10 2xl:p-12.5';

export default function ServicesPage() {
  const { t } = useTranslation();
  const heading = (section) => ({
    id: `${section}-title`,
    title: t(`pages.services.sections.${section}`),
    description: t(`pages.services.descriptions.${section}`),
  });

  return (
    <>
      <title>{t('pages.services.metaTitle')}</title>
      <meta name="description" content={t('pages.services.description')} />
      <PageHero title={t('pages.services.title')} description={t('pages.services.description')} />
      <QuickLinks />

      <Container className="flex flex-col gap-section-heading pt-section-heading pb-section">
        {Object.entries(SECTIONS).map(([section, cards]) => (
          <section key={section} id={section} aria-labelledby={`${section}-title`}>
            <SectionHeading {...heading(section)} className={HEADING_SPACE} />
            <ul className="grid gap-grid md:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => (
                <ServiceCard key={card.id} {...card} />
              ))}
              <li className="md:col-span-full lg:col-span-2">
                <ContactPrompt section={section} />
              </li>
            </ul>
          </section>
        ))}

        <section
          id="investments"
          aria-labelledby="investments-title"
          className="grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-12.5 2xl:gap-15"
        >
          <div className="flex flex-col gap-7.5 lg:gap-10 2xl:gap-12.5">
            <SectionHeading {...heading('investments')} />
            <ContactPrompt section="investments" stacked />
          </div>
          <ul className="grid gap-2.5 rounded-card bg-surface p-2.5 md:grid-cols-2 lg:mt-10 2xl:gap-5 2xl:p-5">
            {INVESTMENTS.map((card) => (
              <ServiceCard key={card.id} {...card} />
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}

function ServiceCard({ id, icon }) {
  const { t } = useTranslation();

  return (
    <li id={id} className={cx(CARD, 'group bg-canvas transition-colors hover:border-line-hover')}>
      <div className="mb-4 flex items-center gap-2.5 lg:mb-5 lg:gap-4 2xl:mb-6 2xl:gap-5">
        <RingIcon name={icon} />
        <h3 className="text-card-title font-semibold">{t(`pages.services.cards.${id}.title`)}</h3>
      </div>
      <p className="text-content-muted">{t(`pages.services.cards.${id}.text`)}</p>
    </li>
  );
}

/** Leads to the contact form. `stacked` puts the button below the text at every width. */
function ContactPrompt({ section, stacked = false }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();
  const title = t(`pages.services.cta.${section}.title`);

  return (
    <div
      className={cx(
        CARD,
        'flex h-full flex-col justify-center gap-5 bg-surface bg-center',
        !stacked && 'lg:grid lg:grid-cols-[1fr_auto] lg:content-center lg:items-center lg:gap-7.5',
      )}
      style={{ backgroundImage: `url("${wavesPattern}")` }}
    >
      <h3 className={cx('font-semibold', stacked ? 'text-card-title' : 'text-price')}>{title}</h3>
      <p className={cx(!stacked && 'text-content-muted max-lg:order-last lg:col-span-full')}>
        {t(`pages.services.cta.${section}.text`)}
      </p>
      <Button
        to={localize('/contact#contact-form')}
        aria-label={`${t('pages.services.cta.action')}: ${title}`}
        className={stacked ? '' : 'lg:col-start-2 lg:row-start-1'}
      >
        {t('pages.services.cta.action')}
      </Button>
    </div>
  );
}
