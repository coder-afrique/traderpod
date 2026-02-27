import Fastify from "fastify";
import cors from "@fastify/cors";
import websocket from "@fastify/websocket";
import { z } from "zod";
import type { DashboardSummary, LoginRequest, RuleSet } from "@traderspod/shared";
import { connectAccount, resetDay, state } from "./store";
import { addClient, broadcast } from "./realtime";
import { MetaTraderConnector, MockMTConnector } from "./mock-connector";
import { runScenario } from "./scenarios";
import { applyViolations, evaluateRules } from "./rule-engine";
import type { TradingConnector } from "@traderspod/shared";

const app = Fastify({ logger: true });
let connector: TradingConnector = new MockMTConnector();

const now = () => new Date().toISOString();

function summary(): DashboardSummary {
  return {
    live: Boolean(state.account?.connected),
    now: now(),
    alerts: state.alerts.slice(0, 6),
    score: state.score,
    stats: {
      tradesToday: state.trades.length,
      open: state.positions.length,
      streak: `${state.score.streakDays}d`,
      violations: state.violations.length
    }
  };
}

const loginSchema = z.object({
  email: z.string().email()
});

const connectSchema = z.object({
  platform: z.enum(["MT4", "MT5"]),
  server: z.string().min(2),
  login: z.string().min(2),
  investorPassword: z.string().min(2),
  mode: z.enum(["simulated", "bridge-live"]).optional(),
  bridgeUrl: z.string().url().optional()
});

const rulesSchema = z.object({
  maxTradesPerDay: z.number().int().min(1),
  maxRiskPerTradePct: z.number().min(0.1),
  maxTotalExposurePct: z.number().min(0.1),
  maxOpenPositions: z.number().int().min(1)
});

app.register(cors, { origin: true });
app.register(websocket);

app.post("/auth/login", async (request) => {
  const body = loginSchema.parse(request.body) as LoginRequest;
  const token = `tok-${Date.now()}`;
  state.sessions.set(token, body.email);
  return { token, email: body.email };
});

app.post("/accounts/connect", async (request) => {
  const body = connectSchema.parse(request.body);
  const account = connectAccount(body);
  connector.stop();
  const bridgeUrl = body.bridgeUrl ?? process.env.MT_BRIDGE_WS_URL;
  const wantsLive = body.mode === "bridge-live" || (!body.mode && Boolean(bridgeUrl));
  if (wantsLive && bridgeUrl) {
    connector = new MetaTraderConnector(bridgeUrl, () => {
      if (!state.account) return;
      state.account.connected = true;
      state.account.mode = "simulated";
      state.account.bridgeUrl = undefined;
      connector = new MockMTConnector();
      connector.start();
      broadcast("dashboard.snapshot", summary());
    });
    account.mode = "bridge-live";
    account.bridgeUrl = bridgeUrl;
  } else {
    connector = new MockMTConnector();
    account.mode = "simulated";
  }
  connector.start();
  broadcast("dashboard.snapshot", summary());
  return { account };
});

app.get("/accounts/:id/status", async (request) => {
  const params = request.params as { id: string };
  if (!state.account || state.account.id !== params.id) {
    return { connected: false };
  }
  return { connected: state.account.connected, account: state.account };
});

app.get("/dashboard/summary", async () => summary());
app.get("/accounts/live", async () => ({
  connected: Boolean(state.account?.connected),
  mode: state.account?.mode ?? "simulated",
  lastHeartbeatAt: state.account?.lastHeartbeatAt ?? null
}));

app.get("/alerts", async (request) => {
  const query = request.query as { cursor?: string };
  if (!query.cursor) return { items: state.alerts.slice(0, 20), nextCursor: null };
  const idx = state.alerts.findIndex((a) => a.id === query.cursor);
  if (idx < 0) return { items: [], nextCursor: null };
  const next = state.alerts.slice(idx + 1, idx + 21);
  return { items: next, nextCursor: next.at(-1)?.id ?? null };
});

app.delete("/alerts/:id", async (request, reply) => {
  const { id } = request.params as { id: string };
  const before = state.alerts.length;
  state.alerts = state.alerts.filter((alert) => alert.id !== id);
  if (state.alerts.length === before) {
    return reply.status(404).send({ error: "alert not found" });
  }
  broadcast("dashboard.snapshot", summary());
  return { ok: true, id };
});

app.get("/ruleset", async () => state.ruleset);

app.put("/ruleset", async (request) => {
  const body = rulesSchema.parse(request.body);
  const updated: RuleSet = {
    id: state.ruleset.id,
    ...body,
    updatedAt: now()
  };
  state.ruleset = updated;
  return updated;
});

app.post("/notifications/subscribe", async (request) => {
  const body = request.body as { endpoint?: string };
  return { ok: true, endpoint: body.endpoint ?? null };
});

app.get("/profile/me", async () => ({
  user: state.user,
  preferences: state.preferences
}));

app.put("/profile/preferences", async (request) => {
  const body = z
    .object({
      theme: z.enum(["dark", "light"]).optional(),
      pushAlerts: z.boolean().optional(),
      haptics: z.boolean().optional()
    })
    .parse(request.body);
  state.preferences = { ...state.preferences, ...body };
  return { preferences: state.preferences };
});

app.post("/scenarios/:name", async (request, reply) => {
  const name = (request.params as { name: string }).name as "overtrading" | "oversized-risk" | "threshold-warning";
  if (!["overtrading", "oversized-risk", "threshold-warning"].includes(name)) {
    return reply.status(400).send({ error: "unknown scenario" });
  }
  runScenario(name);
  broadcast("dashboard.snapshot", summary());
  return { ok: true, name };
});

app.post("/admin/reset-day", async () => {
  resetDay();
  broadcast("dashboard.snapshot", summary());
  return { ok: true };
});

app.get("/ws", { websocket: true }, (connection) => {
  addClient(connection.socket as any);
  connection.socket.send(JSON.stringify({ event: "dashboard.snapshot", payload: summary() }));
});

setInterval(() => {
  if (!state.account?.connected) return;
  const violations = evaluateRules({ ruleset: state.ruleset, trades: state.trades, positions: state.positions });
  const alerts = applyViolations(violations);
  for (const violation of violations) broadcast("violation.detected", violation);
  for (const alert of alerts) broadcast("alert.created", alert);
  broadcast("discipline.updated", state.score);
  broadcast("dashboard.snapshot", summary());
}, 60_000);

app
  .listen({ host: "0.0.0.0", port: Number(process.env.PORT ?? 8787) })
  .then(() => app.log.info("API ready"))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
