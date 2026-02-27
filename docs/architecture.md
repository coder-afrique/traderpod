# Trader's Pod Architecture

```text
+-------------------+       REST + WS        +-----------------------+
|  Next.js PWA      | <--------------------> | Fastify API           |
|  App shell + tabs |                        | + Rule Engine         |
|  Query + Zustand  |                        | + Profile prefs       |
+---------+---------+                        | + Connector manager   |
          |                                  +-----------+-----------+
          |                                               |
          | Shared contracts                              | Connector abstraction
          v                                               v
  +------------------+                            +--------------------+
  | @traderspod/shared|                           | Mock + Bridge Live |
  | Types + interfaces|                           | connectors          |
  +------------------+                            +--------------------+
```

## Runtime Flow
1. User logs in and connects a read-only account from onboarding.
2. API starts either simulated connector or live bridge connector.
3. Every trade/position event runs through the rule engine.
4. Violations are persisted and transformed into alerts.
5. Dashboard snapshots + event notifications stream over WebSocket.
6. PWA renders split pages (Dashboard, Alerts, Rules, Insights, Profile).

## Production-Path Notes
1. Storage is currently in-memory for speed of MVP implementation.
2. Replace state store with PostgreSQL repositories and Redis/BullMQ jobs without changing frontend contracts.
3. Live mode expects an external websocket bridge service (`MT_BRIDGE_WS_URL`) that forwards read-only MetaTrader events.
