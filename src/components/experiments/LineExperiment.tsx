"use client";

import { usePlayback } from "@/hooks/usePlayback";
import { PlaybackControls } from "@/components/ui/PlaybackControls";
import type { Dictionary } from "@/types/content";

type Labels = Dictionary["experiments"]["line"] & Dictionary["ui"];
type Props = { labels: Labels; variant?: "see" | "explore"; accent?: string };

const START = 8;
const END = 92;
const TICKS = [0, 0.25, 0.5, 0.75, 1];

export function LineExperiment({ labels, variant = "explore", accent = "#6e8fa8" }: Props) {
  const playback = usePlayback({
    duration: 7000,
    autoPlay: variant === "see",
    initialT: variant === "explore" ? 0.5 : 0,
    staticT: 0.75,
  });

  const t = playback.t;
  const x = START + (END - START) * t;

  return (
    <div className="p-4 sm:p-6">
      <div role="img" aria-label={labels.hint} className="h-48 sm:h-64 border border-border bg-[#fcfcfa]">
        <svg viewBox="0 0 100 60" className="h-full w-full" aria-hidden>
          <line x1={START} y1="30" x2={END} y2="30" stroke="#24272b" strokeOpacity="0.25" />
          <line x1={START} y1="30" x2={x} y2="30" stroke={accent} strokeWidth="1.4" />
          {TICKS.map((tick) => {
            const px = START + (END - START) * tick;
            return (
              <g key={tick}>
                <line x1={px} y1="27" x2={px} y2="33" stroke="#24272b" strokeOpacity="0.3" />
                <text x={px} y="45" textAnchor="middle" fontSize="3.2" fill="#777a7d">
                  {tick.toFixed(2)}
                </text>
              </g>
            );
          })}
          <circle cx={x} cy="30" r="2.6" fill={accent} />
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-strong font-mono">
        <span>{labels.coordinate}: {t.toFixed(2)}</span>
        <span>{labels.width}: 0</span>
      </div>
      <PlaybackControls
        t={t}
        playing={playback.playing}
        onToggle={playback.toggle}
        onScrub={playback.scrub}
        onReset={playback.reset}
        labels={labels}
        accent={accent}
      />
      <p className="mt-3 text-xs text-muted-strong">{labels.hint}</p>
    </div>
  );
}
