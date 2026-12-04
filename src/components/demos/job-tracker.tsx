"use client";

import { useState } from "react";
import { Plus, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Small rebuild of the JobSeeky dashboard (sample data).
 * Today's progress against a daily target, plus reply and interview rates.
 */

const DAILY_TARGET = 10;

const STATUSES = [
  "Applied",
  "HR Screening",
  "Technical Interview",
  "Final Interview",
  "Offer Received",
  "Rejected",
  "No Response",
] as const;

type Status = (typeof STATUSES)[number];

// Same rules as the real app: which statuses mean the company replied, or that you reached an interview.
const RESPONDED = new Set<Status>(["HR Screening", "Technical Interview", "Final Interview", "Offer Received", "Rejected"]);
const INTERVIEWED = new Set<Status>(["HR Screening", "Technical Interview", "Final Interview", "Offer Received"]);

type Row = { id: number; role: string; company: string; source: string; status: Status };

const SAMPLE: Row[] = [
  { id: 1, role: "Frontend Developer", company: "Northwind Labs", source: "LinkedIn", status: "Technical Interview" },
  { id: 2, role: "Full-Stack Engineer", company: "Bluepeak Systems", source: "TopJobs", status: "Applied" },
  { id: 3, role: "React Developer", company: "Cinnamon Digital", source: "ITPro", status: "Rejected" },
  { id: 4, role: "Software Engineer", company: "Harbor Tech", source: "XpressJobs", status: "No Response" },
  { id: 5, role: "Next.js Developer", company: "Lotus Apps", source: "LinkedIn", status: "HR Screening" },
];

const START_TODAY = 6;

function percent(part: number, whole: number) {
  return whole ? `${Math.round((part / whole) * 100)}%` : "–";
}

export function JobTracker() {
  const [rows, setRows] = useState(SAMPLE);
  const [today, setToday] = useState(START_TODAY);

  const replied = rows.filter((r) => RESPONDED.has(r.status)).length;
  const interviewed = rows.filter((r) => INTERVIEWED.has(r.status)).length;
  const progress = Math.min(today / DAILY_TARGET, 1);
  const reached = today >= DAILY_TARGET;

  const setStatus = (id: number, status: Status) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));

  const reset = () => {
    setRows(SAMPLE);
    setToday(START_TODAY);
  };

  return (
    <div className="glass rounded-2xl p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Applied today</p>
          <p className="mt-1 font-mono text-3xl font-semibold" aria-live="polite">
            <span className={reached ? "text-accent" : undefined}>{today}</span>
            <span className="text-lg text-muted"> / {DAILY_TARGET}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setToday((n) => n + 1)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-accent bg-accent px-4 text-sm text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Plus className="size-4" /> Log application
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset the demo"
            className="glass-pill inline-flex size-9 items-center justify-center rounded-full border transition-colors hover:border-accent"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </div>

      <div
        className="mt-4 h-2.5 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-label="Daily target"
        aria-valuemin={0}
        aria-valuemax={DAILY_TARGET}
        aria-valuenow={Math.min(today, DAILY_TARGET)}
      >
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
      </div>
      <p className="mt-2 text-xs text-muted">
        {reached ? "Target reached for today. The streak continues." : `${DAILY_TARGET - today} more to reach today's target.`}
      </p>

      <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
        {[
          { label: "Applications", value: String(rows.length) },
          { label: "Reply rate", value: percent(replied, rows.length) },
          { label: "Interview rate", value: percent(interviewed, rows.length) },
        ].map((s) => (
          <div key={s.label} className="glass-pill rounded-xl border px-2 py-3">
            <dt className="text-xs text-muted">{s.label}</dt>
            <dd className="mt-1 font-mono text-lg font-semibold text-accent">{s.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-6 divide-y divide-border border-t border-border">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
            <div className="min-w-0">
              <p className="truncate font-medium">{r.role}</p>
              <p className="text-xs text-muted">
                {r.company} · {r.source}
              </p>
            </div>
            <select
              value={r.status}
              onChange={(e) => setStatus(r.id, e.target.value as Status)}
              aria-label={`Status for ${r.role} at ${r.company}`}
              className={cn(
                "glass-pill h-8 rounded-lg border px-2 text-xs",
                INTERVIEWED.has(r.status) && "border-accent text-accent",
              )}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s} className="bg-background text-foreground">
                  {s}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">Sample data. Company names are made up.</p>
    </div>
  );
}
