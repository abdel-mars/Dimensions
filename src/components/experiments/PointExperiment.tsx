"use client";

import { useRef, useState } from "react";

export function PointExperiment({ label, sizeLabel }: { label: string; sizeLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [dragging, setDragging] = useState(false);

  function setFromEvent(clientX: number, clientY: number) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - r.top) / r.height) * 100));
    setPos({ x, y });
  }

  return (
    <div className="p-4 sm:p-6">
      <div
        ref={ref}
        className="relative h-72 sm:h-96 border border-border bg-[#fcfcfa] cursor-crosshair touch-none"
        role="application"
        aria-label={label}
        tabIndex={0}
        onPointerDown={(e) => {
          setDragging(true);
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          setFromEvent(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => dragging && setFromEvent(e.clientX, e.clientY)}
        onPointerUp={() => setDragging(false)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 5 : 1.5;
          if (e.key === "ArrowLeft") setPos((p) => ({ ...p, x: Math.max(0, p.x - step) }));
          if (e.key === "ArrowRight") setPos((p) => ({ ...p, x: Math.min(100, p.x + step) }));
          if (e.key === "ArrowUp") setPos((p) => ({ ...p, y: Math.max(0, p.y - step) }));
          if (e.key === "ArrowDown") setPos((p) => ({ ...p, y: Math.min(100, p.y + step) }));
        }}
      >
        <div
          className="absolute w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-dim-0d"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
        />
      </div>
      <div className="mt-3 text-xs text-muted font-mono">
        x: {pos.x.toFixed(1)}%, y: {pos.y.toFixed(1)}% — {sizeLabel}: 0
      </div>
    </div>
  );
}
