"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Edges } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = { hint: string };

function RotatingCube() {
  const ref = useRef<THREE.Group>(null);
  const reduced = useReducedMotion();
  useFrame((_, delta) => {
    if (!reduced && ref.current) ref.current.rotation.y += delta * 0.6;
  });
  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial color="#f7f6f2" transparent opacity={0.08} />
        <Edges color="#c2a45e" />
      </mesh>
    </group>
  );
}

export function CubeExperiment({ hint }: Props) {
  return (
    <div className="p-4 sm:p-6">
      <div className="h-72 sm:h-96 border border-border bg-[#fcfcfa]">
        <Canvas camera={{ position: [4, 3, 4], fov: 45 }}>
          <ambientLight intensity={1} />
          <RotatingCube />
          <OrbitControls enablePan={false} />
        </Canvas>
      </div>
      <div className="mt-3 text-xs text-muted">{hint}</div>
    </div>
  );
}
