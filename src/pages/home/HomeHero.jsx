import { useTranslation } from 'react-i18next';
import towersSmall from '../../assets/home/towers-720.webp';
import towers from '../../assets/home/towers-1352.webp';
import Stats from '../../components/sections/Stats.jsx';
import Button from '../../components/ui/Button.jsx';
import Container from '../../components/ui/Container.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import HeroBadge from './HeroBadge.jsx';

/** On wide screens the photo reaches the edge of the window, outside the page container. */
export default function HomeHero() {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <section id="hero" className="relative">
      <Container className="grid gap-15 pt-10 pb-10 lg:min-h-153.75 lg:grid-cols-2 lg:items-center lg:py-12.5 2xl:min-h-200.75 2xl:gap-20">
        <div className="relative lg:order-last">
          <div className="aspect-[358/302] overflow-hidden rounded-card border border-line lg:hidden">
            <HeroPhoto />
          </div>
          <HeroBadge className="absolute! inset-s-0 -bottom-10 lg:hidden" />
        </div>

        <div className="flex flex-col gap-10 lg:gap-12.5 2xl:gap-15">
          <div className="flex flex-col gap-5 2xl:gap-6">
            <h1 className="max-w-xl text-hero font-semibold 2xl:max-w-2xl">
              {t('pages.home.title')}
            </h1>
            <p className="text-content-muted">{t('pages.home.description')}</p>
          </div>
          <div className="flex flex-col gap-4 md:flex-row 2xl:gap-5">
            <Button to={localize('/about')}>{t('pages.home.hero.learnMore')}</Button>
            <Button to={localize('/properties')} variant="primary">
              {t('pages.home.hero.browse')}
            </Button>
          </div>
          <Stats />
        </div>
      </Container>

      <div className="absolute inset-y-0 inset-s-[52.1%] inset-e-0 max-lg:hidden">
        <HeroPhoto />
        <HeroBadge className="absolute! -inset-s-16 top-[16%] 2xl:-inset-s-21.75" />
      </div>
    </section>
  );
}

/** Mirrored in Arabic, so its purple light stays at the edge of the window. */
function HeroPhoto() {
  return (
    <img
      src={towers}
      srcSet={`${towersSmall} 720w, ${towers} 1352w`}
      sizes="(width >= 64rem) 48vw, 92vw"
      alt=""
      fetchPriority="high"
      className="size-full bg-surface object-cover object-[60%_100%] rtl:-scale-x-100"
    />
  );
}
