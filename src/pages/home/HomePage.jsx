import { useTranslation } from 'react-i18next';
import { useLoaderData } from 'react-router';
import CarouselSection from '../../components/sections/CarouselSection.jsx';
import QuickLinks from '../../components/sections/QuickLinks.jsx';
import Container from '../../components/ui/Container.jsx';
import FaqSection from '../../features/faq/FaqSection.jsx';
import FeaturedProperties from './FeaturedProperties.jsx';
import HomeHero from './HomeHero.jsx';
import TestimonialCard from './TestimonialCard.jsx';

export default function HomePage() {
  const { t } = useTranslation();
  const { featured } = useLoaderData();

  return (
    <>
      <title>{t('pages.home.metaTitle')}</title>
      <meta name="description" content={t('pages.home.description')} />
      <HomeHero />
      <QuickLinks id="features" framed />
      <Container className="flex flex-col gap-section-heading py-section-heading">
        <FeaturedProperties properties={featured} />
        <CarouselSection
          id="testimonials"
          title={t('pages.home.sections.testimonials')}
          description={t('testimonials.description')}
          showAll={t('testimonials.viewAll')}
        >
          {t('testimonials.items', { returnObjects: true }).map((item) => (
            <TestimonialCard key={item.id} {...item} />
          ))}
        </CarouselSection>
        <FaqSection />
      </Container>
    </>
  );
}
