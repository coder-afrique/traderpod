export type AlertSeverity = "STOP" | "HEADS_UP";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  createdAt: string;
}

export interface RuleSet {
  maxTradesPerDay: number;
  maxRiskPerTradePct: number;
  maxTotalExposurePct: number;
  maxOpenPositions: number;
}

export interface ConnectionStatus {
  connected: boolean;
  mode: "simulated" | "bridge-live";
  lastHeartbeatAt: string | null;
}

export interface DashboardSummary {
  live: boolean;
  now: string;
  alerts: Alert[];
  score: {
    score: number;
    label: "Elite" | "Developing" | "At Risk";
    streakDays: number;
    violationsToday: number;
    updatedAt: string;
  };
  stats: {
    tradesToday: number;
    open: number;
    streak: string;
    violations: number;
  };
}

export interface ProfilePayload {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    timezone: string;
    joinedAt: string;
  };
  preferences: {
    theme: "dark" | "light";
    pushAlerts: boolean;
    haptics: boolean;
  };
}
