import { useState } from 'react';
import Icon from '../../components/ui/Icon.jsx';
import { cx } from '../../lib/cx.js';
import { getPhotoSources } from './photos.js';

/**
 * A photo that fills its box. If it cannot load, a grey box with an icon takes its place.
 *
 * @param {{ name: string, alt: string, sizes: string, className?: string }} props
 *   `name` is a file name in `assets/properties`. `className` must set the size of the box.
 */
export default function PropertyPhoto({ name, alt, sizes, className, ...rest }) {
  const [failedName, setFailedName] = useState(null);

  if (failedName === name) {
    return (
      <span
        className={cx('grid place-items-center bg-surface text-content-muted', className)}
        {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
      >
        <Icon name="photo" className="size-8" />
      </span>
    );
  }

  return (
    <img
      {...rest}
      {...getPhotoSources(name)}
      sizes={sizes}
      alt={alt}
      onError={() => setFailedName(name)}
      className={cx('bg-surface object-cover', className)}
    />
  );
}
