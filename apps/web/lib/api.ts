import type { ConnectionStatus, DashboardSummary, ProfilePayload, RuleSet } from "./types";

// Use same-origin API paths so mobile only needs access to port 3000.
const API_URL = "";

export async function login(email: string): Promise<{ token: string; email: string }> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

export async function connectAccount(payload: {
  platform: "MT4" | "MT5";
  server: string;
  login: string;
  investorPassword: string;
  mode?: "simulated" | "bridge-live";
  bridgeUrl?: string;
}): Promise<unknown> {
  const res = await fetch(`${API_URL}/accounts/connect`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Failed to connect account");
  return res.json();
}

export async function getConnectionStatus(): Promise<ConnectionStatus> {
  const res = await fetch(`${API_URL}/accounts/live`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load connection status");
  return res.json();
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const res = await fetch(`${API_URL}/dashboard/summary`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load dashboard");
  return res.json();
}

export async function getAlerts(cursor?: string): Promise<{ items: DashboardSummary["alerts"]; nextCursor: string | null }> {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : "";
  const res = await fetch(`${API_URL}/alerts${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load alerts");
  return res.json();
}

export async function deleteAlert(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/alerts/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete alert");
}

export async function getRuleSet(): Promise<RuleSet> {
  const res = await fetch(`${API_URL}/ruleset`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load ruleset");
  return res.json();
}

export async function updateRuleSet(payload: RuleSet): Promise<RuleSet> {
  const res = await fetch(`${API_URL}/ruleset`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Failed to save rules");
  return res.json();
}

export async function triggerScenario(name: "overtrading" | "oversized-risk" | "threshold-warning"): Promise<void> {
  await fetch(`${API_URL}/scenarios/${name}`, { method: "POST" });
}

export async function getProfile(): Promise<ProfilePayload> {
  const res = await fetch(`${API_URL}/profile/me`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load profile");
  return res.json();
}

export async function updatePreferences(payload: Partial<ProfilePayload["preferences"]>): Promise<ProfilePayload["preferences"]> {
  const res = await fetch(`${API_URL}/profile/preferences`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Failed to update preferences");
  const data = await res.json();
  return data.preferences;
}
