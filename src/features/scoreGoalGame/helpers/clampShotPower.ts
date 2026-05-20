import { SHOT, POWER } from "../constants/scoreGoalGame.constants";
import { clamp } from "../utils/clamp";

/** Maps raw drag magnitude (viewport units) to a 0..1 power constrained by POWER bounds. */
export const clampShotPower = (magnitude: number): number => {
  const raw = magnitude / SHOT.maxDragMagnitude;
  return clamp(raw, 0, POWER.max);
};

/** Power that "feels" usable: applies min floor for visualization. */
export const visualShotPower = (magnitude: number): number => {
  const p = clampShotPower(magnitude);
  return p < POWER.min ? p : Math.max(POWER.min, p);
};
