import type { WebSocket } from "ws";

type EventName =
  | "dashboard.snapshot"
  | "trade.ingested"
  | "violation.detected"
  | "alert.created"
  | "discipline.updated";

interface Client {
  socket: WebSocket;
}

const clients = new Set<Client>();

export function addClient(socket: WebSocket): void {
  clients.add({ socket });
  socket.on("close", () => {
    for (const c of clients) {
      if (c.socket === socket) {
        clients.delete(c);
      }
    }
  });
}

export function broadcast(event: EventName, payload: unknown): void {
  const data = JSON.stringify({ event, payload });
  for (const client of clients) {
    if (client.socket.readyState === 1) {
      client.socket.send(data);
    }
  }
}
