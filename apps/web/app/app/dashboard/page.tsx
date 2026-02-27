"use client";

import { useQuery } from "@tanstack/react-query";
import AlertCard from "@/components/AlertCard";
import AccentIllustration from "@/components/AccentIllustration";
import PageHeader from "@/components/PageHeader";
import ScoreGauge from "@/components/ScoreGauge";
import StatTile from "@/components/StatTile";
import { getConnectionStatus } from "@/lib/api";
import { useLiveDashboard } from "@/lib/useLiveDashboard";

export default function DashboardPage() {
  const { live, localTime } = useLiveDashboard();
  const connection = useQuery({ queryKey: ["connection-status"], queryFn: getConnectionStatus, refetchInterval: 10_000 });

  return (
    <div className="stack">
      <PageHeader title="Trader's Pod" subtitle="Your trading mirror" live={live.live} rightNote={localTime} />
      <AccentIllustration label="Market Pulse" />

      {live.alerts[0] ? <AlertCard alert={live.alerts[0]} /> : <div className="surface-card p-4 text-sm text-textPrimary">No active alerts.</div>}

      <ScoreGauge score={live.score.score} label={live.score.label} />

      <section className="grid grid-cols-2 gap-3">
        <StatTile tone="cyan" label="Trades Today" value={live.stats.tradesToday} />
        <StatTile tone="violet" label="Open" value={live.stats.open} />
        <StatTile tone="amber" label="Streak" value={live.stats.streak} />
        <StatTile tone="red" label="Violations" value={live.stats.violations} />
      </section>

      <section className="surface-card p-4">
        <p className="text-xs uppercase tracking-[0.16em] text-textMuted">Connection</p>
        <p className="mt-1 text-base font-semibold">
          {connection.data?.mode === "bridge-live" ? "Live MetaTrader Bridge" : "Simulated Live Stream"}
        </p>
        <p className="text-sm text-textMuted">
          Last heartbeat: {connection.data?.lastHeartbeatAt ? new Date(connection.data.lastHeartbeatAt).toLocaleTimeString() : "pending"}
        </p>
      </section>
    </div>
  );
}
