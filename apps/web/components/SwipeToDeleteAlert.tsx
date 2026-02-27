"use client";

import { useRef, useState } from "react";
import AlertCard from "@/components/AlertCard";
import type { Alert } from "@/lib/types";

const SWIPE_THRESHOLD = 110;

export default function SwipeToDeleteAlert({
  alert,
  onDelete
}: {
  alert: Alert;
  onDelete: (id: string) => void;
}) {
  const [offsetX, setOffsetX] = useState(0);
  const startX = useRef<number | null>(null);
  const dragging = useRef(false);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    startX.current = event.clientX;
    (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragging.current || startX.current === null) return;
    const delta = event.clientX - startX.current;
    if (delta < 0) {
      setOffsetX(Math.max(delta, -160));
    } else {
      setOffsetX(0);
    }
  }

  function endGesture() {
    dragging.current = false;
    if (offsetX <= -SWIPE_THRESHOLD) {
      setOffsetX(-220);
      onDelete(alert.id);
      return;
    }
    setOffsetX(0);
    startX.current = null;
  }

  return (
    <div className="relative overflow-hidden rounded-card">
      <div className="absolute inset-y-0 right-0 flex w-24 items-center justify-center rounded-card bg-alertRed/20 text-xs font-semibold text-alertRed">
        Delete
      </div>
      <div
        className="touch-pan-y transition-transform duration-150"
        style={{ transform: `translateX(${offsetX}px)` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
      >
        <AlertCard alert={alert} />
      </div>
    </div>
  );
}
