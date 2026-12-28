import { useId } from 'react';
import { cx } from '../../lib/cx.js';
import Icon from './Icon.jsx';

const SIZES = {
  md: 'size-12 lg:size-15 2xl:size-20',
  lg: 'size-12.5 lg:size-15 2xl:size-18.5',
};

/** A circle that fades out twice. `turned` rotates the fade by a quarter turn. */
function FadingRing({ radius, turned }) {
  const id = useId();
  const [x1, y1, x2, y2] = turned ? [0.1, 0.2, 0.9, 0.8] : [0.8, 0.1, 0.2, 0.9];

  return (
    <>
      <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
        <stop offset="0.1" stopColor="currentColor" />
        <stop offset="0.4" stopColor="currentColor" stopOpacity="0" />
        <stop offset="0.6" stopColor="currentColor" stopOpacity="0" />
        <stop offset="0.9" stopColor="currentColor" />
      </linearGradient>
      <circle cx="30" cy="30" r={radius} fill="none" stroke={`url(#${id})`} />
    </>
  );
}

/**
 * A purple icon inside a ring. The rings turn a little when a `group` around them is hovered.
 *
 * @param {{ name: keyof typeof import('./icons.js').ICONS, variant?: 'fading' | 'full' }} props
 */
export default function RingIcon({ name, variant = 'fading' }) {
  if (variant === 'full') {
    return (
      <span
        className={cx(
          SIZES.lg,
          'grid shrink-0 place-items-center rounded-full border border-primary text-primary-soft',
        )}
      >
        <Icon name={name} className="size-6 lg:size-7 2xl:size-8" />
      </span>
    );
  }

  return (
    <span className={cx(SIZES.md, 'relative grid shrink-0 place-items-center text-primary-soft')}>
      <svg
        viewBox="0 0 60 60"
        aria-hidden="true"
        className="absolute inset-0 opacity-80 transition-transform duration-500 motion-safe:group-hover:rotate-90"
      >
        <FadingRing radius={29.5} />
        <g opacity="0.6">
          <FadingRing radius={21.5} turned />
        </g>
      </svg>
      <Icon name={name} className="size-5 lg:size-6 2xl:size-8" />
    </span>
  );
}
