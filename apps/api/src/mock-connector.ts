import type { Position, TradeEvent, TradingConnector } from "@traderspod/shared";
import { applyViolations, evaluateRules } from "./rule-engine";
import { broadcast } from "./realtime";
import { state } from "./store";
import WebSocket from "ws";

const symbols = ["XAUUSD.m", "EURUSD.m", "GBPUSD.m", "NAS100.m"];
const now = () => new Date().toISOString();

function randomSymbol(): string {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function randomRisk(max = 3.4): number {
  return Number((Math.random() * max + 0.4).toFixed(2));
}

function makeTrade(id: string): TradeEvent {
  return {
    id: `tr-${id}`,
    symbol: randomSymbol(),
    side: Math.random() > 0.5 ? "BUY" : "SELL",
    openedAt: now(),
    riskPct: randomRisk(),
    size: Number((Math.random() * 2 + 0.1).toFixed(2))
  };
}

function makePosition(trade: TradeEvent): Position {
  return {
    id: `pos-${trade.id}`,
    symbol: trade.symbol,
    riskPct: trade.riskPct,
    openedAt: trade.openedAt
  };
}

export function ingestTrade(trade: TradeEvent): void {
  state.trades.unshift(trade);
  state.positions.unshift(makePosition(trade));
  if (state.positions.length > 6) state.positions = state.positions.slice(0, 6);
  if (state.account) state.account.lastHeartbeatAt = now();

  broadcast("trade.ingested", trade);
  const violations = evaluateRules({
    ruleset: state.ruleset,
    trades: state.trades,
    positions: state.positions
  });
  const alerts = applyViolations(violations);
  for (const violation of violations) {
    broadcast("violation.detected", violation);
  }
  for (const alert of alerts) {
    broadcast("alert.created", alert);
  }
  broadcast("discipline.updated", state.score);
  broadcast("dashboard.snapshot", {
    live: true,
    now: now(),
    alerts: state.alerts.slice(0, 5),
    score: state.score,
    stats: {
      tradesToday: state.trades.length,
      open: state.positions.length,
      streak: `${state.score.streakDays}d`,
      violations: state.violations.length
    }
  });
}

export class MockMTConnector implements TradingConnector {
  private timer: NodeJS.Timeout | null = null;
  private seq = 0;

  start(): void {
    if (this.timer) return;
    this.timer = setInterval(() => {
      this.seq += 1;
      const trade = makeTrade(`${Date.now()}-${this.seq}`);
      ingestTrade(trade);
    }, 9000);
  }

  stop(): void {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = null;
  }
}

export class MetaTraderConnector implements TradingConnector {
  private socket: WebSocket | null = null;
  private stoppedIntentionally = false;
  constructor(
    private readonly bridgeUrl: string,
    private readonly onDisconnect?: () => void
  ) {}

  start(): void {
    this.stoppedIntentionally = false;
    this.socket = new WebSocket(this.bridgeUrl);
    this.socket.on("message", (raw) => {
      try {
        const parsed = JSON.parse(raw.toString()) as Partial<TradeEvent>;
        if (!parsed.symbol || !parsed.riskPct) return;
        const trade: TradeEvent = {
          id: parsed.id ?? `live-${Date.now()}`,
          symbol: parsed.symbol,
          side: parsed.side === "SELL" ? "SELL" : "BUY",
          openedAt: parsed.openedAt ?? now(),
          riskPct: Number(parsed.riskPct),
          size: Number(parsed.size ?? 0.2)
        };
        ingestTrade(trade);
      } catch {
        // ignore malformed bridge messages
      }
    });
    this.socket.on("close", () => {
      if (this.stoppedIntentionally) return;
      this.onDisconnect?.();
    });
  }
  stop(): void {
    if (this.socket) {
      this.stoppedIntentionally = true;
      this.socket.close();
      this.socket = null;
    }
  }
}
