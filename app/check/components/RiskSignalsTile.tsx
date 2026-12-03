"use client";

import { useState } from "react";
import { AlertTriangle, ChevronDown, HelpCircle, ShieldAlert, ShieldCheck } from "lucide-react";
import type { RiskSignalSummary } from "@/lib/website-trust-report";

const TONE_STYLES = {
  safe: {
    tile: "border-emerald-100 bg-emerald-50/70 dark:border-emerald-900/50 dark:bg-emerald-950/25",
    label: "text-emerald-600 dark:text-emerald-300",
    headline: "text-emerald-700 dark:text-emerald-300",
    Icon: ShieldCheck,
  },
  warning: {
    tile: "border-amber-100 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/25",
    label: "text-amber-600 dark:text-amber-300",
    headline: "text-amber-700 dark:text-amber-300",
    Icon: AlertTriangle,
  },
  danger: {
    tile: "border-red-100 bg-red-50/70 dark:border-red-900/50 dark:bg-red-950/25",
    label: "text-red-600 dark:text-red-300",
    headline: "text-red-700 dark:text-red-300",
    Icon: ShieldAlert,
  },
  unknown: {
    tile: "border-slate-200 bg-slate-50/70 dark:border-gray-700 dark:bg-gray-800/50",
    label: "text-slate-500 dark:text-gray-400",
    headline: "text-slate-600 dark:text-gray-300",
    Icon: HelpCircle,
  },
} as const;

/**
 * The "Risk Signals" tile in the live risk snapshot. Shows what was actually
 * found rather than a bare count, and expands into the individual signals so a
 * user can act on them instead of guessing what the number means.
 */
export default function RiskSignalsTile({ summary }: { summary: RiskSignalSummary }) {
  const [open, setOpen] = useState(false);
  const tone = TONE_STYLES[summary.tone];
  const { Icon } = tone;
  const expandable = summary.signals.length > 0;

  return (
    <div className={`rounded-2xl border p-4 ${tone.tile}`}>
      <div className="flex items-center gap-1.5">
        <Icon className={`h-3.5 w-3.5 ${tone.label}`} aria-hidden="true" />
        <p className={`text-xs font-semibold uppercase tracking-wider ${tone.label}`}>Risk Signals</p>
      </div>

      <p className={`mt-2 text-lg font-black leading-tight ${tone.headline}`}>{summary.headline}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-gray-400">{summary.subline}</p>

      {expandable && (
        <>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className={`mt-3 inline-flex items-center gap-1 text-xs font-bold underline-offset-2 hover:underline ${tone.headline}`}
          >
            {open ? "Hide details" : `Show ${summary.signals.length === 1 ? "the signal" : `all ${summary.signals.length} signals`}`}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>

          {open && (
            <ul className="mt-3 space-y-2.5 border-t border-black/5 pt-3 dark:border-white/10">
              {summary.signals.map((signal) => (
                <li key={signal.id} className="flex gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                      signal.severity === "critical" ? "bg-red-500" : "bg-amber-500"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {signal.label}
                      <span className="ml-1.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-gray-500">
                        {signal.severity === "critical" ? "Danger" : "Check"}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-gray-400">{signal.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
