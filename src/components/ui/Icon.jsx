import { cx } from '../../lib/cx.js';
import { ICONS } from './icons.js';

const SOLID = { fill: 'currentColor', fillRule: 'evenodd', clipRule: 'evenodd' };
const OUTLINE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

/**
 * Icons are decorative unless `label` is set.
 * Directional icons mirror by themselves in right-to-left pages.
 *
 * @param {{ name: keyof typeof ICONS, label?: string, className?: string }} props
 *   `className` replaces the default size, so include a size in it.
 */
export default function Icon({ name, label, className = 'size-6' }) {
  const { paths, solid, directional } = ICONS[name];

  return (
    <svg
      viewBox="0 0 24 24"
      className={cx('shrink-0', directional && 'rtl:-scale-x-100', className)}
      {...(solid ? SOLID : OUTLINE)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
