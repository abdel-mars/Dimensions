import { rotate4D, project4Dto3D, type Vec4 } from "@/lib/math/vec4";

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

export function tesseractEdges(): [number, number][] {
  const edges: [number, number][] = [];
  for (let i = 0; i < 16; i++) {
    for (let j = i + 1; j < 16; j++) {
      let diff = 0;
      for (let b = 0; b < 4; b++) if (((i ^ j) >> b) & 1) diff++;
      if (diff === 1) edges.push([i, j]);
    }
  }
  return edges;
}

export function projectedTesseract(
  angleXW: number,
  angleYW: number,
  angleZW: number,
  distance: number
): { points: [number, number, number][]; edges: [number, number][] } {
  const verts = tesseractVertices().map((v) => {
    let r = rotate4D(v, 0, 3, angleXW);
    r = rotate4D(r, 1, 3, angleYW);
    r = rotate4D(r, 2, 3, angleZW);
    return project4Dto3D(r, distance);
  });
  return { points: verts, edges: tesseractEdges() };
}
