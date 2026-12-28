import { useTranslation } from 'react-i18next';
import houseInHand from '../../assets/about/house-in-hand.webp';
import CarouselSection, { HEADING_SPACE } from '../../components/sections/CarouselSection.jsx';
import Stats from '../../components/sections/Stats.jsx';
import Container from '../../components/ui/Container.jsx';
import RingIcon from '../../components/ui/RingIcon.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import { cx } from '../../lib/cx.js';
import { padCount } from '../../lib/format.js';
import ClientCard from './ClientCard.jsx';
import { FRAMED_CARD } from './styles.js';
import TeamCard from './TeamCard.jsx';

const VALUES = [
  { id: 'trust', icon: 'star' },
  { id: 'excellence', icon: 'academic-cap' },
  { id: 'client', icon: 'people' },
  { id: 'commitment', icon: 'star' },
];
const ACHIEVEMENTS = ['years', 'clients', 'recognition'];

export default function AboutPage() {
  const { t } = useTranslation();
  const heading = (id) => ({
    id: `${id}-title`,
    title: t(`pages.about.sections.${id}`),
    description: t(`pages.about.${id}.description`),
  });

  return (
    <Container className="flex flex-col gap-section-heading pt-12.5 pb-section lg:pt-17.5 2xl:pt-25">
      <title>{t('pages.about.metaTitle')}</title>
      <meta name="description" content={t('pages.about.description')} />

      <section
        id="hero"
        className="grid items-center gap-7.5 lg:grid-cols-2 lg:gap-10 xl:gap-15 2xl:gap-20"
      >
        <div className="flex flex-col gap-10 lg:gap-12.5 2xl:gap-15">
          <SectionHeading
            as="h1"
            title={t('pages.about.title')}
            description={t('pages.about.description')}
          />
          <Stats className="py-3.5 lg:py-5 2xl:py-6" />
        </div>
        <img
          src={houseInHand}
          alt={t('pages.about.photo')}
          fetchPriority="high"
          width="979"
          height="696"
          className="w-full rounded-card border border-line max-lg:order-first"
        />
      </section>

      <section
        id="values"
        aria-labelledby="values-title"
        className="mt-5.5 grid items-center gap-10 lg:mt-7.5 lg:grid-cols-[1fr_2fr] lg:gap-12.5 xl:gap-20 2xl:gap-24"
      >
        <SectionHeading {...heading('values')} />
        <ul className={cx(FRAMED_CARD, 'grid p-5 md:grid-cols-2 md:p-7.5 xl:p-12.5 2xl:p-15')}>
          {VALUES.map(({ id, icon }, index) => (
            <li
              key={id}
              className="border-line py-5 not-last:border-b first:pt-0 last:pb-0 md:py-6 md:nth-2:pt-0 md:nth-3:border-b-0 md:nth-3:pb-0 2xl:py-7.5"
            >
              <div
                className={cx(
                  'h-full border-line',
                  index % 2 === 0 ? 'md:border-e md:pe-6 2xl:pe-7.5' : 'md:ps-6 2xl:ps-7.5',
                )}
              >
                <div className="mb-3 flex items-center gap-2.5 lg:mb-4 2xl:gap-3.5">
                  <RingIcon name={icon} variant="full" />
                  <h3 className="text-card-title font-semibold">
                    {t(`pages.about.values.items.${id}.title`)}
                  </h3>
                </div>
                <p className="text-content-muted">{t(`pages.about.values.items.${id}.text`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="achievements" aria-labelledby="achievements-title">
        <SectionHeading {...heading('achievements')} className={HEADING_SPACE} />
        <ul className="grid gap-7.5 lg:grid-cols-3 2xl:gap-10">
          {ACHIEVEMENTS.map((id) => (
            <li
              key={id}
              className={cx(
                FRAMED_CARD,
                'flex flex-col gap-3.5 p-7.5 lg:gap-6 xl:p-10 2xl:gap-7.5 2xl:p-12.5',
              )}
            >
              <h3 className="text-price font-semibold">
                {t(`pages.about.achievements.items.${id}.title`)}
              </h3>
              <p className="text-content-muted">{t(`pages.about.achievements.items.${id}.text`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="process" aria-labelledby="process-title">
        <SectionHeading {...heading('process')} className={HEADING_SPACE} />
        <ol className="grid gap-x-grid gap-y-7.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-10 2xl:gap-y-12.5">
          {t('pages.about.process.items', { returnObjects: true }).map(({ title, text }, index) => (
            <Step key={title} number={index + 1} title={title} text={text} />
          ))}
        </ol>
      </section>

      <section id="team" aria-labelledby="team-title">
        <SectionHeading {...heading('team')} className={HEADING_SPACE} />
        <ul className="grid gap-grid md:grid-cols-2 lg:grid-cols-4">
          {t('pages.about.team.items', { returnObjects: true }).map((person) => (
            <li key={person.id}>
              <TeamCard {...person} />
            </li>
          ))}
        </ul>
      </section>

      <CarouselSection
        id="clients"
        title={t('pages.about.sections.clients')}
        description={t('pages.about.clients.description')}
        columns={2}
      >
        {t('pages.about.clients.items', { returnObjects: true }).map((client) => (
          <ClientCard key={client.id} {...client} />
        ))}
      </CarouselSection>
    </Container>
  );
}

/** The purple light starts at the corner under the step's number and fades along the border. */
function Step({ number, title, text }) {
  const { t } = useTranslation();

  return (
    <li className="group flex flex-col">
      <p className="border-s border-primary px-4 py-3.5 2xl:px-5 2xl:py-4.5">
        {t('pages.about.process.step', { number: padCount(number) })}
      </p>
      <div className="relative grow rounded-card rounded-ss-none border border-line bg-linear-135 from-primary/20 to-transparent to-25% p-7.5 transition-colors group-hover:border-line-hover before:absolute before:-inset-s-px before:-top-px before:h-px before:w-1/2 before:bg-linear-to-r before:from-primary before:to-transparent after:absolute after:-inset-s-px after:-top-px after:h-2/3 after:w-px after:bg-linear-to-b after:from-primary after:to-transparent xl:p-10 2xl:p-12.5 rtl:bg-linear-225 rtl:before:bg-linear-to-l">
        <h3 className="mb-3 text-card-title font-semibold lg:mb-4">{title}</h3>
        <p className="text-content-muted">{text}</p>
      </div>
    </li>
  );
}
