import { KEEPER, SHOT } from "../constants/scoreGoalGame.constants";
import type {
  DiveDirection,
  GoalkeeperState,
  ShotDestination,
  TargetZone,
  Vec2,
} from "../types/scoreGoalGame.types";
import { weightedRandom } from "../utils/random";

/**
 * Picks a dive direction for the keeper. With probability SHOT.keeperGuessChance,
 * the keeper guesses near the actual shot destination. Otherwise picks randomly
 * with a slight bias toward where the user typically aims.
 */
export const determineGoalkeeperDive = (
  destination: ShotDestination,
  target: TargetZone,
): GoalkeeperState => {
  const dive = pickDive(destination, target);
  const offset = KEEPER.diveOffsets[dive];
  const reach: Vec2 = {
    x: KEEPER.basePosition.x + offset.x,
    y: KEEPER.basePosition.y + offset.y,
  };
  return { dive, reach };
};

const pickDive = (
  destination: ShotDestination,
  target: TargetZone,
): DiveDirection => {
  // Guess shot — keeper reads the play
  if (Math.random() < SHOT.keeperGuessChance && destination.reachesGoal) {
    return diveTowardPoint(destination.position);
  }

  // Random dive with a soft bias against the perfect-target corner
  const oppositeOfTarget: DiveDirection =
    target.corner === "topLeft" ? "right" : "left";
  return weightedRandom<DiveDirection>([
    { value: "left", weight: 3 },
    { value: "right", weight: 3 },
    { value: "topLeft", weight: 2 },
    { value: "topRight", weight: 2 },
    { value: "center", weight: 2 },
    { value: "stay", weight: 1 },
    { value: oppositeOfTarget, weight: 1.2 },
  ]);
};

const diveTowardPoint = (p: Vec2): DiveDirection => {
  const isHigh = p.y < 220;
  if (p.x < 160) return isHigh ? "topLeft" : "left";
  if (p.x > 240) return isHigh ? "topRight" : "right";
  return "center";
};
