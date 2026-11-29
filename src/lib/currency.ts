export type CurrencyCode = "GEL" | "USD" | "EUR";

export interface ExchangeRates {
  GEL: number;
  USD: number;
  EUR: number;
  updatedAt: string;
  isLive: boolean;
}

// Conservative baseline fallback if Frankfurter is unreachable offline
export const FALLBACK_RATES: ExchangeRates = {
  GEL: 1,
  USD: 0.365,
  EUR: 0.345,
  updatedAt: "2026-11-28",
  isLive: false,
};

export function formatMoney(amountGel: number, currency: CurrencyCode, rates: ExchangeRates): string {
  if (currency === "GEL") {
    return `${Math.round(amountGel).toLocaleString("en-US")} ₾`;
  }
  const factor = rates[currency] || FALLBACK_RATES[currency];
  const converted = Math.round(amountGel * factor);
  const symbol = currency === "USD" ? "$" : "€";
  return `~${symbol}${converted.toLocaleString("en-US")}`;
}
