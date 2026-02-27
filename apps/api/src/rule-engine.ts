import type { Alert, Position, RuleSet, TradeEvent, Violation } from "@traderspod/shared";
import { scoreLabel, state } from "./store";

const now = () => new Date().toISOString();
const warnFactor = 0.85;

function makeViolation(
  ruleId: Violation["ruleId"],
  observed: number,
  threshold: number,
  outcome: Violation["outcome"],
  explanation: string
): Violation {
  return {
    id: `vio-${Date.now()}-${Math.floor(Math.random() * 10_000)}`,
    ruleId,
    observed,
    threshold,
    outcome,
    explanation,
    createdAt: now()
  };
}

function toAlert(v: Violation): Alert {
  const severity = v.outcome === "BLOCK" ? "STOP" : "HEADS_UP";
  const title = severity === "STOP" ? "STOP" : "HEADS UP";
  return {
    id: `al-${Date.now()}-${Math.floor(Math.random() * 10_000)}`,
    severity,
    title,
    message: v.explanation,
    createdAt: now(),
    violationId: v.id
  };
}

function evaluateThreshold(
  ruleId: Violation["ruleId"],
  observed: number,
  threshold: number,
  blockMessage: string,
  warnMessage: string
): Violation | null {
  if (observed > threshold) {
    return makeViolation(ruleId, observed, threshold, "BLOCK", blockMessage);
  }
  if (observed >= threshold * warnFactor) {
    return makeViolation(ruleId, observed, threshold, "WARN", warnMessage);
  }
  return null;
}

export function evaluateRules(input: {
  ruleset: RuleSet;
  trades: TradeEvent[];
  positions: Position[];
}): Violation[] {
  const { ruleset, trades, positions } = input;
  const tradesToday = trades.length;
  const openPositions = positions.length;
  const totalExposure = positions.reduce((sum, p) => sum + p.riskPct, 0);
  const latestTradeRisk = trades.length > 0 ? trades[trades.length - 1].riskPct : 0;

  const checks = [
    evaluateThreshold(
      "maxTradesPerDay",
      tradesToday,
      ruleset.maxTradesPerDay,
      `You've taken ${tradesToday} trades today. Your rule says max ${ruleset.maxTradesPerDay}. You're overtrading.`,
      `You've hit ${ruleset.maxTradesPerDay} trades for today. No more trades.`
    ),
    evaluateThreshold(
      "maxRiskPerTradePct",
      latestTradeRisk,
      ruleset.maxRiskPerTradePct,
      `Position risk is ${latestTradeRisk.toFixed(1)}%. Your limit is ${ruleset.maxRiskPerTradePct}%.`,
      `Latest trade risk is near your ${ruleset.maxRiskPerTradePct}% cap.`
    ),
    evaluateThreshold(
      "maxTotalExposurePct",
      totalExposure,
      ruleset.maxTotalExposurePct,
      `Total account exposure is ${totalExposure.toFixed(1)}%. Limit is ${ruleset.maxTotalExposurePct}%.`,
      `Total exposure is approaching your ${ruleset.maxTotalExposurePct}% limit.`
    ),
    evaluateThreshold(
      "maxOpenPositions",
      openPositions,
      ruleset.maxOpenPositions,
      `You have ${openPositions} open positions. Max allowed is ${ruleset.maxOpenPositions}.`,
      `Open positions are near your ${ruleset.maxOpenPositions} position cap.`
    )
  ];

  return checks.filter((v): v is Violation => Boolean(v));
}

export function applyViolations(violations: Violation[]): Alert[] {
  const createdAlerts: Alert[] = [];
  for (const violation of violations) {
    if (state.violations.some((v) => v.ruleId === violation.ruleId && v.explanation === violation.explanation)) {
      continue;
    }
    state.violations.unshift(violation);
    const alert = toAlert(violation);
    state.alerts.unshift(alert);
    createdAlerts.push(alert);

    const penalty = violation.outcome === "BLOCK" ? 12 : 5;
    state.score.score = Math.max(0, state.score.score - penalty);
    state.score.label = scoreLabel(state.score.score);
    state.score.violationsToday = state.violations.length;
    state.score.updatedAt = now();
  }
  return createdAlerts;
}
