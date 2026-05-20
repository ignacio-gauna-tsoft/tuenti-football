import { GOAL_MOUTH } from "../constants/scoreGoalGame.constants";
import type { Vec2 } from "../types/scoreGoalGame.types";
import { clamp } from "../utils/clamp";

/**
 * Clamps an aim point to the visible goal area + an optional margin (px).
 * Useful for visual indicators that should not run off-stage.
 */
export const clampAimPointToGoalBounds = (aim: Vec2, margin = 0): Vec2 => ({
  x: clamp(aim.x, GOAL_MOUTH.left - margin, GOAL_MOUTH.right + margin),
  y: clamp(aim.y, GOAL_MOUTH.top - margin - 18, GOAL_MOUTH.bottom + margin),
});
