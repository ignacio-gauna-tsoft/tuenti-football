import { BALL, BALL_MOTION } from "../constants/scoreGoalGame.constants";
import type { ShotDestination, Vec2 } from "../types/scoreGoalGame.types";
import { lerp } from "../utils/lerp";

export interface ShotPath {
  start: Vec2;
  end: Vec2;
  /** middle control point used for the visual arc */
  control: Vec2;
  /** total flight duration in ms */
  durationMs: number;
  /** how high the arc lifts in the middle (positive = lifted) */
  arcLift: number;
}

/**
 * Builds the trajectory waypoints used by the ball animation.
 * The arc is INTENTIONALLY FLAT — the ball should travel almost in a
 * straight line toward the aim point, so the user feels the shot goes
 * exactly where they pointed.
 */
export const getShotPath = (destination: ShotDestination): ShotPath => {
  const start = BALL.start;
  const end = destination.position;
  const power = Math.max(0.15, destination.power);

  // Mid X very close to the geometric midpoint — keeps the line straight.
  const midX = lerp(start.x, end.x, 0.5);

  // Tiny lift just so the ball doesn't look glued to the ground.
  const arcLift = lerp(BALL_MOTION.arcLiftMax, BALL_MOTION.arcLiftMin, power);
  const midY = lerp(start.y, end.y, 0.5) - arcLift;
  const control: Vec2 = { x: midX, y: midY };

  // Duration: stronger = faster. Distance has a small influence.
  const distance = Math.hypot(end.x - start.x, end.y - start.y);
  const base = lerp(720, 380, power);
  const distanceFactor = 0.9 + (distance / 600) * 0.2;
  const durationMs = Math.max(360, Math.round(base * distanceFactor));

  return { start, end, control, durationMs, arcLift };
};
