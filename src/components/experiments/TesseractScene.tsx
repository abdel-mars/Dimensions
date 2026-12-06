"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, type ElementRef, type Ref } from "react";
import * as THREE from "three";
import {
  classifyTesseractEdges,
  rotateTesseractVertices,
  tesseractVertices,
  type Edge,
  type RotationPlane,
} from "@/lib/geometry/tesseract";
import { project4Dto3D, type ProjectionMode, type Vec4 } from "@/lib/math/vec4";

export type ConstructionStep = 0 | 1 | 2;
export type ControlsRef = ElementRef<typeof OrbitControls>;

const AXES: { vector: Vec4; color: string }[] = [
  { vector: [1, 0, 0, 0], color: "#6e8fa8" },
  { vector: [0, 1, 0, 0], color: "#c97c74" },
  { vector: [0, 0, 1, 0], color: "#c2a45e" },
  { vector: [0, 0, 0, 1], color: "#8b7aae" },
];

function CameraRig({ projection }: { projection: ProjectionMode }) {
  const { camera } = useThree();
  useEffect(() => {
    const distance = projection === "perspective" ? 3.4 : 4.6;
    camera.position.set(0, 0, distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, projection]);
  return null;
}

function setSegments(geometry: THREE.BufferGeometry, positions: number[]) {
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  if (positions.length > 0) geometry.computeBoundingSphere();
}

function appendEdges(out: number[], edges: Edge[], points: [number, number, number][]) {
  for (const [i, j] of edges) out.push(...points[i], ...points[j]);
}

type SceneProps = {
  plane: RotationPlane;
  playing: boolean;
  speed: number;
  projection: ProjectionMode;
  distance: number;
  construction: ConstructionStep;
  showAxes: boolean;
  resetKey: number;
  accent: string;
  onWChange?: (w: number) => void;
};

function Scene({
  plane,
  playing,
  speed,
  projection,
  distance,
  construction,
  showAxes,
  resetKey,
  accent,
  onWChange,
}: SceneProps) {
  const angle = useRef(0.55);
  const lastReport = useRef(0);
  const vertices = useMemo(() => tesseractVertices(), []);
  const families = useMemo(() => classifyTesseractEdges(), []);

  const nearGeometry = useMemo(() => new THREE.BufferGeometry(), []);
  const farGeometry = useMemo(() => new THREE.BufferGeometry(), []);
  const connectorGeometry = useMemo(() => new THREE.BufferGeometry(), []);
  const axesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const colors: number[] = [];
    for (const axis of AXES) {
      const color = new THREE.Color(axis.color);
      colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
    }
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geometry;
  }, []);
  const pointGeometry = useMemo(() => new THREE.BufferGeometry(), []);
  const marker = useRef<THREE.Mesh>(null);

  useEffect(() => {
    angle.current = 0;
  }, [plane, resetKey]);

  useFrame(({ clock }, delta) => {
    if (playing && plane !== "none") angle.current += delta * speed;

    const rotated = rotateTesseractVertices(vertices, plane, angle.current);
    const points = rotated.map((v) => project4Dto3D(v, projection, distance));

    const near: number[] = [];
    const far: number[] = [];
    const connectors: number[] = [];
    appendEdges(near, families.near, points);
    if (construction >= 1) appendEdges(far, families.far, points);
    if (construction >= 2) appendEdges(connectors, families.connectors, points);
    setSegments(nearGeometry, near);
    setSegments(farGeometry, far);
    setSegments(connectorGeometry, connectors);

    const visibleCount = construction >= 1 ? 16 : 8;
    const dots: number[] = [];
    for (let i = 0; i < visibleCount; i++) dots.push(...points[i]);
    setSegments(pointGeometry, dots);

    const axisSegments: number[] = [];
    for (const axis of AXES) {
      const vector = axis.vector.map((n) => n * 1.6) as Vec4;
      const rotatedAxis = rotateTesseractVertices([vector], plane, angle.current)[0];
      axisSegments.push(0, 0, 0, ...project4Dto3D(rotatedAxis, projection, distance));
    }
    setSegments(axesGeometry, axisSegments);

    if (marker.current) {
      marker.current.visible = construction >= 1;
      marker.current.position.set(...points[15]);
    }

    if (onWChange && clock.elapsedTime - lastReport.current > 0.75) {
      lastReport.current = clock.elapsedTime;
      onWChange(rotated[15][3]);
    }
  });

  return (
    <>
      <lineSegments geometry={nearGeometry} frustumCulled={false}>
        <lineBasicMaterial color={accent} transparent opacity={0.9} />
      </lineSegments>
      <lineSegments geometry={farGeometry} frustumCulled={false}>
        <lineBasicMaterial color={accent} transparent opacity={0.5} />
      </lineSegments>
      <lineSegments geometry={connectorGeometry} frustumCulled={false}>
        <lineBasicMaterial color={accent} transparent opacity={0.28} />
      </lineSegments>
      <points geometry={pointGeometry} frustumCulled={false}>
        <pointsMaterial color={accent} size={0.055} sizeAttenuation transparent opacity={0.85} />
      </points>
      <mesh ref={marker}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      {showAxes && (
        <lineSegments geometry={axesGeometry} frustumCulled={false}>
          <lineBasicMaterial vertexColors transparent opacity={0.55} />
        </lineSegments>
      )}
    </>
  );
}

export function TesseractScene({
  interactive = false,
  dpr = [1, 2],
  controlsRef,
  ...props
}: SceneProps & {
  interactive?: boolean;
  dpr?: [number, number];
  controlsRef?: Ref<ControlsRef>;
}) {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 3.4], fov: 45 }} dpr={dpr}>
        <CameraRig projection={props.projection} />
        <Scene {...props} />
        {interactive && (
          <OrbitControls ref={controlsRef} enablePan={false} minDistance={2.5} maxDistance={12} />
        )}
      </Canvas>
    </div>
  );
}
