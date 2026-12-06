"use client";

type Props = {
  t: number;
  playing: boolean;
  onToggle: () => void;
  onScrub: (t: number) => void;
  onReset?: () => void;
  labels: { play: string; pause: string; reset: string; scrub: string };
  accent: string;
  showScrub?: boolean;
  showReset?: boolean;
};

const buttonClass =
  "border border-border px-3 py-1.5 text-xs tracking-wide text-muted-strong hover:border-foreground hover:text-foreground transition-colors";

export function PlaybackControls({
  t,
  playing,
  onToggle,
  onScrub,
  onReset,
  labels,
  accent,
  showScrub = true,
  showReset = true,
}: Props) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border pt-4">
      <div className="flex items-center gap-2">
        <button type="button" className={buttonClass} onClick={onToggle} aria-label={playing ? labels.pause : labels.play}>
          {playing ? labels.pause : labels.play}
        </button>
        {showReset && onReset && (
          <button type="button" className={buttonClass} onClick={onReset}>
            {labels.reset}
          </button>
        )}
      </div>
      {showScrub && (
        <label className="flex flex-1 items-center gap-3 min-w-[10rem]">
          <span className="sr-only">{labels.scrub}</span>
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(t * 1000)}
            onChange={(e) => onScrub(Number(e.target.value) / 1000)}
            className="w-full"
            style={{ accentColor: accent }}
            aria-label={labels.scrub}
          />
        </label>
      )}
    </div>
  );
}
