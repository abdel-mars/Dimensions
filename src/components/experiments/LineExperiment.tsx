"use client";

import { useState } from "react";

export function LineExperiment({ positionLabel }: { positionLabel: string }) {
  const [t, setT] = useState(0.5);
  return (
    <div className="p-4 sm:p-6">
      <div className="h-72 sm:h-96 border border-border bg-[#fcfcfa] flex items-center px-10 sm:px-20">
        <div className="relative w-full">
          <div className="h-px bg-dim-1d/40 w-full" />
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-dim-1d/40 -translate-x-1/2" />
          <div className="absolute top-1/2 -translate-y-1/2 right-0 w-2 h-2 rounded-full bg-dim-1d/40 translate-x-1/2" />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-dim-1d -translate-x-1/2"
            style={{ left: `${t * 100}%` }}
          />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <input
          type="range"
          min={0}
          max={1000}
          value={Math.round(t * 1000)}
          onChange={(e) => setT(Number(e.target.value) / 1000)}
          className="w-full accent-[#6e8fa8]"
          aria-label={positionLabel}
        />
        <span className="text-xs text-muted font-mono w-20">x: {t.toFixed(2)}</span>
      </div>
    </div>
  );
}
