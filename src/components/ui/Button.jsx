import { Link } from 'react-router';
import { cx } from '../../lib/cx.js';

const VARIANTS = {
  primary:
    'border-primary bg-primary hover:border-primary-hover hover:bg-primary-hover hover:shadow-glow active:border-primary-active active:bg-primary-active active:shadow-none',
  secondary: 'border-line bg-canvas hover:border-line-hover hover:bg-line active:bg-surface',
  surface: 'border-line bg-surface hover:border-line-hover hover:bg-line active:bg-canvas',
};

/**
 * Renders a link when `to` or `href` is set, and a button otherwise.
 * `to` is a page of this site. `href` is another site, which opens in a new tab.
 *
 * While `loading`, the button stays focusable, ignores clicks and is announced as busy.
 *
 * @param {{
 *   variant?: 'primary' | 'secondary' | 'surface',
 *   to?: import('react-router').To,
 *   href?: string,
 *   loading?: boolean,
 *   type?: 'button' | 'submit' | 'reset',
 *   className?: string,
 *   onClick?: import('react').MouseEventHandler,
 *   children: import('react').ReactNode,
 * }} props
 */
export default function Button({
  variant = 'secondary',
  to,
  href,
  loading = false,
  type = 'button',
  className,
  onClick,
  children,
  ...rest
}) {
  const classes = cx(
    'inline-flex min-h-control items-center justify-center gap-2 rounded-control border px-5 text-center text-control text-content transition 2xl:px-6',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress',
    VARIANTS[variant],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={classes}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  function handleClick(event) {
    // preventDefault also stops a submit button from sending its form twice.
    if (loading) event.preventDefault();
    else onClick?.(event);
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={handleClick}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}
