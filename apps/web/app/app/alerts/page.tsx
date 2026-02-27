"use client";

import { useEffect, useState } from "react";
import AccentIllustration from "@/components/AccentIllustration";
import PageHeader from "@/components/PageHeader";
import SwipeToDeleteAlert from "@/components/SwipeToDeleteAlert";
import { deleteAlert } from "@/lib/api";
import { useLiveDashboard } from "@/lib/useLiveDashboard";

export default function AlertsPage() {
  const { live, localTime } = useLiveDashboard();
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setHiddenIds((prev) => {
      const next = new Set(prev);
      for (const id of next) {
        if (!live.alerts.some((a) => a.id === id)) next.delete(id);
      }
      return next;
    });
  }, [live.alerts]);

  async function handleDelete(id: string) {
    setHiddenIds((prev) => new Set(prev).add(id));
    try {
      await deleteAlert(id);
    } catch {
      setHiddenIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  const visibleAlerts = live.alerts.filter((alert) => !hiddenIds.has(alert.id));

  return (
    <div className="stack">
      <PageHeader title="Alerts" subtitle="Violation timeline and explainability" live={live.live} rightNote={localTime} />
      <AccentIllustration label="Alert Activity" />
      {visibleAlerts.length === 0 ? (
        <div className="surface-card p-5 text-sm text-textPrimary">
          <p className="font-semibold text-textPrimary">No alerts yet.</p>
          <p className="mt-1">Your current behavior is within configured rules.</p>
        </div>
      ) : (
        visibleAlerts.map((alert) => <SwipeToDeleteAlert key={alert.id} alert={alert} onDelete={handleDelete} />)
      )}
    </div>
  );
}
