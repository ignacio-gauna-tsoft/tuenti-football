import type { DragVector, Vec2 } from "../types/scoreGoalGame.types";
import { normalizeDragVector } from "./normalizeDragVector";
import { clampShotPower } from "./clampShotPower";

/**
 * Converts a raw drag delta (current - start, screen-space where +y = down)
 * into a normalized shot direction vector + power.
 * The shot direction is the inverse of the drag direction.
 */
export const calculateShotVector = (rawDrag: Vec2): DragVector => {
  const { unit, magnitude } = normalizeDragVector(rawDrag);
  const shotDir: Vec2 = { x: -unit.x, y: -unit.y };
  const power = clampShotPower(magnitude);
  return { raw: rawDrag, shotDir, magnitude, power };
};
