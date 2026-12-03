export type Vec4 = [number, number, number, number];
export type Vec3 = [number, number, number];

/** The three ways we draw 4D points in our 3D world. */
export type ProjectionMode = "perspective" | "orthographic" | "ignoreW";

/** A chosen 3D direction used to represent the fourth coordinate. */
const W_DIRECTION: Vec3 = [0.62, 0.78, 0.58];

/** A rotation in the plane spanned by two coordinate axes. */
export function rotate4D(v: Vec4, a: number, b: number, angle: number): Vec4 {
  const r: Vec4 = [...v];
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  r[a] = v[a] * ca - v[b] * sa;
  r[b] = v[a] * sa + v[b] * ca;
  return r;
}

/**
 * Map a 4D point into 3D. None of these are "the" projection: each is a rule
 * for making a 4D shape visible, chosen for what it helps us understand.
 */
export function project4Dto3D(v: Vec4, mode: ProjectionMode = "perspective", distance = 3): Vec3 {
  if (mode === "ignoreW") return [v[0], v[1], v[2]];

  if (mode === "orthographic") {
    return [
      v[0] + v[3] * W_DIRECTION[0],
      v[1] + v[3] * W_DIRECTION[1],
      v[2] + v[3] * W_DIRECTION[2],
    ];
  }

  // Perspective: things with a larger W coordinate appear smaller.
  const scale = 1 / Math.max(0.5, distance - v[3]);
  return [v[0] * scale, v[1] * scale, v[2] * scale];
}
