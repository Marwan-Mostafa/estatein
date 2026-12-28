const LOCALES = { en: 'en-US', ar: 'ar-u-nu-latn' };
const SQUARE_METERS_PER_FOOT = 0.09290304;

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

/** Prices look the same in both languages. Show them inside `dir="ltr"`. */
export function formatPrice(amount) {
  return dollars.format(amount);
}

/** Area in the unit of the language: square feet in English, square meters in Arabic. */
export function formatArea(squareFeet, language) {
  const value = language === 'ar' ? Math.round(squareFeet * SQUARE_METERS_PER_FOOT) : squareFeet;
  return new Intl.NumberFormat(LOCALES[language]).format(value);
}

/** 4 becomes '04', as the design writes small counts. */
export function padCount(count) {
  return String(count).padStart(2, '0');
}
