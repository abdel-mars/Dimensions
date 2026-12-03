import {
  rotate4D,
  project4Dto3D,
  type ProjectionMode,
  type Vec3,
  type Vec4,
} from "@/lib/math/vec4";

export type RotationPlane = "none" | "xw" | "yw" | "zw" | "xwzw";
export type Edge = [number, number];

/** The 16 corners of a hypercube, each coordinate ±1. */
export function tesseractVertices(): Vec4[] {
  const verts: Vec4[] = [];
  for (let i = 0; i < 16; i++) {
    verts.push([
      i & 1 ? 1 : -1,
      i & 2 ? 1 : -1,
      i & 4 ? 1 : -1,
      i & 8 ? 1 : -1,
    ]);
  }
  return verts;
}

/** Two corners share an edge when they differ in exactly one coordinate. */
export function tesseractEdges(): Edge[] {
  const edges: Edge[] = [];
  for (let i = 0; i < 16; i++) {
    for (let j = i + 1; j < 16; j++) {
      let diff = 0;
      for (let b = 0; b < 4; b++) if (((i ^ j) >> b) & 1) diff++;
      if (diff === 1) edges.push([i, j]);
    }
  }
  return edges;
}

/**
 * The tesseract is two cubes (W = -1 and W = +1) joined by eight edges.
 * Keeping the three edge families separate makes the structure readable.
 */
export function classifyTesseractEdges(): { near: Edge[]; far: Edge[]; connectors: Edge[] } {
  const near: Edge[] = [];
  const far: Edge[] = [];
  const connectors: Edge[] = [];
  for (const [i, j] of tesseractEdges()) {
    const wi = (i >> 3) & 1;
    const wj = (j >> 3) & 1;
    if (wi !== wj) connectors.push([i, j]);
    else if (wi === 0) near.push([i, j]);
    else far.push([i, j]);
  }
  return { near, far, connectors };
}

/** Rotate only in planes that involve W (or not at all). */
export function rotateTesseractVertices(
  vertices: Vec4[],
  plane: RotationPlane,
  angle: number
): Vec4[] {
  if (plane === "none") return vertices;
  return vertices.map((v) => {
    let r = v;
    if (plane === "xw" || plane === "xwzw") r = rotate4D(r, 0, 3, angle);
    if (plane === "yw") r = rotate4D(r, 1, 3, angle);
    if (plane === "zw" || plane === "xwzw") {
      r = rotate4D(r, 2, 3, plane === "xwzw" ? angle * 0.6 : angle);
    }
    return r;
  });
}

export function projectedTesseract(
  plane: RotationPlane,
  angle: number,
  mode: ProjectionMode,
  distance: number
): { points: Vec3[]; edges: Edge[] } {
  const rotated = rotateTesseractVertices(tesseractVertices(), plane, angle);
  return {
    points: rotated.map((v) => project4Dto3D(v, mode, distance)),
    edges: tesseractEdges(),
  };
}
