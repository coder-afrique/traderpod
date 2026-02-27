export type AlertSeverity = "STOP" | "HEADS_UP";
export type RuleOutcome = "PASS" | "WARN" | "BLOCK";

export interface RuleSet {
  id: string;
  maxTradesPerDay: number;
  maxRiskPerTradePct: number;
  maxTotalExposurePct: number;
  maxOpenPositions: number;
  updatedAt: string;
}

export interface TradeEvent {
  id: string;
  symbol: string;
  side: "BUY" | "SELL";
  openedAt: string;
  riskPct: number;
  size: number;
}

export interface Position {
  id: string;
  symbol: string;
  riskPct: number;
  openedAt: string;
}

export interface RiskSnapshot {
  at: string;
  tradesToday: number;
  openPositions: number;
  totalExposurePct: number;
}

export interface Violation {
  id: string;
  ruleId: keyof Omit<RuleSet, "id" | "updatedAt">;
  observed: number;
  threshold: number;
  outcome: Exclude<RuleOutcome, "PASS">;
  explanation: string;
  createdAt: string;
}

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  createdAt: string;
  violationId?: string;
}

export interface DisciplineScoreSnapshot {
  score: number;
  label: "Elite" | "Developing" | "At Risk";
  streakDays: number;
  violationsToday: number;
  updatedAt: string;
}

export interface DashboardSummary {
  live: boolean;
  now: string;
  alerts: Alert[];
  score: DisciplineScoreSnapshot;
  stats: {
    tradesToday: number;
    open: number;
    streak: string;
    violations: number;
  };
}

export interface TradingConnector {
  start(): void;
  stop(): void;
}

export interface LoginRequest {
  email: string;
}

export interface ConnectAccountRequest {
  platform: "MT4" | "MT5";
  server: string;
  login: string;
  investorPassword: string;
  mode?: "simulated" | "bridge-live";
  bridgeUrl?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  timezone: string;
  joinedAt: string;
  avatarUrl?: string;
}

export interface UserPreferences {
  theme: "dark" | "light";
  pushAlerts: boolean;
  haptics: boolean;
}
