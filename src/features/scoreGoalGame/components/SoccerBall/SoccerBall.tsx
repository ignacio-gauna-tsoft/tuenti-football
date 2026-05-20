import { motion } from "framer-motion";
import type { AnimationProps } from "framer-motion";
import type { CSSProperties } from "react";
import { SoccerBallSvg } from "../../assets/svg/SoccerBallSvg";
import {
  BALL,
  BALL_MOTION,
  COLORS,
} from "../../constants/scoreGoalGame.constants";
import type {
  DragVector,
  GamePhase,
  ShotResult,
} from "../../types/scoreGoalGame.types";
import type { ShotPath } from "../../helpers/getShotPath";
import { clamp } from "../../utils/clamp";

interface SoccerBallProps {
  phase: GamePhase;
  drag: DragVector | null;
  shotPath: ShotPath | null;
  result: ShotResult | null;
  onPointerDown: (e: React.PointerEvent) => void;
}

// Quadratic bezier sample for a smooth, near-straight flight curve.
const sampleBezier = (
  start: { x: number; y: number },
  control: { x: number; y: number },
  end: { x: number; y: number },
  t: number,
) => {
  const u = 1 - t;
  return {
    x: u * u * start.x + 2 * u * t * control.x + t * t * end.x,
    y: u * u * start.y + 2 * u * t * control.y + t * t * end.y,
  };
};

export function SoccerBall({
  phase,
  drag,
  shotPath,
  result,
  onPointerDown,
}: SoccerBallProps) {
  const isInteractive = phase === "ready" || phase === "aiming";
  const cursor: CSSProperties["cursor"] =
    phase === "aiming" ? "grabbing" : isInteractive ? "grab" : "default";

  // ----- Resting / aiming state -----
  let x: number = BALL.start.x;
  let y: number = BALL.start.y;
  let scale = 1;
  let rotate = 0;
  let outerAnimate: AnimationProps["animate"] | undefined;
  let outerTransition: AnimationProps["transition"] | undefined;
  let innerAnimate: AnimationProps["animate"] | undefined;
  let innerTransition: AnimationProps["transition"] | undefined;

  if (phase === "aiming" && drag) {
    x = BALL.start.x + drag.raw.x * 0.78;
    y = BALL.start.y + drag.raw.y * 0.78;
    scale = 1 - drag.power * 0.07;
    rotate = clamp(-drag.raw.x * 0.08, -6, 6);
  }

  // ----- Shooting: bezier-sampled keyframes for a near-straight flight -----
  if (phase === "shooting" && shotPath) {
    const samples = [0, 0.18, 0.4, 0.65, 0.85, 1];
    const points = samples.map((t) =>
      sampleBezier(shotPath.start, shotPath.control, shotPath.end, t),
    );

    // Subtle rotation only \u2014 the ball reads as a straight strike, not a spin.
    // Direction of rotation follows horizontal travel so it looks natural.
    const horizDir = shotPath.end.x >= shotPath.start.x ? 1 : -1;
    const totalSpin =
      BALL_MOTION.minRotationDeg +
      (BALL_MOTION.maxRotationDeg - BALL_MOTION.minRotationDeg) *
        Math.min(1, Math.max(0, drag?.power ?? 0.5));
    const spin = horizDir * totalSpin;

    outerAnimate = {
      x: points.map((p) => p.x),
      y: points.map((p) => p.y),
      scale: [
        BALL_MOTION.startScale,
        BALL_MOTION.startScale * 0.94,
        BALL_MOTION.startScale * 0.82,
        BALL_MOTION.startScale * 0.7,
        BALL_MOTION.startScale * 0.58,
        BALL_MOTION.endScale,
      ],
      rotate: [0, spin * 0.25, spin * 0.55, spin * 0.78, spin * 0.92, spin],
    };
    outerTransition = {
      duration: shotPath.durationMs / 1000,
      // Snappy launch -> straight glide -> soft arrival
      ease: [0.22, 0.02, 0.18, 1],
      times: samples,
    };

    // Squash/stretch beat on release only \u2014 no continuous rotation.
    innerAnimate = {
      scaleX: [1.16, 0.96, 1, 1],
      scaleY: [0.84, 1.04, 1, 1],
    };
    innerTransition = {
      duration: Math.min(0.32, shotPath.durationMs / 1000),
      times: [0, 0.35, 0.7, 1],
      ease: "easeOut",
    };
  }

  // ----- After impact -----
  if ((phase === "resolving" || phase === "result") && result) {
    x = result.destination.position.x;
    y = result.destination.position.y;
    scale = BALL_MOTION.endScale;
    // Lock final rotation to what the flight reached \u2014 avoid extra spin.
    const horizDir = result.destination.position.x >= BALL.start.x ? 1 : -1;
    rotate = horizDir * BALL_MOTION.maxRotationDeg;

    if (result.outcome === "saved") {
      x = result.keeper.reach.x + 4;
      y = result.keeper.reach.y + 4;
    } else if (result.outcome === "post") {
      const side = result.destination.position.x > 200 ? 1 : -1;
      x = result.destination.position.x + side * 26;
      y = result.destination.position.y + 18;
    } else if (result.outcome === "crossbar") {
      y = result.destination.position.y - 22;
    }
  }

  // Ground shadow follows the projected X path while the ball is in flight.
  const isFlying =
    phase === "shooting" || phase === "resolving" || phase === "result";

  return (
    <g>
      {/* Motion trail: appears during flight as a fading streak */}
      {phase === "shooting" && shotPath && (
        <>
          <motion.path
            d={`M ${shotPath.start.x} ${shotPath.start.y} Q ${shotPath.control.x} ${shotPath.control.y} ${shotPath.end.x} ${shotPath.end.y}`}
            stroke={COLORS.white}
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 0.85, 1],
              opacity: [0, 0.55, 0],
            }}
            transition={{
              duration: shotPath.durationMs / 1000,
              ease: "easeOut",
              times: [0, 0.55, 1],
            }}
            style={{ filter: "blur(3px)" }}
          />
          <motion.path
            d={`M ${shotPath.start.x} ${shotPath.start.y} Q ${shotPath.control.x} ${shotPath.control.y} ${shotPath.end.x} ${shotPath.end.y}`}
            stroke={COLORS.cyan}
            strokeWidth={1.6}
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: shotPath.durationMs / 1000,
              ease: "easeOut",
              times: [0, 0.6, 1],
            }}
          />
        </>
      )}

      {/* Ground shadow */}
      <motion.ellipse
        animate={{
          cx:
            phase === "shooting" && shotPath
              ? [
                  shotPath.start.x,
                  (shotPath.start.x + shotPath.end.x) / 2,
                  shotPath.end.x,
                ]
              : x,
          cy: BALL.start.y + 24,
          opacity: isFlying ? [0.45, 0.18, 0.08] : 0.5,
          rx: isFlying
            ? [
                BALL.shadowRadiusX,
                BALL.shadowRadiusX * 0.7,
                BALL.shadowRadiusX * 0.4,
              ]
            : BALL.shadowRadiusX * scale,
          ry: isFlying
            ? [
                BALL.shadowRadiusY,
                BALL.shadowRadiusY * 0.6,
                BALL.shadowRadiusY * 0.3,
              ]
            : BALL.shadowRadiusY * scale,
        }}
        transition={
          phase === "shooting" && shotPath
            ? { duration: shotPath.durationMs / 1000, ease: "easeOut" }
            : { duration: 0.2 }
        }
        fill="#000"
        style={{ filter: "blur(2px)" }}
      />

      {/* Glow spot under the ball when interactive — invites touch */}
      {(phase === "ready" || phase === "aiming") && (
        <motion.circle
          cx={BALL.start.x}
          cy={BALL.start.y + 4}
          r={32}
          fill={COLORS.cyan}
          opacity={0.18}
          animate={{ scale: [1, 1.18, 1], opacity: [0.16, 0.3, 0.16] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            transformOrigin: `${BALL.start.x}px ${BALL.start.y + 4}px`,
            filter: "blur(8px)",
          }}
          pointerEvents="none"
        />
      )}

      {/* Outer motion group: travels through the scene */}
      <motion.g
        onPointerDown={onPointerDown}
        style={{
          cursor,
          touchAction: "none",
          transformBox: "fill-box",
          transformOrigin: "center",
        }}
        initial={false}
        animate={
          outerAnimate ?? {
            x,
            y,
            scale,
            rotate,
          }
        }
        transition={
          outerTransition ??
          (phase === "aiming"
            ? { type: "spring", stiffness: 700, damping: 35, mass: 0.4 }
            : phase === "resolving" || phase === "result"
              ? { duration: 0.18, ease: "easeOut" }
              : { type: "spring", stiffness: 240, damping: 20 })
        }
      >
        {/* Inner squash/stretch group */}
        <motion.g
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
          }}
          initial={false}
          animate={
            innerAnimate ??
            (phase === "ready"
              ? { y: [0, -2.5, 0], scaleX: 1, scaleY: 1 }
              : { scaleX: 1, scaleY: 1, y: 0 })
          }
          transition={
            innerTransition ??
            (phase === "ready"
              ? {
                  y: {
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }
              : { duration: 0.15 })
          }
        >
          {/* Generous invisible hit area — easy touch on mobile */}
          <circle
            cx="0"
            cy="0"
            r={BALL.radius * 2.6}
            fill="transparent"
            stroke="transparent"
          />
          <SoccerBallSvg radius={BALL.radius} />
        </motion.g>
      </motion.g>
    </g>
  );
}
