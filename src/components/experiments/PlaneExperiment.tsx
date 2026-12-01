"use client";

import { useRef, useState } from "react";

type Props = {
  labels: { planeLabel: string; crossSection: string; sphereHeight: string; noIntersection: string; circleRadius: string };
};

export function PlaneExperiment({ labels }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState({ x: 50, y: 50 });
  const [z, setZ] = useState(0);
  const r = 28;
  const dist = Math.abs(z);
  const intersect = dist < r;
  const circleR = intersect ? Math.sqrt(r * r - dist * dist) : 0;

  function setFromEvent(clientX: number, clientY: number) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setP({
      x: Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100)),
    });
  }

  return (
    <div className="p-4 sm:p-6 grid gap-6 lg:grid-cols-[1fr_280px]">
      <div>
        <div
          ref={ref}
          className="relative h-72 sm:h-96 border border-border bg-[#fcfcfa] cursor-crosshair touch-none"
          onPointerDown={(e) => { (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId); setFromEvent(e.clientX, e.clientY); }}
          onPointerMove={(e) => e.buttons === 1 && setFromEvent(e.clientX, e.clientY)}
          role="application"
          aria-label={labels.planeLabel}
          tabIndex={0}
          onKeyDown={(e) => {
            const s = e.shiftKey ? 5 : 2;
            if (e.key === "ArrowLeft") setP((v) => ({ ...v, x: Math.max(0, v.x - s) }));
            if (e.key === "ArrowRight") setP((v) => ({ ...v, x: Math.min(100, v.x + s) }));
            if (e.key === "ArrowUp") setP((v) => ({ ...v, y: Math.max(0, v.y - s) }));
            if (e.key === "ArrowDown") setP((v) => ({ ...v, y: Math.min(100, v.y + s) }));
          }}
        >
          <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(#24272b 1px, transparent 1px), linear-gradient(90deg, #24272b 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          {intersect && (
            <div
              className="absolute rounded-full border-2 border-dim-2d -translate-x-1/2 -translate-y-1/2"
              style={{ left: "50%", top: "50%", width: `${circleR * 2}%`, height: `${circleR * 2}%`, maxWidth: "90%", maxHeight: "90%" }}
            />
          )}
          <div className="absolute w-3 h-3 bg-dim-2d rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }} />
        </div>
        <div className="mt-3 text-xs text-muted font-mono">x: {(p.x / 100).toFixed(2)}, y: {(1 - p.y / 100).toFixed(2)}</div>
      </div>
      <div className="border border-border p-4 bg-[#fcfcfa]">
        <div className="text-xs tracking-[0.15em] uppercase text-muted mb-4">{labels.crossSection}</div>
        <svg viewBox="0 0 120 120" className="w-full max-w-[220px] mx-auto mb-4">
          <circle cx="60" cy="60" r="34" fill="none" stroke="#c97c74" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="10" y1={60 - z} x2="110" y2={60 - z} stroke="#24272b" strokeWidth="1.5" />
          {intersect && <line x1={60 - circleR * 1.2} y1={60 - z} x2={60 + circleR * 1.2} y2={60 - z} stroke="#c97c74" strokeWidth="3" strokeLinecap="round" />}
        </svg>
        <label className="text-xs text-muted block mb-2">{labels.sphereHeight}</label>
        <input type="range" min={-45} max={45} value={z} onChange={(e) => setZ(Number(e.target.value))} className="w-full accent-[#c97c74]" aria-label={labels.sphereHeight} />
        <div className="text-xs text-muted mt-2 font-mono">{intersect ? `${labels.circleRadius}: ${(circleR / 28).toFixed(2)}` : labels.noIntersection}</div>
      </div>
    </div>
  );
}
