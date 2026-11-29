"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Rebuild of the hotelier availability calendar (sample data).
 * - Click a day to start a stay, click a later day to end it.
 * - Toggle "Stop sale mode" to close / reopen individual dates.
 */

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const BASE_RATE = 120;
// Fixed start month keeps the demo deterministic for static rendering.
const START = { year: 2027, month: 0 };

const key = (y: number, m: number, d: number) => `${y}-${m}-${d}`;

/** Deterministic sample availability per day. */
function sampleDay(y: number, m: number, d: number) {
  const seed = (y * 372 + m * 31 + d) * 9301 + 49297;
  const rooms = seed % 7; // 0–6 rooms left
  const weekend = [5, 6].includes((new Date(y, m, d).getDay() + 6) % 7);
  return { rooms, price: BASE_RATE + (weekend ? 40 : 0) + (rooms <= 2 ? 25 : 0) };
}

export function BookingCalendar() {
  const [{ year, month }, setView] = useState(START);
  const [stopSales, setStopSales] = useState<Set<string>>(new Set());
  const [stopMode, setStopMode] = useState(false);
  const [range, setRange] = useState<{ start?: number; end?: number }>({});

  const days = useMemo(() => {
    const count = new Date(year, month + 1, 0).getDate();
    const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday first
    return { count, offset };
  }, [year, month]);

  const monthLabel = new Date(year, month, 1).toLocaleString("en-US", { month: "long", year: "numeric" });

  const isClosed = (d: number) => stopSales.has(key(year, month, d)) || sampleDay(year, month, d).rooms === 0;

  function changeMonth(delta: number) {
    const date = new Date(year, month + delta, 1);
    setView({ year: date.getFullYear(), month: date.getMonth() });
    setRange({});
  }

  function onDayClick(d: number) {
    if (stopMode) {
      const k = key(year, month, d);
      setStopSales((prev) => {
        const next = new Set(prev);
        if (next.has(k)) next.delete(k);
        else next.add(k);
        return next;
      });
      setRange({});
      return;
    }
    if (isClosed(d)) return;
    if (range.start === undefined || range.end !== undefined || d <= range.start) {
      setRange({ start: d });
      return;
    }
    // A stay can't span a closed night.
    for (let i = range.start; i < d; i++) if (isClosed(i)) return setRange({ start: d });
    setRange({ start: range.start, end: d });
  }

  const nights = range.start !== undefined && range.end !== undefined ? range.end - range.start : 0;
  const total =
    nights > 0
      ? Array.from({ length: nights }, (_, i) => sampleDay(year, month, range.start! + i).price).reduce((a, b) => a + b, 0)
      : 0;

  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)} className="grid size-9 place-items-center rounded-full hover:bg-accent-soft">
            <ChevronLeft className="size-4" />
          </button>
          <p className="min-w-36 text-center font-semibold" aria-live="polite">{monthLabel}</p>
          <button type="button" aria-label="Next month" onClick={() => changeMonth(1)} className="grid size-9 place-items-center rounded-full hover:bg-accent-soft">
            <ChevronRight className="size-4" />
          </button>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={stopMode} onChange={(e) => setStopMode(e.target.checked)} className="size-4 accent-[var(--accent)]" />
          Stop sale mode
        </label>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1">{w}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: days.offset }, (_, i) => (
          <div key={`e${i}`} />
        ))}
        {Array.from({ length: days.count }, (_, i) => {
          const d = i + 1;
          const { rooms, price } = sampleDay(year, month, d);
          const stopped = stopSales.has(key(year, month, d));
          const closed = stopped || rooms === 0;
          const inRange = range.start !== undefined && d >= range.start && d <= (range.end ?? range.start);
          return (
            <button
              key={d}
              type="button"
              onClick={() => onDayClick(d)}
              aria-pressed={inRange}
              aria-label={`${monthLabel.split(" ")[0]} ${d}: ${closed ? (stopped ? "stop sale" : "sold out") : `${rooms} rooms, $${price}`}`}
              className={cn(
                "flex aspect-square flex-col items-center justify-center rounded-lg border text-sm transition-colors sm:aspect-[4/3]",
                inRange
                  ? "border-accent bg-accent text-accent-foreground"
                  : closed
                    ? "border-transparent bg-red-500/10 text-red-600 dark:text-red-400"
                    : "border-border hover:border-accent",
                closed && !stopMode && "cursor-not-allowed",
              )}
            >
              <span className="font-medium">{d}</span>
              <span className={cn("hidden text-[10px] sm:block", !inRange && "text-muted", closed && "text-current")}>
                {stopped ? "Stop" : rooms === 0 ? "Sold" : `$${price}`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm">
        <div className="flex flex-wrap gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-accent" />Selected</span>
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-red-500/40" />Closed</span>
        </div>
        <p aria-live="polite">
          {nights > 0 ? (
            <>
              <span className="text-muted">{nights} night{nights > 1 && "s"} · </span>
              <span className="font-semibold">${total}</span>
            </>
          ) : stopMode ? (
            <span className="text-muted">Click dates to open or close them</span>
          ) : (
            <span className="text-muted">Pick check-in, then check-out</span>
          )}
        </p>
      </div>
    </div>
  );
}
