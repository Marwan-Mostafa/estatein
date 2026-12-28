const TRANSFER_TAX_RATE = 0.02;
const MONTHLY_TAX_RATE = 0.001;
const DOWN_PAYMENT_RATE = 0.2;
const LEGAL_FEES = 3000;
const INSPECTION = 500;
const YEARLY_INSURANCE = 1200;

/**
 * Every amount in the pricing section, in US dollars.
 * The rates come from the design's example, a $1,250,000 villa.
 * @param {{ price: number, monthlyFee: number }} property
 */
export function getCosts({ price, monthlyFee }) {
  const transferTax = Math.round(price * TRANSFER_TAX_RATE);
  const downPayment = Math.round(price * DOWN_PAYMENT_RATE);
  return {
    price,
    transferTax,
    legalFees: LEGAL_FEES,
    inspection: INSPECTION,
    yearlyInsurance: YEARLY_INSURANCE,
    additionalFees: transferTax + LEGAL_FEES + INSPECTION + YEARLY_INSURANCE,
    downPayment,
    mortgage: price - downPayment,
    monthlyTax: Math.round(price * MONTHLY_TAX_RATE),
    monthlyFee,
    monthlyInsurance: YEARLY_INSURANCE / 12,
  };
}
