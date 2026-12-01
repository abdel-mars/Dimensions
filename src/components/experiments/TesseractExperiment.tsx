"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { projectedTesseract } from "@/lib/geometry/tesseract";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  labels: { xw: string; yw: string; zw: string; distance: string; animate: string; verticesEdges: string };
};

function TesseractLines({ xw, yw, zw, dist, animate }: { xw: number; yw: number; zw: number; dist: number; animate: boolean }) {
  const ref = useRef<THREE.LineSegments>(null);
  const t = useRef(0);
  const base = useMemo(() => new THREE.BufferGeometry(), []);

  useFrame((_, delta) => {
    if (animate) t.current += delta * 0.45;
    const a = projectedTesseract(xw + t.current, yw + t.current * 0.7, zw, dist);
    const pos: number[] = [];
    for (const [i, j] of a.edges) {
      pos.push(...a.points[i], ...a.points[j]);
    }
    base.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    base.computeBoundingSphere();
    if (ref.current) ref.current.geometry = base;
  });

  return (
    <lineSegments ref={ref} geometry={base}>
      <lineBasicMaterial color="#8b7aae" transparent opacity={0.9} />
    </lineSegments>
  );
}

export function TesseractExperiment({ labels }: Props) {
  const reduced = useReducedMotion();
  const [xw, setXw] = useState(0.6);
  const [yw, setYw] = useState(0.4);
  const [zw, setZw] = useState(0);
  const [dist, setDist] = useState(3);
  const [animate, setAnimate] = useState(true);

  return (
    <div className="p-4 sm:p-6">
      <div className="h-72 sm:h-96 border border-border bg-[#fcfcfa]">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={1} />
          <TesseractLines xw={xw} yw={yw} zw={zw} dist={dist} animate={animate && !reduced} />
          <OrbitControls enablePan={false} />
        </Canvas>
      </div>
      <div className="mt-4 grid sm:grid-cols-2 gap-4 text-xs text-muted">
        <label className="block">{labels.xw} <input type="range" min={0} max={628} value={Math.round(xw * 100)} onChange={(e) => setXw(Number(e.target.value) / 100)} className="w-full accent-[#8b7aae]" /></label>
        <label className="block">{labels.yw} <input type="range" min={0} max={628} value={Math.round(yw * 100)} onChange={(e) => setYw(Number(e.target.value) / 100)} className="w-full accent-[#8b7aae]" /></label>
        <label className="block">{labels.zw} <input type="range" min={0} max={628} value={Math.round(zw * 100)} onChange={(e) => setZw(Number(e.target.value) / 100)} className="w-full accent-[#8b7aae]" /></label>
        <label className="block">{labels.distance} <input type="range" min={220} max={600} value={Math.round(dist * 100)} onChange={(e) => setDist(Number(e.target.value) / 100)} className="w-full accent-[#8b7aae]" /></label>
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs text-muted">
        <label className="flex items-center gap-2"><input type="checkbox" checked={animate && !reduced} disabled={reduced} onChange={(e) => setAnimate(e.target.checked)} /> {labels.animate}</label>
        <span>{labels.verticesEdges}</span>
      </div>
    </div>
  );
}
