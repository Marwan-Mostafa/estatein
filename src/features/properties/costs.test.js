import { expect, test } from 'vitest';
import { getCosts } from './costs.js';

test("matches the design's example", () => {
  expect(getCosts({ price: 1_250_000, monthlyFee: 300 })).toEqual({
    price: 1_250_000,
    transferTax: 25_000,
    legalFees: 3000,
    inspection: 500,
    yearlyInsurance: 1200,
    additionalFees: 29_700,
    downPayment: 250_000,
    mortgage: 1_000_000,
    monthlyTax: 1250,
    monthlyFee: 300,
    monthlyInsurance: 100,
  });
});
