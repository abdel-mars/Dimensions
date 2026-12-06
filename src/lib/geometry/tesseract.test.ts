import { describe, expect, it } from "vitest";
import {
  classifyTesseractEdges,
  projectedTesseract,
  rotateTesseractVertices,
  tesseractEdges,
  tesseractVertices,
  type RotationPlane,
} from "@/lib/geometry/tesseract";

describe("tesseract geometry", () => {
  const vertices = tesseractVertices();
  const edges = tesseractEdges();

  it("has 16 corners with four ±1 coordinates", () => {
    expect(vertices).toHaveLength(16);
    expect(new Set(vertices.map((v) => v.join(","))).size).toBe(16);
    for (const v of vertices) expect(v.every((n) => n === 1 || n === -1)).toBe(true);
  });

  it("has 32 edges, each differing in exactly one coordinate", () => {
    expect(edges).toHaveLength(32);
    for (const [i, j] of edges) {
      const differences = vertices[i].filter((n, axis) => n !== vertices[j][axis]);
      expect(differences).toHaveLength(1);
    }
  });

  it("splits into two cubes of 12 edges plus 8 connectors", () => {
    const { near, far, connectors } = classifyTesseractEdges();
    expect(near).toHaveLength(12);
    expect(far).toHaveLength(12);
    expect(connectors).toHaveLength(8);
    for (const [i, j] of connectors) {
      expect(vertices[i][3]).not.toBe(vertices[j][3]);
    }
  });
});

describe("tesseract rotation", () => {
  const vertices = tesseractVertices();

  it("leaves vertices untouched for the none plane", () => {
    expect(rotateTesseractVertices(vertices, "none", 1.2)).toBe(vertices);
  });

  it("preserves 4D length for every rotation plane", () => {
    for (const plane of ["xw", "yw", "zw", "xwzw"] as RotationPlane[]) {
      for (const v of rotateTesseractVertices(vertices, plane, 0.9)) {
        expect(v.reduce((sum, n) => sum + n * n, 0)).toBeCloseTo(4);
      }
    }
  });

  it("changes W only when the plane involves W", () => {
    const rotated = rotateTesseractVertices(vertices, "zw", Math.PI / 3);
    expect(rotated.some((v, i) => v[3] !== vertices[i][3])).toBe(true);
  });

  it("projects all 16 vertices into finite 3D points", () => {
    for (const plane of ["none", "xw", "yw", "zw", "xwzw"] as RotationPlane[]) {
      const { points, edges: e } = projectedTesseract(plane, 0.7, "perspective", 2.6);
      expect(points).toHaveLength(16);
      expect(e).toHaveLength(32);
      expect(points.every((p) => p.length === 3 && p.every(Number.isFinite))).toBe(true);
    }
  });
});
