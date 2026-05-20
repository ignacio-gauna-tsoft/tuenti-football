import type { DragVector, ShotDestination } from "../types/scoreGoalGame.types";
import { calculateAimPoint } from "./calculateAimPoint";

/**
 * Backward-compatible alias of `calculateAimPoint`.
 * Kept so existing call-sites (aim guide, commit shot, shot path) all read
 * from the SAME pure function — preview ALWAYS equals actual shot.
 */
export const calculateShotDestination = (drag: DragVector): ShotDestination =>
  calculateAimPoint(drag);
