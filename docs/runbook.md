# Runbook

## Prerequisites
1. Node.js 20+
2. npm 10+

## Setup
1. Copy `.env.example` to `.env`.
2. Install dependencies:
   - `npm install`

## Local Development
1. Start API:
   - `npm run dev:api`
2. Start web app in another terminal:
   - `npm run dev:web`
3. Open:
   - `http://localhost:3000`

## Demo Flow
1. Complete 3-step onboarding carousel and connect account.
2. Open `/app/dashboard` and verify `LIVE` badge.
3. Navigate tabs via bottom navbar (`Home`, `Alerts`, `Rules`, `Insights`, `Profile`).
4. Trigger scenarios from `Rules` tab:
   - Overtrading
   - Oversized risk
   - Threshold warning
5. Show alert cards and discipline score updates in realtime.
6. In `Profile`, toggle dark/light mode and verify UI theme change.
7. Optionally enter a bridge URL in `Rules` and switch to live bridge mode.

## API Surface
1. `POST /auth/login`
2. `POST /accounts/connect`
3. `GET /accounts/:id/status`
4. `GET /dashboard/summary`
5. `GET /alerts?cursor=...`
6. `GET /ruleset`
7. `PUT /ruleset`
8. `POST /notifications/subscribe`
9. `POST /scenarios/:name`
10. `GET /accounts/live`
11. `GET /profile/me`
12. `PUT /profile/preferences`

## Known Gaps
1. In-memory persistence only.
2. Push notification subscription endpoint is a stub.
3. Live bridge requires external MetaTrader bridge websocket service (`MT_BRIDGE_WS_URL`).
