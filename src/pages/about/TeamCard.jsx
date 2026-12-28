import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import davidBrown from '../../assets/about/david-brown.webp';
import maxMitchell from '../../assets/about/max-mitchell.webp';
import michaelTurner from '../../assets/about/michael-turner.webp';
import sarahJohnson from '../../assets/about/sarah-johnson.webp';
import Icon from '../../components/ui/Icon.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';

const PORTRAITS = {
  'max-mitchell': maxMitchell,
  'sarah-johnson': sarahJohnson,
  'david-brown': davidBrown,
  'michael-turner': michaelTurner,
};

/** A person of the team. "Say Hello" leads to the contact form, because the people are fictional. */
export default function TeamCard({ id, name, role }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <article className="group flex h-full flex-col rounded-card border border-line p-5 text-center transition-colors hover:border-line-hover lg:p-4 xl:p-6 2xl:p-7.5">
      <div className="relative">
        <div className="aspect-[257/220] overflow-hidden rounded-[10px]">
          <img
            loading="lazy"
            src={PORTRAITS[id]}
            alt=""
            className="size-full bg-surface object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </div>
        <a
          href="https://x.com/"
          target="_blank"
          rel="noreferrer"
          aria-label={t('pages.about.team.twitter', { name })}
          className="absolute bottom-0 left-1/2 grid aspect-3/2 w-[24%] min-w-13 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-primary transition hover:bg-primary-hover hover:shadow-glow active:bg-primary-active"
        >
          <Icon name="twitter" className="size-5 lg:size-6 2xl:size-7" />
        </a>
      </div>
      <h3 className="mt-12 text-card-title font-semibold 2xl:mt-14">{name}</h3>
      <p className="mt-0.5 grow text-content-muted">{role}</p>
      <Link
        to={localize('/contact#contact-form')}
        aria-label={t('pages.about.team.sayHelloTo', { name })}
        className="group/hello mt-5 flex items-center justify-between rounded-full border border-line bg-surface p-2.5 ps-5 transition-colors hover:border-line-hover hover:bg-line 2xl:mt-7.5 2xl:p-3.5 2xl:ps-6"
      >
        <span>
          {t('pages.about.team.sayHello')} <span aria-hidden="true">👋</span>
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-primary transition-colors group-hover/hello:bg-primary-hover 2xl:size-11">
          <Icon name="send" className="size-5 -rotate-45 2xl:size-6 rtl:rotate-45" />
        </span>
      </Link>
    </article>
  );
}
