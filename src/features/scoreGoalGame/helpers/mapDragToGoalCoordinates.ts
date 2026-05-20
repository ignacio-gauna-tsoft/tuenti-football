import { AIM, GOAL_MOUTH, SHOT } from "../constants/scoreGoalGame.constants";
import type { Vec2 } from "../types/scoreGoalGame.types";
import { clamp } from "../utils/clamp";
import { lerp } from "../utils/lerp";

export interface AimMapping {
  /** projected aim point in scene coordinates */
  aim: Vec2;
  /** -1..1, after horizontal sensitivity */
  horizNorm: number;
  /** 0..(1 + overshoot), after vertical sensitivity */
  vertNorm: number;
  /** true when the user pulled the ball down enough to send it toward the goal */
  hasGoalIntent: boolean;
}

const GOAL_CENTER_X = (GOAL_MOUTH.left + GOAL_MOUTH.right) / 2;
const GOAL_HALF_WIDTH = (GOAL_MOUTH.right - GOAL_MOUTH.left) / 2;

/**
 * Maps a raw drag delta (current - start, screen-space where +y = down) to a
 * 2D aim point inside (or just outside) the goal mouth. Uses independent
 * horizontal/vertical sensitivities so the two axes can be tuned separately.
 *
 * Direction model:
 *   - Drag DOWN  → shot goes UP (toward the goal). More down = higher aim.
 *   - Drag LEFT  → shot goes RIGHT. Drag RIGHT → shot goes LEFT.
 *   - Drag UP    → invalid, no goal intent.
 */
export const mapDragToGoalCoordinates = (rawDrag: Vec2): AimMapping => {
  const horizNorm =
    clamp(-rawDrag.x / SHOT.maxDragMagnitude, -1, 1) *
    AIM.AIM_HORIZONTAL_SENSITIVITY;

  const downDrag = Math.max(0, rawDrag.y);
  const vertNorm =
    clamp(downDrag / SHOT.maxDragMagnitude, 0, 1) *
    AIM.AIM_VERTICAL_SENSITIVITY;

  const hasGoalIntent = rawDrag.y >= AIM.minDownwardDrag;

  const aimX =
    GOAL_CENTER_X + horizNorm * (GOAL_HALF_WIDTH + AIM.horizontalMissMargin);
  // Allow a small overshoot above the crossbar for "over the bar" outcomes
  const clampedVert = Math.min(vertNorm, 1 + AIM.verticalOvershoot);
  const aimY = lerp(AIM.lowAimY, AIM.highAimY, clampedVert);

  return {
    aim: { x: aimX, y: aimY },
    horizNorm,
    vertNorm,
    hasGoalIntent,
  };
};
