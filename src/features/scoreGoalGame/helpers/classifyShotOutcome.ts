import {
  GOAL,
  GOAL_MOUTH,
  KEEPER,
  TARGET,
} from "../constants/scoreGoalGame.constants";
import type {
  GoalkeeperState,
  ShotDestination,
  ShotOutcome,
  ShotResult,
  TargetZone,
} from "../types/scoreGoalGame.types";

const POST_MARGIN = 10;
const CROSSBAR_MARGIN = 8;

/**
 * Classifies the shot outcome based on landing position, target zone and keeper.
 * Returns the full ShotResult.
 */
export const classifyShotOutcome = (
  destination: ShotDestination,
  target: TargetZone,
  keeper: GoalkeeperState,
): ShotResult => {
  const { position } = destination;
  const outcome = resolveOutcome(destination, target, keeper);
  return { outcome, destination, keeper, target };

  function resolveOutcome(
    dest: ShotDestination,
    tgt: TargetZone,
    kpr: GoalkeeperState,
  ): ShotOutcome {
    // Shot didn't reach goal plane → miss
    if (!dest.reachesGoal) return "miss";

    const { x, y } = position;

    const insideHorizontal = x >= GOAL_MOUTH.left && x <= GOAL_MOUTH.right;
    const insideVertical = y >= GOAL_MOUTH.top - 4 && y <= GOAL_MOUTH.bottom;

    // Crossbar zone (slightly above goal mouth top)
    const overCrossbar =
      y < GOAL_MOUTH.top &&
      y > GOAL.crossbar - CROSSBAR_MARGIN &&
      insideHorizontal;
    if (overCrossbar) return "crossbar";

    // Post hit (narrow band on outside of posts)
    const onLeftPost =
      Math.abs(x - GOAL.leftPost) < POST_MARGIN &&
      y > GOAL.crossbar &&
      y < GOAL.groundLine;
    const onRightPost =
      Math.abs(x - GOAL.rightPost) < POST_MARGIN &&
      y > GOAL.crossbar &&
      y < GOAL.groundLine;
    if (onLeftPost || onRightPost) return "post";

    // Way off (above or to the sides)
    if (!insideHorizontal || !insideVertical) return "miss";

    // Inside goal — check keeper save
    const keeperDistance = Math.hypot(x - kpr.reach.x, y - kpr.reach.y);
    if (keeperDistance < KEEPER.reachRadius) return "saved";

    // Check perfect goal (target zone)
    const targetDistance = Math.hypot(x - tgt.position.x, y - tgt.position.y);
    if (targetDistance < TARGET.perfectRadius) return "perfectGoal";

    return "goal";
  }
};
