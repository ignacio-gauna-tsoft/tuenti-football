import type { DiveDirection } from "../types/scoreGoalGame.types";

export type GoalkeeperVisualState =
  | "idle"
  | "diveLeft"
  | "diveRight"
  | "centerBlock";

/**
 * Maps the keeper's dive decision to one of the three available sprites.
 *  - `arquero1` → idle / center
 *  - `arquero2` → diveLeft  (covers `left` + `topLeft`)
 *  - `arquero3` → diveRight (covers `right` + `topRight`)
 */
export const getGoalkeeperVisualState = (
  dive: DiveDirection | null,
): GoalkeeperVisualState => {
  if (!dive) return "idle";
  switch (dive) {
    case "left":
    case "topLeft":
      return "diveLeft";
    case "right":
    case "topRight":
      return "diveRight";
    case "center":
      return "centerBlock";
    case "stay":
    default:
      return "idle";
  }
};
