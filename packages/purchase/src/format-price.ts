const HYDRATION_STABLE_LOCALE = "en";

export function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat(HYDRATION_STABLE_LOCALE, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}
