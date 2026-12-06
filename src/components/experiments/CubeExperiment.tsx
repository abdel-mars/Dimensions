"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, OrbitControls } from "@react-three/drei";
import { useRef, useState, type ElementRef } from "react";
import * as THREE from "three";
import { orbitWithKeys } from "@/components/ui/orbitKeyboard";
import { usePlayback } from "@/hooks/usePlayback";
import { PlaybackControls } from "@/components/ui/PlaybackControls";
import { LazyMount } from "@/components/ui/LazyMount";
import type { Dictionary } from "@/types/content";

type Labels = Dictionary["experiments"]["cube"] & Dictionary["ui"];
type Props = { labels: Labels; variant?: "see" | "explore"; accent?: string };
type ControlsRef = ElementRef<typeof OrbitControls>;

function CubeScene({
  build,
  showFaces,
  autoRotate,
  accent,
}: {
  build: number;
  showFaces: boolean;
  autoRotate: boolean;
  accent: string;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (autoRotate && group.current) group.current.rotation.y += delta * 0.32;
  });

  const depth = Math.max(0.001, 2 * build);
  return (
    <group ref={group} rotation={[0.32, 0.55, 0]}>
      <mesh position={[0, 0, 1 - build]}>
        <boxGeometry args={[2, 2, depth]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={showFaces ? 0.09 : 0}
          depthWrite={false}
        />
        <Edges color={accent} threshold={15} />
      </mesh>
    </group>
  );
}

export function CubeExperiment({ labels, variant = "explore", accent = "#c2a45e" }: Props) {
  const playback = usePlayback({
    duration: 7000,
    autoPlay: variant === "see",
    initialT: variant === "explore" ? 0.75 : 0,
    staticT: 0.9,
  });
  const [showFaces, setShowFaces] = useState(true);
  const controls = useRef<ControlsRef>(null);
  const build = Math.min(1, playback.t / 0.8);
  const dpr: [number, number] = variant === "see" ? [1, 1.25] : [1, 2];

  return (
    <div className="p-4 sm:p-6">
      <LazyMount
        role="img"
        aria-label={labels.hint}
        tabIndex={variant === "explore" ? 0 : undefined}
        onKeyDown={variant === "explore" ? (e) => orbitWithKeys(e, controls.current) : undefined}
        className={`border border-border bg-[#fcfcfa] ${variant === "see" ? "h-56 sm:h-72" : "h-72 sm:h-96"}`}
      >
        <Canvas camera={{ position: [4.2, 3.2, 4.6], fov: 42 }} dpr={dpr}>
          <CubeScene
            build={build}
            showFaces={showFaces}
            autoRotate={variant === "see" && !playback.reduced}
            accent={accent}
          />
          {variant === "explore" && (
            <OrbitControls ref={controls} enablePan={false} minDistance={2.5} maxDistance={10} />
          )}
        </Canvas>
      </LazyMount>

      <PlaybackControls
        t={playback.t}
        playing={playback.playing}
        onToggle={playback.toggle}
        onScrub={playback.scrub}
        onReset={playback.reset}
        labels={{ ...labels, scrub: labels.build }}
        accent={accent}
      />

      {variant === "explore" ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-xs text-muted-strong">
            <input
              type="checkbox"
              checked={showFaces}
              onChange={(e) => setShowFaces(e.target.checked)}
              style={{ accentColor: accent }}
            />
            {labels.showFaces}
          </label>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-strong font-mono">
            <span>{labels.vertices}</span>
            <span>{labels.edges}</span>
            <span>{labels.faces}</span>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-xs text-muted-strong">{labels.hint}</p>
      )}
    </div>
  );
}
