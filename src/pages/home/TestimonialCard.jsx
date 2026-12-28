import { useTranslation } from 'react-i18next';
import emelieThomson from '../../assets/home/emelie-thomson.webp';
import johnMans from '../../assets/home/john-mans.webp';
import wadeWarren from '../../assets/home/wade-warren.webp';
import Icon from '../../components/ui/Icon.jsx';

const PORTRAITS = {
  'wade-warren': wadeWarren,
  'emelie-thomson': emelieThomson,
  'john-mans': johnMans,
};
const AVATAR = 'size-12.5 rounded-full 2xl:size-15';
const STARS = [1, 2, 3, 4, 5];

/** Clients without a portrait in the design get the first letter of their name. */
export default function TestimonialCard({ id, title, text, name, place }) {
  const { t } = useTranslation();

  return (
    <figure className="flex h-full flex-col gap-7.5 rounded-card border border-line p-7.5 transition-colors hover:border-line-hover xl:p-10 2xl:gap-10 2xl:p-12.5">
      <div role="img" aria-label={t('testimonials.rating')} className="flex gap-2 2xl:gap-2.5">
        {STARS.map((star) => (
          <span
            key={star}
            className="grid size-7.5 place-items-center rounded-full border border-line bg-surface text-rating lg:size-9 2xl:size-11"
          >
            <Icon name="star" className="size-4 lg:size-5 2xl:size-6" />
          </span>
        ))}
      </div>
      <blockquote className="flex grow flex-col gap-1.5 lg:gap-2.5 2xl:gap-3.5">
        <p className="text-card-title font-semibold">{title}</p>
        <p>{text}</p>
      </blockquote>
      <figcaption className="flex items-center gap-2.5 2xl:gap-3">
        {PORTRAITS[id] ? (
          <img loading="lazy" src={PORTRAITS[id]} alt="" className={AVATAR} />
        ) : (
          <span
            aria-hidden="true"
            className={`${AVATAR} grid place-items-center border border-line bg-surface text-lead font-semibold text-primary-soft`}
          >
            {name[0]}
          </span>
        )}
        <span>
          <span className="block text-lead">{name}</span>
          <span className="block text-content-muted">{place}</span>
        </span>
      </figcaption>
    </figure>
  );
}
