"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Rebuild of the multi-currency pricing widget (sample data).
 * Net supplier rate (USD) → agent markup → converted sell price.
 */

// Sample exchange rates (1 USD = x). The real system pulls these automatically.
const RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  LKR: 298,
  INR: 84,
} as const;

type Currency = keyof typeof RATES;

const NET_RATE_USD = 145;

function format(amount: number, currency: Currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "LKR" || currency === "INR" ? 0 : 2,
  }).format(amount);
}

export function CurrencyPricing() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [markup, setMarkup] = useState(15);
  const [nights, setNights] = useState(3);

  const rate = RATES[currency];
  const net = NET_RATE_USD * nights * rate;
  const markupAmount = net * (markup / 100);
  const sell = net + markupAmount;

  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <fieldset>
        <legend className="text-sm font-medium">Display currency</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(Object.keys(RATES) as Currency[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === currency}
              onClick={() => setCurrency(c)}
              className={cn(
                "h-9 rounded-full border px-4 text-sm transition-colors",
                c === currency ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="flex justify-between font-medium">
            Agent markup <span className="font-mono text-accent">{markup}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={40}
            value={markup}
            onChange={(e) => setMarkup(Number(e.target.value))}
            className="mt-3 w-full accent-[var(--accent)]"
          />
        </label>
        <label className="block text-sm">
          <span className="flex justify-between font-medium">
            Nights <span className="font-mono text-accent">{nights}</span>
          </span>
          <input
            type="range"
            min={1}
            max={14}
            value={nights}
            onChange={(e) => setNights(Number(e.target.value))}
            className="mt-3 w-full accent-[var(--accent)]"
          />
        </label>
      </div>

      <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm" aria-live="polite">
        <div className="flex justify-between">
          <dt className="text-muted">Net rate ({nights} × {format(NET_RATE_USD * rate, currency)})</dt>
          <dd className="font-mono">{format(net, currency)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Markup ({markup}%)</dt>
          <dd className="font-mono">+ {format(markupAmount, currency)}</dd>
        </div>
        <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
          <dt>Agent sell price</dt>
          <dd className="font-mono text-accent">{format(sell, currency)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-muted">Sample rate: 1 USD = {rate} {currency}</p>
    </div>
  );
}
