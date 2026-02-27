"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary } from "./api";
import { createSocket } from "./socket";
import type { DashboardSummary } from "./types";

const fallback: DashboardSummary = {
  live: false,
  now: new Date().toISOString(),
  alerts: [],
  score: {
    score: 100,
    label: "Elite",
    streakDays: 0,
    violationsToday: 0,
    updatedAt: new Date().toISOString()
  },
  stats: {
    tradesToday: 0,
    open: 0,
    streak: "0d",
    violations: 0
  }
};

export function useLiveDashboard() {
  const [live, setLive] = useState<DashboardSummary>(fallback);
  const query = useQuery({ queryKey: ["dashboard"], queryFn: getDashboardSummary, refetchInterval: 10_000 });

  useEffect(() => {
    if (query.data) setLive(query.data);
  }, [query.data]);

  useEffect(() => {
    const socket = createSocket((event) => {
      if (event.event === "dashboard.snapshot") setLive(event.payload);
      if (event.event === "alert.created") {
        setLive((prev) => ({ ...prev, alerts: [event.payload as any, ...prev.alerts].slice(0, 20) }));
      }
      if (event.event === "discipline.updated") {
        setLive((prev) => ({ ...prev, score: event.payload }));
      }
    });
    return () => socket.close();
  }, []);

  const localTime = useMemo(() => new Date(live.now).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), [live.now]);

  return { live, localTime };
}
