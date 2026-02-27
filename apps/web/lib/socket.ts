import type { DashboardSummary } from "./types";

const WS_URL = (process.env.NEXT_PUBLIC_WS_URL ?? "ws://localhost:8787/ws").replace(/^http/, "ws");

export type SocketEvent =
  | { event: "dashboard.snapshot"; payload: DashboardSummary }
  | { event: "trade.ingested"; payload: unknown }
  | { event: "violation.detected"; payload: unknown }
  | { event: "alert.created"; payload: unknown }
  | { event: "discipline.updated"; payload: DashboardSummary["score"] };

export function createSocket(onMessage: (event: SocketEvent) => void): WebSocket {
  const socket = new WebSocket(WS_URL);
  socket.onmessage = (message) => {
    try {
      const parsed = JSON.parse(message.data) as SocketEvent;
      onMessage(parsed);
    } catch {
      // ignore malformed messages
    }
  };
  return socket;
}
