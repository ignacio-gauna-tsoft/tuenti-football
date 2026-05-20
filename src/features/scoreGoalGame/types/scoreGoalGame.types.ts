export type GamePhase =
  | "intro"
  | "ready"
  | "aiming"
  | "shooting"
  | "resolving"
  | "result";

export type ShotOutcome =
  | "perfectGoal"
  | "goal"
  | "saved"
  | "post"
  | "crossbar"
  | "miss";

export type TargetCorner = "topLeft" | "topRight";

export type DiveDirection =
  | "left"
  | "right"
  | "topLeft"
  | "topRight"
  | "center"
  | "stay";

export interface Vec2 {
  x: number;
  y: number;
}

export interface DragVector {
  /** raw delta in viewport coordinates (start - current is encoded as positive y when dragging down) */
  raw: Vec2;
  /** normalized unit vector representing the SHOT direction (opposite of drag) */
  shotDir: Vec2;
  /** drag magnitude in viewport units */
  magnitude: number;
  /** 0..1 power */
  power: number;
}

export interface TargetZone {
  corner: TargetCorner;
  position: Vec2;
  radius: number;
}

export interface ShotDestination {
  /** position where the ball ends in the goal plane */
  position: Vec2;
  /** projected power that actually reaches the goal (0..1) */
  power: number;
  /** whether shot has enough upward energy to reach the goal */
  reachesGoal: boolean;
}

export interface GoalkeeperState {
  dive: DiveDirection;
  /** position of the keeper's "hand" reaching for the ball */
  reach: Vec2;
}

export interface ShotResult {
  outcome: ShotOutcome;
  destination: ShotDestination;
  keeper: GoalkeeperState;
  target: TargetZone;
}

export interface RoundSeed {
  id: number;
  target: TargetZone;
}
