// Mock currency conversion rates relative to USD
const MOCK_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 157.2,
  CAD: 1.37,
  AUD: 1.5,
};

/**
 * Converts an amount from a source currency to a target currency.
 * In a real application, this would fetch rates from an API.
 * @param amount The amount to convert.
 * @param fromCurrency The currency of the amount.
 * @param toCurrency The currency to convert to.
 * @returns The converted amount.
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string
): number {
  const fromRate = MOCK_RATES[fromCurrency.toUpperCase()];
  const toRate = MOCK_RATES[toCurrency.toUpperCase()];

  if (!fromRate || !toRate) {
    // Return original amount if currency is not in our mock list
    return amount;
  }

  // Convert to base (USD), then to target
  const amountInUsd = amount / fromRate;
  const convertedAmount = amountInUsd * toRate;

  return parseFloat(convertedAmount.toFixed(2));
}

export function getExchangeRate(
  fromCurrency: string,
  toCurrency: string
): number {
  const fromRate = MOCK_RATES[fromCurrency.toUpperCase()];
  const toRate = MOCK_RATES[toCurrency.toUpperCase()];
  
  if (!fromRate || !toRate) {
    return 1;
  }

  return parseFloat((toRate / fromRate).toFixed(4));
}
