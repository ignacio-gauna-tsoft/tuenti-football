import type { Vec2 } from "../types/scoreGoalGame.types";

/**
 * Returns a unit vector from a raw vector. Falls back to (0, 0) when length is 0.
 */
export const normalizeDragVector = (
  raw: Vec2,
): { unit: Vec2; magnitude: number } => {
  const magnitude = Math.hypot(raw.x, raw.y);
  if (magnitude === 0) return { unit: { x: 0, y: 0 }, magnitude: 0 };
  return { unit: { x: raw.x / magnitude, y: raw.y / magnitude }, magnitude };
};
