import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Icon from '../../components/ui/Icon.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';

/** A round link with its text along the edge. The text turns while the pointer is on it. */
export default function HeroBadge({ className }) {
  const { t, i18n } = useTranslation();
  const localize = useLocalizedPath();
  const pathId = useId();
  const isRtl = i18n.dir() === 'rtl';
  const text = t('pages.home.hero.badge');

  return (
    <Link
      to={localize('/properties')}
      aria-label={text}
      className={cx(
        'group grid size-29.5 place-items-center rounded-full border border-line bg-canvas transition-colors hover:border-line-hover lg:size-32 2xl:size-43.5',
        className,
      )}
    >
      <svg
        viewBox="0 0 128 128"
        aria-hidden="true"
        className="absolute inset-0 fill-current group-hover:animate-turn"
      >
        {isRtl ? (
          <TurnedWords words={['✨', ...text.split(' '), '✨']} />
        ) : (
          <>
            {/* Starts at the bottom and goes clockwise. */}
            <path id={pathId} fill="none" d="M64 107a43 43 0 0 1 0-86a43 43 0 0 1 0 86" />
            <text className="text-[11px] font-medium">
              <textPath href={`#${pathId}`} textLength="262" lengthAdjust="spacing">
                {`${text} ✨`}
              </textPath>
            </text>
          </>
        )}
      </svg>
      <span className="grid size-13 place-items-center rounded-full border border-line bg-surface transition-colors group-hover:border-primary group-hover:bg-primary lg:size-14.5 2xl:size-19.5">
        <Icon name="arrow-up-end" className="size-6 lg:size-7 2xl:size-8.5" />
      </span>
    </Link>
  );
}

const DEGREES_PER_WORD = 48;

/**
 * Arabic letters are joined, and Safari breaks them apart when they follow a curve.
 * So each word stays straight and is turned as a whole, from right to left over the top.
 */
function TurnedWords({ words }) {
  const middle = (words.length - 1) / 2;
  return words.map((word, index) => (
    <text
      key={index}
      x="64"
      y="22"
      textAnchor="middle"
      transform={`rotate(${(middle - index) * DEGREES_PER_WORD} 64 64)`}
      className="text-[13px] font-medium"
    >
      {/* The space keeps the words apart for tools that read the text. */}
      {`${word} `}
    </text>
  ));
}
