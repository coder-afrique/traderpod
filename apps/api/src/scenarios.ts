import { applyViolations, evaluateRules } from "./rule-engine";
import { broadcast } from "./realtime";
import { state } from "./store";

const now = () => new Date().toISOString();

export type ScenarioName = "overtrading" | "oversized-risk" | "threshold-warning";

export function runScenario(name: ScenarioName): void {
  state.trades = [];
  state.positions = [];
  state.alerts = [];
  state.violations = [];
  state.score.score = 100;
  state.score.label = "Elite";

  if (name === "overtrading") {
    for (let i = 0; i < 6; i += 1) {
      state.trades.push({
        id: `demo-tr-${i}`,
        symbol: "XAUUSD.m",
        side: "BUY",
        openedAt: now(),
        riskPct: 1.2,
        size: 0.4
      });
    }
  }

  if (name === "oversized-risk") {
    state.trades.push({
      id: "demo-risk",
      symbol: "XAUUSD.m",
      side: "BUY",
      openedAt: now(),
      riskPct: 8.9,
      size: 0.7
    });
    state.positions.push({
      id: "demo-pos",
      symbol: "XAUUSD.m",
      openedAt: now(),
      riskPct: 8.9
    });
  }

  if (name === "threshold-warning") {
    state.trades.push({
      id: "demo-warn",
      symbol: "EURUSD.m",
      side: "SELL",
      openedAt: now(),
      riskPct: 1.71,
      size: 0.3
    });
    state.positions.push({
      id: "demo-warn-pos-1",
      symbol: "EURUSD.m",
      openedAt: now(),
      riskPct: 1.71
    });
    state.positions.push({
      id: "demo-warn-pos-2",
      symbol: "GBPUSD.m",
      openedAt: now(),
      riskPct: 2.2
    });
  }

  const violations = evaluateRules({
    ruleset: state.ruleset,
    trades: state.trades,
    positions: state.positions
  });
  const alerts = applyViolations(violations);
  for (const violation of violations) broadcast("violation.detected", violation);
  for (const alert of alerts) broadcast("alert.created", alert);
  broadcast("discipline.updated", state.score);
}
