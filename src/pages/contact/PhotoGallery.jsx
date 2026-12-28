import { useTranslation } from 'react-i18next';
import agent from '../../assets/contact/agent.webp';
import colleagues from '../../assets/contact/colleagues.webp';
import handshake from '../../assets/contact/handshake.webp';
import manager from '../../assets/contact/manager.webp';
import planning from '../../assets/contact/planning.webp';
import workspace from '../../assets/contact/workspace.webp';
import wavesPattern from '../../assets/waves-pattern.svg';
import SectionHeading from '../../components/ui/SectionHeading.jsx';

const PHOTOS = [
  { name: 'workspace', src: workspace, size: 'col-span-2' },
  { name: 'colleagues', src: colleagues, size: 'col-span-2' },
  { name: 'planning', src: planning, size: 'col-span-2' },
  { name: 'manager', src: manager },
  { name: 'agent', src: agent },
];
const PHOTO =
  'h-full w-full rounded-[10px] bg-surface object-cover transition-transform duration-500 motion-safe:group-hover:scale-105';
const FRAME = 'group overflow-hidden rounded-[10px]';

export default function PhotoGallery() {
  const { t } = useTranslation();

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="mt-5.5 grid grid-cols-4 gap-2.5 rounded-card border border-line bg-surface bg-cover bg-center p-6 md:gap-grid lg:mt-7.5 lg:p-10 xl:p-15 2xl:p-20"
      style={{ backgroundImage: `url("${wavesPattern}")` }}
    >
      {PHOTOS.map(({ name, src, size = '' }) => (
        <div key={name} className={`${FRAME} ${size} h-18 md:h-32 lg:h-48 2xl:h-59`}>
          <img
            loading="lazy"
            src={src}
            alt={t(`pages.contact.photos.alt.${name}`)}
            className={PHOTO}
          />
        </div>
      ))}
      <SectionHeading
        id="gallery-title"
        title={t('pages.contact.sections.gallery')}
        description={t('pages.contact.photos.description')}
        className="col-span-full py-5 lg:col-span-2 lg:self-center lg:py-0 lg:pe-5"
      />
      <div className={`${FRAME} col-span-full h-34 md:h-60 lg:col-span-2 lg:h-55 2xl:h-70`}>
        <img
          loading="lazy"
          src={handshake}
          alt={t('pages.contact.photos.alt.handshake')}
          className={PHOTO}
        />
      </div>
    </section>
  );
}
