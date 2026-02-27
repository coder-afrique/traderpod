"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AccentIllustration from "@/components/AccentIllustration";
import PageHeader from "@/components/PageHeader";
import RuleChip from "@/components/RuleChip";
import RulesEditor from "@/components/RulesEditor";
import { connectAccount, getConnectionStatus, getRuleSet, triggerScenario } from "@/lib/api";
import { useLiveDashboard } from "@/lib/useLiveDashboard";

export default function RulesPage() {
  const { live, localTime } = useLiveDashboard();
  const rules = useQuery({ queryKey: ["rules"], queryFn: getRuleSet });
  const connection = useQuery({ queryKey: ["connection-status"], queryFn: getConnectionStatus, refetchInterval: 5_000 });
  const [bridgeUrl, setBridgeUrl] = useState("");
  const [connecting, setConnecting] = useState(false);

  async function startLiveBridge() {
    setConnecting(true);
    try {
      await connectAccount({
        platform: "MT5",
        server: "Live-Bridge",
        login: "70012931",
        investorPassword: "readonly123",
        mode: "bridge-live",
        bridgeUrl: bridgeUrl || undefined
      });
    } finally {
      setConnecting(false);
      connection.refetch();
    }
  }

  return (
    <div className="stack">
      <PageHeader title="Rules" subtitle="Configure risk constraints and automation" live={live.live} rightNote={localTime} />
      <AccentIllustration label="Rule Engine" />

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">Current rule set</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <RuleChip>Max trades/day: {rules.data?.maxTradesPerDay ?? 3}</RuleChip>
          <RuleChip>Risk/trade: {rules.data?.maxRiskPerTradePct ?? 2}%</RuleChip>
          <RuleChip>Total exposure: {rules.data?.maxTotalExposurePct ?? 5}%</RuleChip>
          <RuleChip>Open positions: {rules.data?.maxOpenPositions ?? 3}</RuleChip>
        </div>
        <RulesEditor data={rules.data} />
      </section>

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">MetaTrader live bridge</h2>
        <p className="mt-1 text-sm text-textMuted">
          Connection mode: {connection.data?.mode ?? "simulated"} {connection.data?.connected ? "(connected)" : "(disconnected)"}
        </p>
        <input
          value={bridgeUrl}
          onChange={(e) => setBridgeUrl(e.target.value)}
          placeholder="wss://your-mt-bridge/ws (optional)"
          className="ui-field mt-3 w-full rounded-xl px-3 py-2 text-sm"
        />
        <button onClick={startLiveBridge} className="mt-3 rounded-xl bg-accentCyan px-4 py-2 text-sm font-semibold text-[#05101a]">
          {connecting ? "Connecting..." : "Switch To Live Bridge"}
        </button>
      </section>

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">Demo scenarios</h2>
        <div className="mt-3 grid gap-2 md:grid-cols-3">
          <button className="ui-outline rounded-xl px-3 py-3 text-left text-sm" onClick={() => triggerScenario("overtrading")}>
            Overtrading
          </button>
          <button className="ui-outline rounded-xl px-3 py-3 text-left text-sm" onClick={() => triggerScenario("oversized-risk")}>
            Oversized risk
          </button>
          <button className="ui-outline rounded-xl px-3 py-3 text-left text-sm" onClick={() => triggerScenario("threshold-warning")}>
            Threshold warning
          </button>
        </div>
      </section>
    </div>
  );
}
