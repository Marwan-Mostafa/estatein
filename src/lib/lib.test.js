import { expect, test } from 'vitest';
import { formatArea, formatPrice, padCount } from './format.js';
import { matchesSearch, normalizeText } from './search.js';
import { isEmail, isPhone } from './validation.js';

test('formats prices, areas and counts', () => {
  expect(formatPrice(1_250_000)).toBe('$1,250,000');
  expect(formatArea(2500, 'en')).toBe('2,500');
  expect(formatArea(2500, 'ar')).toBe('232');
  expect([4, 12].map(padCount)).toEqual(['04', '12']);
});

test('search ignores case, accents and Arabic spelling variants', () => {
  expect(normalizeText(' Café ')).toBe('cafe');
  expect(normalizeText('أُوستِن')).toBe(normalizeText('اوستن'));
  expect(matchesSearch('Seaside Serenity Villa', 'villa sea')).toBe(true);
  expect(matchesSearch('Seaside Serenity Villa', 'villa miami')).toBe(false);
  expect(matchesSearch('anything', '')).toBe(true);
});

test('accepts real emails and phone numbers only', () => {
  expect(['a@b.co', ' sara@example.com '].every(isEmail)).toBe(true);
  expect(['', 'sara@', 'sara@example'].some(isEmail)).toBe(false);
  expect(['+20 100 000 0000', '(555) 010-0199', '٠١٠٠٠٠٠٠٠٠٠'].every(isPhone)).toBe(true);
  expect(['', '12345', 'call me 5550100', '1234567890123456'].some(isPhone)).toBe(false);
});
