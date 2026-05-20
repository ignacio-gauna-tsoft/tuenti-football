import { GOAL_MOUTH, TARGET } from "../constants/scoreGoalGame.constants";
import type {
  RoundSeed,
  TargetCorner,
  TargetZone,
} from "../types/scoreGoalGame.types";

const buildTarget = (corner: TargetCorner): TargetZone => {
  const y = GOAL_MOUTH.top + TARGET.inset.y;
  const x =
    corner === "topLeft"
      ? GOAL_MOUTH.left + TARGET.inset.x
      : GOAL_MOUTH.right - TARGET.inset.x;
  return { corner, position: { x, y }, radius: TARGET.radius };
};

let counter = 0;

export const createRoundSeed = (previous?: RoundSeed): RoundSeed => {
  counter += 1;
  // Alternate corners with a touch of randomness for variety
  const prevCorner = previous?.target.corner;
  let corner: TargetCorner;
  if (!prevCorner) {
    corner = Math.random() < 0.5 ? "topLeft" : "topRight";
  } else {
    corner =
      Math.random() < 0.7
        ? prevCorner === "topLeft"
          ? "topRight"
          : "topLeft"
        : prevCorner;
  }
  return { id: counter, target: buildTarget(corner) };
};
