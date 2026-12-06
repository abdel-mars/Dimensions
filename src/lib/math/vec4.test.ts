import { describe, expect, it } from "vitest";
import { project4Dto3D, rotate4D, type Vec4 } from "@/lib/math/vec4";

const norm = (v: Vec4) => Math.sqrt(v.reduce((sum, n) => sum + n * n, 0));

describe("rotate4D", () => {
  it("is the identity at angle zero", () => {
    const v: Vec4 = [1, -2, 3, -4];
    expect(rotate4D(v, 0, 3, 0)).toEqual(v);
  });

  it("rotates inside the chosen plane only", () => {
    const v: Vec4 = [1, 2, 3, 4];
    const r = rotate4D(v, 0, 3, Math.PI / 2);
    expect(r[1]).toBe(2);
    expect(r[2]).toBe(3);
    expect(r[0]).toBeCloseTo(-4);
    expect(r[3]).toBeCloseTo(1);
  });

  it("preserves length for every plane", () => {
    const v: Vec4 = [1, -2, 3, -4];
    for (const [a, b] of [
      [0, 3],
      [1, 3],
      [2, 3],
      [0, 1],
    ]) {
      expect(norm(rotate4D(v, a, b, 0.73))).toBeCloseTo(norm(v));
    }
  });
});

describe("project4Dto3D", () => {
  const v: Vec4 = [1, -2, 3, 1];

  it("perspective divides by the distance to W", () => {
    const p = project4Dto3D(v, "perspective", 3);
    expect(p).toEqual([1 / 2, -1, 3 / 2]);
  });

  it("orthographic keeps XYZ and offsets by the W direction", () => {
    const p = project4Dto3D([0, 0, 0, 1], "orthographic", 3);
    expect(p[0]).toBeGreaterThan(0);
    expect(p[1]).toBeGreaterThan(0);
    expect(p[2]).toBeGreaterThan(0);
  });

  it("ignore W drops the fourth coordinate", () => {
    expect(project4Dto3D(v, "ignoreW", 3)).toEqual([1, -2, 3]);
    expect(project4Dto3D(v, "ignoreW", 3)).toEqual(project4Dto3D([1, -2, 3, -1], "ignoreW", 3));
  });

  it("never returns non-finite coordinates", () => {
    for (const mode of ["perspective", "orthographic", "ignoreW"] as const) {
      const p = project4Dto3D(v, mode, 0);
      expect(p.every(Number.isFinite)).toBe(true);
    }
  });
});
