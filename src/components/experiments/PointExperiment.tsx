"use client";

import { useRef, useState } from "react";
import { usePlayback } from "@/hooks/usePlayback";
import { PlaybackControls } from "@/components/ui/PlaybackControls";
import type { Dictionary } from "@/types/content";

type Labels = Dictionary["experiments"]["point"] & Dictionary["ui"];
type Props = { labels: Labels; variant?: "see" | "explore"; accent?: string };

export function PointExperiment({ labels, variant = "explore", accent = "#8a8680" }: Props) {
  const playback = usePlayback({ duration: 9000, autoPlay: variant === "see", staticT: 0.62 });
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [dragging, setDragging] = useState(false);

  function setFromEvent(clientX: number, clientY: number) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100)),
    });
  }

  if (variant === "see") {
    const x = 20 + 60 * playback.t;
    const y = 50 + 15 * Math.sin(playback.t * Math.PI * 2);
    return (
      <div className="p-4 sm:p-6">
        <div role="img" aria-label={labels.hint} className="h-56 sm:h-72 border border-border bg-[#fcfcfa]">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
            <line x1="0" y1="50" x2="100" y2="50" stroke="#24272b" strokeOpacity="0.12" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="#24272b" strokeOpacity="0.12" />
            <line x1={x} y1="50" x2={x} y2={y} stroke={accent} strokeOpacity="0.35" strokeDasharray="2 2" />
            <circle cx={x} cy={y} r="3.2" fill={accent} />
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-strong font-mono">
          <span>x: {(x / 100).toFixed(2)}, y: {(1 - y / 100).toFixed(2)}</span>
          <span>{labels.size}: 0</span>
        </div>
        <PlaybackControls
          t={playback.t}
          playing={playback.playing}
          onToggle={playback.toggle}
          onScrub={playback.scrub}
          onReset={playback.reset}
          labels={labels}
          accent={accent}
        />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <div
        ref={ref}
        className="relative h-72 sm:h-96 border border-border bg-[#fcfcfa] cursor-crosshair touch-none"
        role="application"
        aria-label={labels.label}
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
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(#24272b 1px, transparent 1px), linear-gradient(90deg, #24272b 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          className="absolute w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: `${pos.x}%`, top: `${pos.y}%`, backgroundColor: accent }}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-strong font-mono">
        <span>x: {(pos.x / 100).toFixed(2)}, y: {(1 - pos.y / 100).toFixed(2)}</span>
        <span>{labels.size}: 0</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-4">
        <span className="text-xs text-muted-strong">{labels.hint}</span>
        <button
          type="button"
          className="border border-border px-3 py-1.5 text-xs tracking-wide text-muted-strong hover:border-foreground hover:text-foreground transition-colors"
          onClick={() => setPos({ x: 50, y: 50 })}
        >
          {labels.reset}
        </button>
      </div>
    </div>
  );
}
