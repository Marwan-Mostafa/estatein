import { useTranslation } from 'react-i18next';
import { cx } from '../../lib/cx.js';

const STATS = ['customers', 'properties', 'years'];

/** The company in three numbers. `className` sets the vertical padding of the boxes. */
export default function Stats({ className = 'py-3.5' }) {
  const { t } = useTranslation();

  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4 2xl:gap-5">
      {STATS.map((name) => (
        <div
          key={name}
          className={cx(
            'flex flex-col-reverse justify-end gap-0.5 rounded-card border border-line bg-surface px-3.5 max-md:text-center max-md:last:col-span-full xl:px-4.5 2xl:px-6',
            className,
          )}
        >
          <dt className="text-content-muted">{t(`stats.${name}.label`)}</dt>
          <dd className="text-figure font-bold">{t(`stats.${name}.value`)}</dd>
        </div>
      ))}
    </dl>
  );
}
