/**
 * All scene coordinates live in a 400x800 SVG viewBox so they remain
 * resolution-independent. The "phone stage" container scales the viewBox
 * to fit any device while preserving the vertical composition.
 */
export const VIEWPORT = {
  width: 400,
  height: 800,
} as const;

export const BALL = {
  start: { x: 200, y: 632 },
  radius: 18,
  shadowRadiusX: 22,
  shadowRadiusY: 6,
} as const;

export const GOAL = {
  /** outer goal frame */
  leftPost: 70,
  rightPost: 330,
  crossbar: 158,
  groundLine: 302,
  postThickness: 9,
  /** y plane where shot resolution happens */
  resolveY: 230,
} as const;

export const GOAL_MOUTH = {
  left: GOAL.leftPost + GOAL.postThickness,
  right: GOAL.rightPost - GOAL.postThickness,
  top: GOAL.crossbar + GOAL.postThickness,
  bottom: GOAL.groundLine,
} as const;

export const TARGET = {
  radius: 26,
  /** offset from inner corner */
  inset: { x: 34, y: 28 },
  perfectRadius: 36,
} as const;

export const KEEPER = {
  basePosition: { x: 200, y: 268 },
  reachRadius: 62,
  /**
   * Lateral dive offsets — calibrated so the keeper visibly reaches each
   * post when diving. GOAL_MOUTH spans x=79..321 (center=200, halfWidth=121),
   * so ±108..±120 puts the keeper convincingly close to the posts.
   */
  diveOffsets: {
    left: { x: -108, y: 10 },
    right: { x: 108, y: 10 },
    topLeft: { x: -118, y: -36 },
    topRight: { x: 118, y: -36 },
    center: { x: 0, y: -12 },
    stay: { x: 0, y: 0 },
  },
} as const;

/**
 * Tunable motion parameters for the Goalkeeper sprite. Kept separate from
 * KEEPER (which is geometry/save-radius) so visuals can be tweaked freely.
 */
export const GOALKEEPER_MOTION = {
  /** absolute X positions in scene coords for each visual state */
  idleX: 200,
  leftX: 200 - 108,
  rightX: 200 + 108,
  /** how long the dive translation takes (ms) */
  diveDurationMs: 300,
  /** how long it takes to return to idle (ms) */
  returnDurationMs: 360,
  /** sprite drawing box (PNG) */
  spriteWidth: 120,
  spriteHeight: 150,
  /** vertical offset of the sprite center relative to KEEPER.basePosition.y */
  spriteYOffset: -18,
} as const;

/**
 * Tunable motion parameters for the soccer ball. Rotation is intentionally
 * kept very low so the shot reads as a clean, straight strike rather than a
 * cartoon spin.
 */
export const BALL_MOTION = {
  /** rotation range across the entire flight (degrees) */
  minRotationDeg: 0,
  maxRotationDeg: 35,
  /** scale at the start of the flight */
  startScale: 1,
  /** scale at the end of the flight — perspective depth */
  endScale: 0.48,
  /** how much the trajectory arcs upward at the midpoint (px) */
  arcLiftMin: 18,
  arcLiftMax: 52,
} as const;

export const SHOT = {
  /** minimum raw drag in viewport units to count as a valid shot */
  minDragMagnitude: 22,
  /** drag magnitude that maps to full power */
  maxDragMagnitude: 200,
  /** maximum drag that the ball will actually visualize (clamped) */
  maxDragVisual: 210,
  /** if shot has less than this upward component (normalized y), it's a weak shot */
  minUpwardY: 0.18,
  /** keeper save probability bonus when keeper guesses correctly */
  keeperGuessChance: 0.3,
} as const;

export const POWER = {
  min: 0.22,
  max: 1.0,
  /** below this power the shot won't reach the goal */
  reachThreshold: 0.26,
} as const;

/**
 * Aiming model — converts raw drag into a target point inside (or near) the goal.
 * Horizontal/vertical sensitivities are independent so the X and Y axes can be
 * calibrated separately to feel natural.
 */
export const AIM = {
  /** horizontal sensitivity multiplier: 1 = full sideways drag lands at goal post */
  AIM_HORIZONTAL_SENSITIVITY: 1.4,
  /** vertical sensitivity multiplier: 1 = full downward drag lands at crossbar */
  AIM_VERTICAL_SENSITIVITY: 1.18,
  /** minimum downward drag (raw px) to consider the shot is going to the goal */
  minDownwardDrag: 16,
  /** how many extra px past the inner post a fully-sideways aim should land (miss zone) */
  horizontalMissMargin: 44,
  /** highest Y the aim can reach (just above crossbar, allows crossbar hits) */
  highAimY: GOAL.crossbar - 6,
  /** lowest Y the aim resolves to (slightly above ground line) */
  lowAimY: GOAL_MOUTH.bottom - 14,
  /** how much aim can overshoot vertically (above crossbar, for hitting the bar / over) */
  verticalOvershoot: 0.18,
} as const;

export const TIMINGS = {
  shotDurationMs: 680,
  /** small anticipation hold before the ball actually flies */
  anticipationMs: 90,
  /** beat between ball reaching destination and result classification visual */
  impactBeatMs: 110,
  /** beat between impact beat and result overlay */
  resultDelayMs: 520,
  introDelayMs: 240,
  /** keeper begins reacting after this much of the flight has passed (0..1) */
  keeperReactAt: 0.18,
} as const;

export const COLORS = {
  primary: "#5b2bd9",
  magenta: "#ff3df2",
  cyan: "#29e7ff",
  turquoise: "#00ffd5",
  lime: "#c8ff3d",
  gold: "#ffd24a",
  white: "#f7faff",
  grass: "#178f56",
  grassDeep: "#0c4f30",
  argLight: "#9ad7ff",
} as const;
