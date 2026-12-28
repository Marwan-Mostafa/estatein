import { useTranslation } from 'react-i18next';
import { useLoaderData } from 'react-router';
import Container from '../../components/ui/Container.jsx';
import Icon from '../../components/ui/Icon.jsx';
import SectionHeading, { HEADING_SPACE } from '../../components/ui/SectionHeading.jsx';
import FaqSection from '../../features/faq/FaqSection.jsx';
import InquiryForm from '../../features/inquiry/InquiryForm.jsx';
import PropertyGallery from '../../features/properties/PropertyGallery.jsx';
import PropertyOverview from '../../features/properties/PropertyOverview.jsx';
import PropertyPricing from '../../features/properties/PropertyPricing.jsx';
import { formatPrice } from '../../lib/format.js';

export default function PropertyDetailsPage() {
  const { t } = useTranslation();
  const property = useLoaderData();
  const { slug, name, summary, location, price, photos } = property;

  return (
    <Container className="flex flex-col gap-section pt-12.5 pb-section lg:pt-20 2xl:pt-30">
      <title>{`${name} | Estatein`}</title>
      <meta name="description" content={`${summary}…`} />

      <div className="flex flex-col gap-5 2xl:gap-7.5">
        <header className="mb-2.5 flex flex-wrap items-center gap-x-5 gap-y-4 lg:mb-5">
          <h1 className="text-price font-semibold max-md:w-full">{name}</h1>
          <p className="flex items-center gap-1 rounded-field border border-line px-2 py-1.5 text-control">
            <Icon name="map-pin" className="size-5" />
            {t(`property.location.${location}`)}
          </p>
          <p className="flex items-baseline gap-1.5 md:ms-auto md:flex-col md:gap-0">
            <span className="text-control text-content-muted">{t('property.price')}</span>
            <span dir="ltr" className="text-card-title font-semibold">
              {formatPrice(price)}
            </span>
          </p>
        </header>
        {/* The key starts the gallery again for another property. */}
        <PropertyGallery key={slug} name={name} photos={photos} />
        <PropertyOverview property={property} />
      </div>

      <section
        id="inquiry"
        aria-labelledby="inquiry-title"
        className="grid items-start gap-10 lg:grid-cols-[5fr_9fr] lg:gap-12.5 xl:gap-17.5"
      >
        <SectionHeading
          id="inquiry-title"
          title={t('details.inquire', { name })}
          description={t('details.inquireDescription')}
          className="lg:-mt-7 2xl:-mt-8"
        />
        <InquiryForm key={slug} property={property} labelledBy="inquiry-title" />
      </section>

      <section id="pricing" aria-labelledby="pricing-title">
        <SectionHeading
          id="pricing-title"
          title={t('details.pricing')}
          description={t('details.pricingDescription', { name })}
          className={HEADING_SPACE}
        />
        <PropertyPricing property={property} />
      </section>

      <FaqSection />
    </Container>
  );
}
