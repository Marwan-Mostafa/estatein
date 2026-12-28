/**
 * Makes text easier to match: ignores case, accents and Arabic diacritics,
 * and treats Arabic letters that people often swap as the same letter.
 * @param {string} text
 */
export function normalizeText(text) {
  return text
    .normalize('NFKD')
    .replace(/\p{M}|ـ/gu, '')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase()
    .trim();
}

/** True when every word of the search is somewhere in the text. */
export function matchesSearch(text, search) {
  const normalized = normalizeText(text);
  return normalizeText(search)
    .split(/\s+/)
    .every((word) => normalized.includes(word));
}
