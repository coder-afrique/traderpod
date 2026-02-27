"use client";

import PageHeader from "@/components/PageHeader";
import AccentIllustration from "@/components/AccentIllustration";
import { useLiveDashboard } from "@/lib/useLiveDashboard";

const trend = [92, 88, 85, 82, 79, 76, 73];
const barColors = ["bg-accentCyan", "bg-accentBlue", "bg-accentMagenta", "bg-accentOrange", "bg-accentCyan", "bg-accentBlue", "bg-accentMagenta"];

export default function InsightsPage() {
  const { live, localTime } = useLiveDashboard();
  const max = Math.max(...trend);

  return (
    <div className="stack">
      <PageHeader title="Insights" subtitle="Performance, coaching, and recovery plan" live={live.live} rightNote={localTime} />
      <AccentIllustration label="Behavior Curve" />

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">Weekly discipline trend</h2>
        <div className="mt-4 flex h-36 items-end gap-2">
          {trend.map((value, idx) => (
            <div key={`${value}-${idx}`} className="flex flex-1 flex-col items-center gap-1">
              <div className={`w-full rounded-md ${barColors[idx]} opacity-80`} style={{ height: `${(value / max) * 100}%` }} />
              <span className="text-[10px] text-textMuted">D{idx + 1}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">Actionable Recovery</h2>
        <ul className="mt-2 space-y-2 text-sm text-textPrimary">
          <li>Freeze new entries for 90 minutes after STOP alerts.</li>
          <li>Reduce risk-per-trade to 1% until score returns above 70.</li>
          <li>Require two confirmations before next execution.</li>
        </ul>
      </section>

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">AI Debrief (beta)</h2>
        <p className="mt-2 text-sm text-textPrimary">
          You are front-loading trades in the first 2 hours of session. Your worst outcomes follow rushed first entries. Delay first
          position by one setup cycle and preserve risk budget.
        </p>
      </section>
    </div>
  );
}
