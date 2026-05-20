import { BALL, GOAL_MOUTH, POWER } from "../constants/scoreGoalGame.constants";
import type { DragVector, ShotDestination } from "../types/scoreGoalGame.types";
import { clamp } from "../utils/clamp";
import { mapDragToGoalCoordinates } from "./mapDragToGoalCoordinates";

/**
 * Single source of truth for "where is this shot going?".
 * Both the aim preview (AimGuide reticle) and the actual flight animation
 * consume this helper, so preview and shot are guaranteed to coincide.
 */
export const calculateAimPoint = (drag: DragVector): ShotDestination => {
  const { aim, hasGoalIntent } = mapDragToGoalCoordinates(drag.raw);
  const power = drag.power;

  // Not enough downward intent OR not enough power → ball doesn't reach goal.
  if (!hasGoalIntent || power < POWER.reachThreshold) {
    const reach = Math.max(0.12, power) * 280;
    return {
      position: {
        x: clamp(BALL.start.x + drag.shotDir.x * reach, 18, 382),
        y: clamp(
          BALL.start.y + drag.shotDir.y * reach,
          GOAL_MOUTH.bottom + 36,
          BALL.start.y,
        ),
      },
      power,
      reachesGoal: false,
    };
  }

  return {
    position: aim,
    power,
    reachesGoal: true,
  };
};
