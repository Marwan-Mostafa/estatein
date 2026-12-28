import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import Icon from '../../components/ui/Icon.jsx';
import { cx } from '../../lib/cx.js';
import { FILTER_NAMES, FILTER_OPTIONS } from './filters.js';

const FILTER_ICONS = {
  location: 'map-pin',
  type: 'home',
  price: 'banknotes',
  size: 'cube',
  year: 'calendar',
};
/** Locations and types are also shown on the cards, so their labels live with the property texts. */
const OPTION_LABELS = {
  location: 'property.location',
  type: 'property.type',
  price: 'filters.price',
  size: 'filters.size',
  year: 'filters.year',
};

/**
 * The search field and the five filters. A filter applies as soon as it changes.
 *
 * @param {{
 *   query: import('./filters.js').PropertyQuery,
 *   onChange: (changes: Record<string, string>) => void,
 * }} props
 */
export default function PropertySearch({ query, onChange }) {
  const { t } = useTranslation();
  const { key } = useLocation();
  const searchRef = useRef(null);

  // The field follows every change of the address, such as the back button or cleared filters.
  useEffect(() => {
    searchRef.current.value = query.search;
  }, [key, query.search]);

  // Text that was typed but not submitted counts too, so the field always matches the results.
  function changeFilter(name, value) {
    onChange({ search: searchRef.current.value.trim(), [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onChange({ search: searchRef.current.value.trim() });
  }

  return (
    <search className="flex flex-col max-lg:gap-5">
      <form
        onSubmit={handleSubmit}
        className="rounded-card bg-surface p-1.5 lg:mx-20 lg:rounded-b-none lg:p-2.5 lg:pb-0 2xl:mx-34.5"
      >
        <div className="relative">
          <input
            ref={searchRef}
            type="search"
            name="search"
            defaultValue={query.search}
            aria-label={t('filters.searchLabel')}
            placeholder={t('filters.searchPlaceholder')}
            className="h-16.5 w-full rounded-control border border-line bg-canvas ps-5 pe-20 text-card-title transition-colors placeholder:text-placeholder hover:border-line-hover lg:h-20 lg:pe-50 2xl:h-25.5 2xl:ps-6 2xl:pe-60"
          />
          <button
            type="submit"
            aria-label={t('filters.submit')}
            className="absolute inset-e-2.5 top-1/2 flex h-12 min-w-14 -translate-y-1/2 items-center justify-center gap-2 rounded-control bg-primary px-4 text-control transition hover:bg-primary-hover hover:shadow-glow active:bg-primary-active active:shadow-none lg:inset-e-4 lg:h-control lg:px-5"
          >
            <Icon name="search" className="size-5 2xl:size-6" />
            <span className="max-lg:hidden">{t('filters.submit')}</span>
          </button>
        </div>
      </form>

      <div className="grid gap-5 rounded-card bg-surface p-5 md:max-lg:grid-cols-2 lg:grid-cols-5 lg:gap-2.5 lg:p-2.5 xl:gap-5">
        {FILTER_NAMES.map((name) => (
          <FilterSelect
            key={name}
            icon={FILTER_ICONS[name]}
            label={t(`filters.names.${name}`)}
            value={query[name]}
            options={FILTER_OPTIONS[name].map((value) => ({
              value,
              label: t(`${OPTION_LABELS[name]}.${value}`),
            }))}
            onChange={(value) => changeFilter(name, value)}
          />
        ))}
      </div>
    </search>
  );
}

function FilterSelect({ icon, label, value, options, onChange }) {
  return (
    <div className="relative">
      <Icon
        name={icon}
        className="pointer-events-none absolute inset-s-3.5 top-1/2 size-5 -translate-y-1/2 text-content-muted lg:max-xl:hidden 2xl:inset-s-5 2xl:size-6"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-s-10.5 top-1/2 h-5 -translate-y-1/2 border-s border-line lg:max-xl:hidden 2xl:inset-s-14 2xl:h-6"
      />
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cx(
          'h-field w-full appearance-none truncate rounded-control border bg-canvas ps-12.5 pe-12 text-control transition-colors lg:max-xl:ps-3.5 lg:max-xl:pe-10 2xl:ps-17 2xl:pe-15',
          // An active filter stands out from the others.
          value
            ? 'border-primary'
            : 'border-line text-content-muted hover:border-line-hover hover:text-content',
        )}
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-content">
            {option.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-e-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-surface lg:max-xl:inset-e-2 2xl:inset-e-4 2xl:size-8">
        <Icon name="chevron-down" className="size-4.5" />
      </span>
    </div>
  );
}
