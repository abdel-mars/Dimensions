export type Vec4 = [number, number, number, number];

export function rotate4D(v: Vec4, a: number, b: number, angle: number): Vec4 {
  const r: Vec4 = [...v];
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  r[a] = v[a] * ca - v[b] * sa;
  r[b] = v[a] * sa + v[b] * ca;
  return r;
}

export function project4Dto3D(v: Vec4, distance = 3): [number, number, number] {
  const w = 1 / (distance - v[3]);
  return [v[0] * w, v[1] * w, v[2] * w];
}
