# Trader's Pod PWA

Mobile-first PWA + backend for Trader's Pod discipline enforcement workflows with multi-page app shell.

## Workspace
1. `apps/web` - Next.js PWA frontend
2. `apps/api` - Fastify API + rule engine + websocket events
3. `packages/shared` - shared interfaces/types
4. `docs` - architecture, runbook, demo script

## Quick Start
1. `npm install`
2. `npm run dev:api`
3. `npm run dev:web`
4. Open `http://localhost:3000`

## Deliverables Included
1. Sliding onboarding flow with concise messaging
2. Multi-page app: Dashboard, Alerts, Rules, Insights, Profile
3. Bottom navigation for mobile and desktop
4. Dark/light theme toggle in profile
5. Demo user profile and preferences endpoints
6. Rule monitoring with STOP/HEADS UP alerts
7. Discipline scoring and stat tiles
8. Realtime websocket event stream
9. Live MetaTrader bridge mode (via configurable bridge URL) with simulated fallback
10. Scenario triggers for deterministic demos
11. PWA manifest and offline shell page
