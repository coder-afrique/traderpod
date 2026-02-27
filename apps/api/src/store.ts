import type {
  Alert,
  ConnectAccountRequest,
  DisciplineScoreSnapshot,
  Position,
  RiskSnapshot,
  RuleSet,
  TradeEvent,
  UserPreferences,
  UserProfile,
  Violation
} from "@traderspod/shared";

export interface TradingAccount {
  id: string;
  platform: "MT4" | "MT5";
  server: string;
  login: string;
  investorPasswordMasked: string;
  connected: boolean;
  mode: "simulated" | "bridge-live";
  bridgeUrl?: string;
  lastHeartbeatAt?: string;
  createdAt: string;
}

export interface AppState {
  sessions: Map<string, string>;
  user: UserProfile;
  preferences: UserPreferences;
  account: TradingAccount | null;
  ruleset: RuleSet;
  trades: TradeEvent[];
  positions: Position[];
  riskSnapshots: RiskSnapshot[];
  violations: Violation[];
  alerts: Alert[];
  score: DisciplineScoreSnapshot;
}

const now = () => new Date().toISOString();

export const state: AppState = {
  sessions: new Map(),
  user: {
    id: "u-demo-1",
    name: "Alex Mercer",
    email: "demo@traderspod.app",
    role: "Prop Trader",
    timezone: "America/New_York",
    joinedAt: now()
  },
  preferences: {
    theme: "dark",
    pushAlerts: true,
    haptics: true
  },
  account: null,
  ruleset: {
    id: "default",
    maxTradesPerDay: 3,
    maxRiskPerTradePct: 2,
    maxTotalExposurePct: 5,
    maxOpenPositions: 3,
    updatedAt: now()
  },
  trades: [],
  positions: [],
  riskSnapshots: [],
  violations: [],
  alerts: [],
  score: {
    score: 100,
    label: "Elite",
    streakDays: 0,
    violationsToday: 0,
    updatedAt: now()
  }
};

export function maskPassword(value: string): string {
  if (value.length < 4) return "****";
  return `${"*".repeat(Math.max(4, value.length - 2))}${value.slice(-2)}`;
}

export function connectAccount(payload: ConnectAccountRequest): TradingAccount {
  const account: TradingAccount = {
    id: "acct-1",
    platform: payload.platform,
    server: payload.server,
    login: payload.login,
    investorPasswordMasked: maskPassword(payload.investorPassword),
    connected: true,
    mode: payload.mode ?? "simulated",
    bridgeUrl: payload.bridgeUrl,
    lastHeartbeatAt: now(),
    createdAt: now()
  };
  state.account = account;
  return account;
}

export function scoreLabel(score: number): DisciplineScoreSnapshot["label"] {
  if (score >= 85) return "Elite";
  if (score >= 60) return "Developing";
  return "At Risk";
}

export function resetDay(): void {
  state.trades = [];
  state.violations = [];
  state.alerts = [];
  state.score = {
    ...state.score,
    score: 100,
    label: "Elite",
    violationsToday: 0,
    updatedAt: now()
  };
}
