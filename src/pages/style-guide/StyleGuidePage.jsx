import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ArrowButton from '../../components/ui/ArrowButton.jsx';
import Button from '../../components/ui/Button.jsx';
import Container from '../../components/ui/Container.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { ICONS } from '../../components/ui/icons.js';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import SampleForm from './SampleForm.jsx';

const COLORS = [
  { name: 'canvas', className: 'bg-canvas' },
  { name: 'surface', className: 'bg-surface' },
  { name: 'line', className: 'bg-line' },
  { name: 'check-line', className: 'bg-check-line' },
  { name: 'content-muted', className: 'bg-content-muted' },
  { name: 'primary', className: 'bg-primary' },
  { name: 'primary-soft', className: 'bg-primary-soft' },
  { name: 'danger', className: 'bg-danger' },
];

const SAMPLE_COUNTS = [0, 1, 2, 5, 12, 100];

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <h2 id={id} className="border-b border-line pb-4 text-card-title font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Development page that shows every shared component and state. */
export default function StyleGuidePage() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  return (
    <Container className="flex flex-col gap-15 py-15">
      <title>{t('styleGuide.metaTitle')}</title>
      <meta name="robots" content="noindex" />

      <SectionHeading
        as="h1"
        title={t('styleGuide.title')}
        description={t('styleGuide.description')}
        action={<Button variant="surface">{t('styleGuide.buttons.surface')}</Button>}
      />

      <Section id="colors" title={t('styleGuide.sections.colors')}>
        <ul className="grid grid-cols-2 gap-grid md:grid-cols-4">
          {COLORS.map(({ name, className }) => (
            <li key={name} className="rounded-card border border-line p-3">
              <div className={`mb-3 h-16 rounded-control border border-line ${className}`} />
              <p>{t(`styleGuide.colors.${name}`)}</p>
              <code dir="ltr" className="text-control text-content-muted">
                {name}
              </code>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="typography" title={t('styleGuide.sections.typography')}>
        <p className="text-hero font-semibold">{t('styleGuide.typography.hero')}</p>
        <p className="text-title font-semibold">{t('styleGuide.typography.title')}</p>
        <p className="text-card-title font-semibold">{t('styleGuide.typography.cardTitle')}</p>
        <p className="max-w-3xl text-content-muted">{t('styleGuide.typography.body')}</p>
      </Section>

      <Section id="buttons" title={t('styleGuide.sections.buttons')}>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">{t('styleGuide.buttons.primary')}</Button>
          <Button>{t('styleGuide.buttons.secondary')}</Button>
          <Button variant="surface">{t('styleGuide.buttons.surface')}</Button>
          <Button disabled>{t('styleGuide.buttons.disabled')}</Button>
          <Button variant="primary" loading={loading}>
            {loading ? t('styleGuide.buttons.loading') : t('styleGuide.form.submit')}
          </Button>
          <Button aria-pressed={loading} onClick={() => setLoading((current) => !current)}>
            {t('styleGuide.buttons.toggleLoading')}
          </Button>
          <ArrowButton
            direction="start"
            label={t('results.previous')}
            disabled
            onClick={() => {}}
          />
          <ArrowButton direction="end" label={t('results.next')} onClick={() => {}} />
        </div>
      </Section>

      <Section id="icons" title={t('styleGuide.sections.icons')}>
        <ul className="flex flex-wrap gap-4">
          {Object.keys(ICONS).map((name) => (
            <li
              key={name}
              className="flex items-center gap-2.5 rounded-control border border-line px-4 py-3"
            >
              <Icon name={name} />
              <code dir="ltr" className="text-control text-content-muted">
                {name}
              </code>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="form" title={t('styleGuide.sections.form')}>
        <SampleForm />
      </Section>

      <Section id="language" title={t('styleGuide.sections.language')}>
        <ul className="flex flex-wrap gap-4">
          {SAMPLE_COUNTS.map((count) => (
            <li key={count} className="rounded-control border border-line px-4 py-3">
              {t('common.propertyCount', { count })}
            </li>
          ))}
        </ul>
      </Section>
    </Container>
  );
}
