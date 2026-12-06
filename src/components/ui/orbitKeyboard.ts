import type { KeyboardEvent } from "react";

export type OrbitHandle = {
  getAzimuthalAngle(): number;
  setAzimuthalAngle(value: number): void;
  getPolarAngle(): number;
  setPolarAngle(value: number): void;
};

/** Arrow keys give non-pointer users the same orbit controls as dragging. */
export function orbitWithKeys(event: KeyboardEvent<HTMLDivElement>, controls: OrbitHandle | null) {
  if (!controls) return;
  const step = event.shiftKey ? 0.25 : 0.08;
  switch (event.key) {
    case "ArrowLeft":
      controls.setAzimuthalAngle(controls.getAzimuthalAngle() - step);
      break;
    case "ArrowRight":
      controls.setAzimuthalAngle(controls.getAzimuthalAngle() + step);
      break;
    case "ArrowUp":
      controls.setPolarAngle(Math.max(0.15, controls.getPolarAngle() - step));
      break;
    case "ArrowDown":
      controls.setPolarAngle(Math.min(Math.PI - 0.15, controls.getPolarAngle() + step));
      break;
    default:
      return;
  }
  event.preventDefault();
}
