"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { PlaybackControls } from "@/components/ui/PlaybackControls";
import { LazyMount } from "@/components/ui/LazyMount";
import { orbitWithKeys } from "@/components/ui/orbitKeyboard";
import {
  TesseractScene,
  type ConstructionStep,
  type ControlsRef,
} from "@/components/experiments/TesseractScene";
import type { RotationPlane } from "@/lib/geometry/tesseract";
import type { ProjectionMode } from "@/lib/math/vec4";
import type { Dictionary } from "@/types/content";

type Labels = Dictionary["experiments"]["tesseract"] & Dictionary["ui"];
type Props = { labels: Labels; variant?: "see" | "explore"; accent?: string };

const AXIS_LEGEND: [string, string][] = [
  ["X", "#6e8fa8"],
  ["Y", "#c97c74"],
  ["Z", "#c2a45e"],
  ["W", "#8b7aae"],
];

export function TesseractExperiment({ labels, variant = "explore", accent = "#8b7aae" }: Props) {
  const reduced = useReducedMotion();
  const [plane, setPlane] = useState<RotationPlane>("xw");
  const [playing, setPlaying] = useState(!reduced);
  const [speed, setSpeed] = useState(0.6);
  const [projection, setProjection] = useState<ProjectionMode>("perspective");
  const [distance, setDistance] = useState(2.6);
  const [construction, setConstruction] = useState<ConstructionStep>(2);
  const [showAxes, setShowAxes] = useState(variant === "explore");
  const [resetKey, setResetKey] = useState(0);
  const [trackedW, setTrackedW] = useState(1);
  const controls = useRef<ControlsRef>(null);

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  const dpr: [number, number] = variant === "see" ? [1, 1.25] : [1, 2];
  const scene = (
    <TesseractScene
      plane={plane}
      playing={playing && !reduced}
      speed={speed}
      projection={projection}
      distance={distance}
      construction={construction}
      showAxes={showAxes}
      resetKey={resetKey}
      accent={accent}
      onWChange={setTrackedW}
      interactive={variant === "explore"}
      dpr={dpr}
      controlsRef={controls}
    />
  );

  if (variant === "see") {
    return (
      <div className="p-4 sm:p-6">
        <LazyMount
          role="img"
          aria-label={labels.hint}
          className="h-56 sm:h-72 border border-border bg-[#fcfcfa]"
        >
          {scene}
        </LazyMount>
        <PlaybackControls
          t={0}
          playing={playing}
          onToggle={() => setPlaying((p) => !p)}
          onScrub={() => {}}
          onReset={() => setResetKey((k) => k + 1)}
          labels={labels}
          accent={accent}
          showScrub={false}
        />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <LazyMount
        role="img"
        aria-label={labels.hint}
        tabIndex={0}
        onKeyDown={(e) => orbitWithKeys(e, controls.current)}
        className="relative h-72 sm:h-[26rem] border border-border bg-[#fcfcfa]"
      >
        {scene}
        <span className="absolute top-3 start-3 text-xs font-mono text-muted-strong bg-background/80 px-2 py-1">
          {labels.verticesEdges}
        </span>
      </LazyMount>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-strong">
        <div className="flex flex-wrap items-center gap-3" aria-label={labels.legend}>
          {AXIS_LEGEND.map(([letter, color]) => (
            <span key={letter} className="inline-flex items-center gap-1.5">
              <span className="inline-block w-4 h-px" style={{ backgroundColor: color }} />
              {letter}
            </span>
          ))}
        </div>
        <span className="font-mono" role="status" aria-live="polite" aria-atomic="true">
          {labels.trackedW}: {trackedW.toFixed(2)}
        </span>
      </div>

      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <div>
          <div className="text-xs tracking-[0.15em] uppercase text-muted-strong mb-2">{labels.construction}</div>
          <SegmentedControl
            label={labels.construction}
            value={String(construction) as "0" | "1" | "2"}
            options={[
              { value: "0", label: labels.cube },
              { value: "1", label: labels.copy },
              { value: "2", label: labels.connect },
            ]}
            onChange={(value) => setConstruction(Number(value) as ConstructionStep)}
          />
        </div>

        <div>
          <div className="text-xs tracking-[0.15em] uppercase text-muted-strong mb-2">{labels.projection}</div>
          <SegmentedControl
            label={labels.projection}
            value={projection}
            options={[
              { value: "perspective", label: labels.perspective },
              { value: "orthographic", label: labels.orthographic },
              { value: "ignoreW", label: labels.ignoreW },
            ]}
            onChange={setProjection}
          />
          {projection === "perspective" && (
            <label className="block mt-3 text-xs text-muted-strong">
              {labels.distance}
              <input
                type="range"
                min={2.2}
                max={5}
                step={0.1}
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full mt-1"
                style={{ accentColor: accent }}
              />
            </label>
          )}
        </div>

        <div>
          <div className="text-xs tracking-[0.15em] uppercase text-muted-strong mb-2">{labels.rotation}</div>
          <SegmentedControl
            label={labels.rotation}
            value={plane}
            options={[
              { value: "none", label: labels.none },
              { value: "xw", label: labels.xw },
              { value: "yw", label: labels.yw },
              { value: "zw", label: labels.zw },
              { value: "xwzw", label: labels.xwzw },
            ]}
            onChange={setPlane}
          />
        </div>

        <div>
          <div className="text-xs tracking-[0.15em] uppercase text-muted-strong mb-2">&nbsp;</div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="border border-border px-3 py-1.5 text-xs tracking-wide text-muted-strong hover:border-foreground hover:text-foreground transition-colors"
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? labels.pause : labels.play}
            </button>
            <button
              type="button"
              className="border border-border px-3 py-1.5 text-xs tracking-wide text-muted-strong hover:border-foreground hover:text-foreground transition-colors"
              onClick={() => setResetKey((k) => k + 1)}
            >
              {labels.reset}
            </button>
          </div>
          <label className="block mt-3 text-xs text-muted-strong">
            {labels.speed}
            <input
              type="range"
              min={0.15}
              max={1.2}
              step={0.05}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full mt-1"
              style={{ accentColor: accent }}
            />
          </label>
          <label className="flex items-center gap-2 mt-3 text-xs text-muted-strong">
            <input
              type="checkbox"
              checked={showAxes}
              onChange={(e) => setShowAxes(e.target.checked)}
              style={{ accentColor: accent }}
            />
            {labels.axes}
          </label>
        </div>
      </div>

      <p className="mt-5 text-xs text-muted-strong">{labels.hint}</p>
    </div>
  );
}
