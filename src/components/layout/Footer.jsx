import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';
import Container from '../ui/Container.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from './Logo.jsx';
import { FOOTER_GROUPS, SOCIAL_LINKS } from './navigation.js';
import NewsletterForm from './NewsletterForm.jsx';

const LINK = 'transition-colors hover:text-primary-soft';

/** On phones, lines separate the groups: one below each, and one between the two columns. */
function LinkGroup({ label, links, className }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <div className={cx('relative', className)}>
      <div className="max-md:border-b max-md:border-line max-md:pb-5">
        <h2 className="mb-4.25 text-lead text-content-muted lg:mb-5.75 2xl:mb-6.5">{t(label)}</h2>
        <ul className="flex flex-col gap-2.75 lg:gap-4 2xl:gap-4.25">
          {links.map((link) => (
            <li key={link.label}>
              <Link to={localize(link.path)} className={cx(LINK, '-my-1 inline-block py-1')}>
                {t(link.label)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// The two groups in the second column on phones. Services stands beside Properties and Contact.
const COLUMN_LINE =
  'max-md:before:absolute max-md:before:inset-y-0 max-md:before:-inset-s-5 max-md:before:w-px max-md:before:bg-line';
const GROUP_CLASSES = {
  'nav.about': COLUMN_LINE,
  'nav.services': cx(COLUMN_LINE, 'max-md:row-span-2'),
};

export default function Footer() {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <footer>
      <Container className="flex flex-col gap-12.5 py-12.5 lg:flex-row lg:justify-between lg:gap-16 lg:py-20 xl:gap-25 2xl:gap-48 2xl:py-25">
        <div className="flex flex-col gap-5 lg:w-60 lg:shrink-0 lg:gap-6 xl:w-76 2xl:w-105.75 2xl:gap-7.5">
          <Logo large />
          <NewsletterForm />
        </div>

        <nav
          aria-label={t('layout.footerNav')}
          className="grid grow grid-cols-2 gap-x-10 gap-y-5 md:grid-cols-[repeat(5,auto)] md:justify-between md:gap-x-6"
        >
          {FOOTER_GROUPS.map((group) => (
            <LinkGroup key={group.label} {...group} className={GROUP_CLASSES[group.label]} />
          ))}
        </nav>
      </Container>

      <div className="bg-surface">
        <Container className="flex flex-col items-center gap-5 py-5 text-control lg:flex-row lg:justify-between lg:py-3.5 2xl:py-6.5">
          <div className="flex flex-col items-center gap-3 max-lg:order-last lg:flex-row lg:gap-5 2xl:gap-10">
            <p>{t('layout.copyright', { year: new Date().getFullYear() })}</p>
            <Link to={localize('/terms')} className={cx(LINK, '-my-1 py-1')}>
              {t('nav.terms')}
            </Link>
          </div>
          <ul className="flex gap-2 2xl:gap-2.5">
            {SOCIAL_LINKS.map(({ network, icon, url }) => (
              <li key={network}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('layout.social', { network })}
                  className={cx(
                    'grid size-15 place-items-center rounded-full bg-canvas transition-colors',
                    'hover:bg-primary active:bg-primary-active lg:size-10 2xl:size-13',
                  )}
                >
                  <Icon name={icon} className="size-6 2xl:size-7" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
