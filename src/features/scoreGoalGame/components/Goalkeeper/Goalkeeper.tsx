import { motion } from "framer-motion";
import arquero1Url from "../../assets/goalkeeper/arquero1.png";
import arquero2Url from "../../assets/goalkeeper/arquero2.png";
import arquero3Url from "../../assets/goalkeeper/arquero3.png";
import {
  GOALKEEPER_MOTION,
  KEEPER,
} from "../../constants/scoreGoalGame.constants";
import { getGoalkeeperVisualState } from "../../helpers/getGoalkeeperVisualState";
import type { DiveDirection, GamePhase } from "../../types/scoreGoalGame.types";

interface GoalkeeperProps {
  phase: GamePhase;
  dive: DiveDirection | null;
}

const SPRITE_BY_STATE = {
  idle: arquero1Url,
  centerBlock: arquero1Url,
  diveLeft: arquero2Url,
  diveRight: arquero3Url,
} as const;

const {
  idleX,
  leftX,
  rightX,
  diveDurationMs,
  returnDurationMs,
  spriteWidth,
  spriteHeight,
  spriteYOffset,
} = GOALKEEPER_MOTION;

/**
 * Renders the keeper as a PNG sprite anchored at KEEPER.basePosition.
 * Sprites:
 *   - arquero1 → idle / center
 *   - arquero2 → dive left  (also used for topLeft)
 *   - arquero3 → dive right (also used for topRight)
 *
 * The sprite TRANSLATES significantly toward the corresponding post on a
 * dive so the save attempt visibly covers the goal. Additional tilt + Y
 * adjustment is layered on for the high-dive (topLeft / topRight) cases.
 */
export function Goalkeeper({ phase, dive }: GoalkeeperProps) {
  const isDivePhase =
    phase === "shooting" || phase === "resolving" || phase === "result";
  const isAnticipating = phase === "aiming";

  const activeDive = isDivePhase ? dive : null;
  const visualState = getGoalkeeperVisualState(activeDive);
  const sprite = SPRITE_BY_STATE[visualState];

  // Lateral target: pure horizontal position picked by visual state.
  const targetX = (() => {
    if (visualState === "diveLeft") return leftX;
    if (visualState === "diveRight") return rightX;
    return idleX;
  })();

  // High dives lift the keeper a bit; low dives drop slightly.
  const isHighDive = activeDive === "topLeft" || activeDive === "topRight";
  const isLowDive = activeDive === "left" || activeDive === "right";

  const targetY =
    KEEPER.basePosition.y +
    spriteYOffset +
    (isHighDive ? -32 : isLowDive ? 6 : 0);

  // Slight tilt that reads as "throwing the body"
  const tilt = (() => {
    if (visualState === "diveLeft") return isHighDive ? -22 : -14;
    if (visualState === "diveRight") return isHighDive ? 22 : 14;
    return 0;
  })();

  // Anticipation: keeper sinks a hair and crouches when the user is aiming.
  const crouchY = isAnticipating ? 4 : 0;
  const scaleY = isAnticipating ? 0.97 : 1;

  // Slight scale punch on dive arrival
  const diveScale = visualState !== "idle" && isDivePhase ? 1.04 : 1;

  const durationMs = isDivePhase ? diveDurationMs : returnDurationMs;

  // Sprite is drawn so its center is at (targetX, targetY)
  const drawX = -spriteWidth / 2;
  const drawY = -spriteHeight / 2;

  return (
    <motion.g
      initial={false}
      animate={{
        x: targetX,
        y: targetY + crouchY,
        rotate: tilt,
        scaleX: diveScale,
        scaleY: scaleY * diveScale,
      }}
      transition={
        isDivePhase
          ? {
              type: "spring",
              stiffness: 320,
              damping: 22,
              mass: 0.6,
              restDelta: 0.5,
              duration: durationMs / 1000,
            }
          : {
              type: "spring",
              stiffness: 160,
              damping: 20,
              mass: 0.7,
            }
      }
      style={{
        transformBox: "fill-box",
        // Rotate/scale around the sprite's anchor (translation point)
        transformOrigin: "0px 0px",
      }}
    >
      {/* Soft ground shadow to ground the sprite */}
      <motion.ellipse
        cx={0}
        cy={spriteHeight / 2 - 4}
        rx={28}
        ry={5}
        fill="#000"
        opacity={0.32}
        animate={{
          rx: isDivePhase && visualState !== "idle" ? 36 : 28,
          opacity: isDivePhase && visualState !== "idle" ? 0.22 : 0.32,
        }}
        transition={{ duration: durationMs / 1000 }}
        style={{ filter: "blur(2.5px)" }}
      />

      <image
        href={sprite}
        x={drawX}
        y={drawY}
        width={spriteWidth}
        height={spriteHeight}
        preserveAspectRatio="xMidYMax meet"
        style={{ imageRendering: "auto" }}
      />
    </motion.g>
  );
}
