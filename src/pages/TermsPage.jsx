import { useTranslation } from 'react-i18next';
import Container from '../components/ui/Container.jsx';
import PageHero from '../components/ui/PageHero.jsx';

const SECTIONS = ['use', 'content', 'privacy'];

/** Says plainly that the site is a demo, and what happens to what visitors write. */
export default function TermsPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{t('pages.terms.metaTitle')}</title>
      <meta name="description" content={t('pages.terms.description')} />
      <PageHero title={t('pages.terms.title')} description={t('pages.terms.description')} />
      <Container className="flex flex-col gap-10 py-section lg:gap-15">
        {SECTIONS.map((id) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="max-w-3xl">
            <h2 id={`${id}-title`} className="mb-4 text-price font-semibold">
              {t(`pages.terms.sections.${id}`)}
            </h2>
            <div className="flex flex-col gap-3 text-content-muted">
              {t(`pages.terms.text.${id}`, { returnObjects: true }).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
