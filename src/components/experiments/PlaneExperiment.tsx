"use client";

import { Canvas } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { useRef, type ElementRef, type Ref } from "react";
import * as THREE from "three";
import { orbitWithKeys } from "@/components/ui/orbitKeyboard";
import { usePlayback } from "@/hooks/usePlayback";
import { PlaybackControls } from "@/components/ui/PlaybackControls";
import { LazyMount } from "@/components/ui/LazyMount";
import type { Dictionary } from "@/types/content";

type Labels = Dictionary["experiments"]["plane"] & Dictionary["ui"];
type Props = { labels: Labels; variant?: "see" | "explore"; accent?: string };
type ControlsRef = ElementRef<typeof OrbitControls>;

function SliceScene({
  height,
  radius,
  accent,
  interactive,
  controlsRef,
}: {
  height: number;
  radius: number;
  accent: string;
  interactive: boolean;
  controlsRef: Ref<ControlsRef>;
}) {
  return (
    <>
      <gridHelper args={[5, 20, "#dedbd3", "#eceae5"]} position={[0, 0.01, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial
          color="#f4f2ed"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <Line
        points={[[0, -1.95, 0], [0, 1.95, 0]]}
        color="#d7d4cc"
        dashed
        dashSize={0.08}
        gapSize={0.08}
        lineWidth={1}
      />
      <mesh position={[0, height, 0]}>
        <sphereGeometry args={[1, 32, 20]} />
        <meshBasicMaterial color={accent} transparent opacity={0.1} />
      </mesh>
      <mesh position={[0, height, 0]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.22} />
      </mesh>
      {radius > 0.001 && (
        <group position={[0, 0.02, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[radius, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={0.16} side={THREE.DoubleSide} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, 0.014, 8, 64]} />
            <meshBasicMaterial color={accent} />
          </mesh>
        </group>
      )}
      {interactive && (
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          minDistance={3}
          maxDistance={9}
          minPolarAngle={0.2}
          maxPolarAngle={Math.PI / 2.05}
        />
      )}
    </>
  );
}

export function PlaneExperiment({ labels, variant = "explore", accent = "#c97c74" }: Props) {
  const playback = usePlayback({
    duration: 12000,
    autoPlay: variant === "see",
    initialT: variant === "explore" ? 0.5 : 0,
    staticT: 0.5,
  });

  const height = 1.8 - 3.6 * playback.t;
  const intersects = Math.abs(height) < 1;
  const radius = intersects ? Math.sqrt(1 - height * height) : 0;
  const dpr: [number, number] = variant === "see" ? [1, 1.25] : [1, 2];
  const controls = useRef<ControlsRef>(null);

  return (
    <div className="p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
        <LazyMount
          role="img"
          aria-label={labels.planeLabel}
          tabIndex={variant === "explore" ? 0 : undefined}
          onKeyDown={variant === "explore" ? (e) => orbitWithKeys(e, controls.current) : undefined}
          className={`border border-border bg-[#fcfcfa] ${variant === "see" ? "h-56 sm:h-72" : "h-72 sm:h-96"}`}
        >
          <Canvas camera={{ position: [4.2, 3.4, 4.8], fov: 42 }} dpr={dpr}>
            <SliceScene
              height={height}
              radius={radius}
              accent={accent}
              interactive={variant === "explore"}
              controlsRef={controls}
            />
          </Canvas>
        </LazyMount>

        <div className="border border-border p-4 bg-[#fcfcfa] flex flex-col">
          <div className="text-xs tracking-[0.15em] uppercase text-muted-strong mb-3">{labels.flatView}</div>
          <svg viewBox="0 0 120 120" className="w-full max-w-[200px] mx-auto">
            <circle cx="60" cy="60" r="48" fill="none" stroke="#e6e4de" strokeDasharray="3 3" />
            <line x1="12" y1="60" x2="108" y2="60" stroke="#e6e4de" />
            <line x1="60" y1="12" x2="60" y2="108" stroke="#e6e4de" />
            {radius > 0.001 && (
              <circle
                cx="60"
                cy="60"
                r={radius * 46}
                fill={accent}
                fillOpacity="0.14"
                stroke={accent}
                strokeWidth="2"
              />
            )}
          </svg>
          <div className="mt-auto pt-4 text-xs text-muted-strong font-mono">
            {intersects ? `${labels.radius}: ${radius.toFixed(2)}` : labels.noIntersection}
          </div>
        </div>
      </div>

      <PlaybackControls
        t={playback.t}
        playing={playback.playing}
        onToggle={playback.toggle}
        onScrub={playback.scrub}
        onReset={playback.reset}
        labels={{ ...labels, scrub: labels.sphereHeight }}
        accent={accent}
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-strong font-mono">
        <span>{labels.sphereHeight}: {height.toFixed(2)}</span>
        <span>{labels.circleRadius}: {radius.toFixed(2)}</span>
      </div>
      <p className="mt-3 text-xs text-muted-strong">{labels.hint}</p>
    </div>
  );
}
