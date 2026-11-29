import { NextResponse } from "next/server";
import { FALLBACK_RATES, type ExchangeRates } from "@/lib/currency";

export async function GET() {
  try {
    const res = await fetch("https://api.frankfurter.dev/v2/rates?base=GEL", {
      next: { revalidate: 21600 },
    });

    if (res.ok) {
      const data = (await res.json()) as Array<{ quote: string; rate: number; date?: string }> | {
        rates?: Record<string, number>;
        date?: string;
      };

      let usd = FALLBACK_RATES.USD;
      let eur = FALLBACK_RATES.EUR;
      let updatedAt = FALLBACK_RATES.updatedAt;

      if (Array.isArray(data)) {
        for (const item of data) {
          if (item.quote === "USD" && typeof item.rate === "number") usd = item.rate;
          if (item.quote === "EUR" && typeof item.rate === "number") eur = item.rate;
          if (item.date) updatedAt = item.date;
        }
      } else if (data?.rates) {
        if (typeof data.rates.USD === "number") usd = data.rates.USD;
        if (typeof data.rates.EUR === "number") eur = data.rates.EUR;
        if (data.date) updatedAt = data.date;
      }

      const payload: ExchangeRates = {
        GEL: 1,
        USD: usd,
        EUR: eur,
        updatedAt,
        isLive: true,
      };
      return NextResponse.json(payload);
    }
  } catch {
    // Fall back gracefully when offline or rate-limited
  }

  return NextResponse.json(FALLBACK_RATES);
}
