import { useTranslation } from 'react-i18next';
import { HEADING_SPACE } from '../../components/sections/CarouselSection.jsx';
import TileBand from '../../components/sections/TileBand.jsx';
import Container from '../../components/ui/Container.jsx';
import PageHero from '../../components/ui/PageHero.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import ContactForm from '../../features/inquiry/ContactForm.jsx';
import { OFFICES, phoneLink } from './offices.js';
import Offices from './Offices.jsx';
import PhotoGallery from './PhotoGallery.jsx';

const [HEADQUARTERS] = OFFICES;
const NETWORKS = [
  { text: 'Instagram', url: 'https://www.instagram.com/' },
  { text: 'LinkedIn', url: 'https://www.linkedin.com/' },
  { text: 'Facebook', url: 'https://www.facebook.com/' },
];

export default function ContactPage() {
  const { t } = useTranslation();
  const methods = [
    {
      id: 'email',
      icon: 'mail',
      text: HEADQUARTERS.email,
      href: `mailto:${HEADQUARTERS.email}`,
    },
    {
      id: 'phone',
      icon: 'phone',
      text: HEADQUARTERS.phone,
      href: phoneLink(HEADQUARTERS.phone),
    },
    {
      id: 'headquarters',
      icon: 'map-pin',
      text: t('pages.contact.methods.headquarters'),
      path: '/contact#offices',
    },
    {
      id: 'social',
      icon: 'logo',
      links: NETWORKS.map((network) => ({
        ...network,
        label: t('pages.contact.methods.newTab', { network: network.text }),
      })),
    },
  ];

  return (
    <>
      <title>{t('pages.contact.metaTitle')}</title>
      <meta name="description" content={t('pages.contact.description')} />
      <PageHero title={t('pages.contact.title')} description={t('pages.contact.description')} />
      <TileBand label={t('pages.contact.methods.label')} tiles={methods} />

      <Container className="flex flex-col gap-section-heading pt-section-heading pb-section">
        <section id="contact-form" aria-labelledby="contact-form-title">
          <SectionHeading
            id="contact-form-title"
            title={t('pages.contact.sections.contact-form')}
            description={t('pages.contact.formDescription')}
            className={HEADING_SPACE}
          />
          <ContactForm labelledBy="contact-form-title" />
        </section>
        <section id="offices" aria-labelledby="offices-title">
          <SectionHeading
            id="offices-title"
            title={t('pages.contact.sections.offices')}
            description={t('pages.contact.officeList.description')}
            className={HEADING_SPACE}
          />
          <Offices />
        </section>
        <PhotoGallery />
      </Container>
    </>
  );
}
