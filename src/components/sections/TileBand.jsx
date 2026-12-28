import { Link } from 'react-router';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';
import Icon from '../ui/Icon.jsx';
import RingIcon from '../ui/RingIcon.jsx';

const TEXT = 'text-body font-semibold lg:text-base 2xl:text-lead';
const COVER = 'after:absolute after:inset-0 after:rounded-card';

/**
 * A row of large links with icons, from one side of the screen to the other.
 *
 * @param {{
 *   label: string,
 *   tiles: {
 *     id: string,
 *     icon: string,
 *     text?: string,
 *     path?: string,
 *     href?: string,
 *     links?: { text: string, label: string, url: string }[],
 *   }[],
 *   framed?: boolean,
 *   id?: string,
 * }} props A tile has a site `path`, another kind of address in `href`, or several `links`.
 *   `framed` keeps the page margins around the band on phones.
 */
export default function TileBand({ label, tiles, framed = false, id }) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cx(
        'relative border-line bg-canvas p-2.5 ring-7 ring-surface xl:p-2.5 2xl:p-5 2xl:ring-10',
        framed
          ? 'max-md:mx-gutter max-md:rounded-card max-md:border md:border-y'
          : 'border-y max-md:ring-5',
      )}
    >
      <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 2xl:gap-5">
        {tiles.map((tile) => (
          <Tile key={tile.id} {...tile} />
        ))}
      </ul>
    </section>
  );
}

function Tile({ icon, text, path, href, links }) {
  const localize = useLocalizedPath();

  return (
    <li className="group relative flex flex-col items-center justify-center gap-3.5 rounded-card border border-line bg-surface px-3 py-5 text-center transition-colors hover:border-line-hover hover:bg-surface-raised lg:gap-4 lg:px-5 lg:py-7.5 2xl:gap-5 2xl:py-10">
      <Icon
        name="arrow-up-end"
        className="absolute inset-e-3 top-3 size-6 text-line-hover transition-colors group-hover:text-primary-soft lg:inset-e-5 lg:top-5 2xl:inset-e-6 2xl:top-6 2xl:size-8"
      />
      <RingIcon name={icon} />
      {path && (
        <Link to={localize(path)} className={cx(TEXT, COVER)}>
          {text}
        </Link>
      )}
      {href && (
        <a href={href} dir="ltr" className={cx(TEXT, COVER, 'max-w-full wrap-anywhere')}>
          {text}
        </a>
      )}
      {links && (
        <ul className="flex flex-wrap justify-center gap-x-3 gap-y-2.5 lg:gap-x-5 2xl:gap-x-7.5">
          {links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className={cx(
                  TEXT,
                  '-my-1 inline-block py-1 underline-offset-4 transition-colors hover:text-primary-soft hover:underline',
                )}
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
