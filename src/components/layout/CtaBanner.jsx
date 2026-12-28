import { useTranslation } from 'react-i18next';
import tilesPattern from '../../assets/tiles-pattern.svg';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';

/** The call to action above the footer of every page. */
export default function CtaBanner() {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden border-y border-line"
    >
      {/* Physical sides on purpose: the pattern is symmetrical. */}
      <img
        src={tilesPattern}
        alt=""
        className="absolute right-0 bottom-0 -z-10 h-40 w-auto max-w-none md:h-full"
      />
      <img
        src={tilesPattern}
        alt=""
        className="absolute top-0 left-0 -z-10 h-40 w-auto max-w-none max-md:rotate-180 md:h-full md:-scale-x-100"
      />

      <Container className="flex flex-col gap-10 py-12.5 lg:flex-row lg:items-center lg:gap-40 lg:py-14.5 2xl:gap-60 2xl:py-24.5">
        <div className="flex grow flex-col gap-2.5 2xl:gap-3.5">
          <h2 id="cta-title" className="text-title font-semibold">
            {t('layout.cta.title')}
          </h2>
          <p className="text-content-muted">{t('layout.cta.description')}</p>
        </div>
        <Button to={localize('/properties')} variant="primary" className="shrink-0">
          {t('layout.cta.action')}
        </Button>
      </Container>
    </section>
  );
}
