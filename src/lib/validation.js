/**
 * A light check that catches typing mistakes. Only a sent email can prove an address exists.
 * @param {string} value
 */
export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/**
 * Accepts the ways people write phone numbers, in Latin or Arabic digits.
 * @param {string} value
 */
export function isPhone(value) {
  const digits = value.match(/\p{Nd}/gu) ?? [];
  return /^[\p{Nd}\s()+.-]+$/u.test(value.trim()) && digits.length >= 7 && digits.length <= 15;
}

export function isFilled(value) {
  return typeof value === 'string' ? value.trim() !== '' : Boolean(value);
}
