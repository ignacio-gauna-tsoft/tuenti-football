import { motion } from "framer-motion";
import { useMemo } from "react";
import { BALL, COLORS, POWER } from "../../constants/scoreGoalGame.constants";
import { calculateAimPoint } from "../../helpers/calculateAimPoint";
import { clampAimPointToGoalBounds } from "../../helpers/clampAimPointToGoalBounds";
import type { DragVector, TargetZone } from "../../types/scoreGoalGame.types";

interface AimGuideProps {
  drag: DragVector | null;
  target: TargetZone;
}

export function AimGuide({ drag, target }: AimGuideProps) {
  const projected = useMemo(() => {
    if (!drag) return null;
    return calculateAimPoint(drag);
  }, [drag]);

  if (!drag || !projected) return null;

  const power = drag.power;
  const tooWeak = power < POWER.reachThreshold;

  const aim = clampAimPointToGoalBounds(projected.position, 20);
  const targetDist = Math.hypot(
    aim.x - target.position.x,
    aim.y - target.position.y,
  );
  const onTarget = projected.reachesGoal && targetDist < target.radius * 1.05;

  const color = !projected.reachesGoal
    ? COLORS.magenta
    : onTarget
      ? COLORS.lime
      : COLORS.cyan;

  // Trajectory arc: nearly straight — just a hint of lift so it reads as a
  // shot rather than a flat line. Must match getShotPath visual feel.
  const midX = (BALL.start.x + aim.x) / 2;
  const arcLift = 18 + power * 30;
  const midY = (BALL.start.y + aim.y) / 2 - arcLift;
  const path = `M ${BALL.start.x} ${BALL.start.y} Q ${midX} ${midY} ${aim.x} ${aim.y}`;

  const reticleR = onTarget ? 18 : 12;

  return (
    <g pointerEvents="none">
      {/* Trajectory glow */}
      <motion.path
        d={path}
        stroke={color}
        strokeWidth={6}
        strokeOpacity={tooWeak ? 0.12 : 0.28}
        fill="none"
        strokeLinecap="round"
        style={{ filter: "blur(2.5px)" }}
      />

      {/* Dashed trajectory */}
      <motion.path
        d={path}
        stroke={color}
        strokeWidth={tooWeak ? 1.8 : 2.6}
        strokeOpacity={tooWeak ? 0.55 : 0.95}
        fill="none"
        strokeDasharray="5 8"
        strokeLinecap="round"
        animate={{ strokeDashoffset: [0, -26] }}
        transition={{ duration: 0.55, repeat: Infinity, ease: "linear" }}
      />

      {/* Reticle on landing */}
      {projected.reachesGoal && (
        <g>
          {/* Outer rotating ring */}
          <motion.g
            style={{ transformOrigin: `${aim.x}px ${aim.y}px` }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx={aim.x}
              cy={aim.y}
              r={reticleR + 6}
              fill="none"
              stroke={color}
              strokeWidth={1.4}
              strokeDasharray="4 4"
              opacity={0.7}
            />
          </motion.g>

          {/* Pulsing core */}
          <motion.g
            style={{ transformOrigin: `${aim.x}px ${aim.y}px` }}
            animate={{ scale: onTarget ? [1, 1.25, 1] : [1, 1.12, 1] }}
            transition={{
              duration: onTarget ? 0.55 : 0.95,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <circle
              cx={aim.x}
              cy={aim.y}
              r={reticleR}
              fill="none"
              stroke={color}
              strokeWidth={2.2}
              opacity={0.95}
            />
            {/* Crosshair */}
            <line
              x1={aim.x - reticleR - 4}
              x2={aim.x - 2}
              y1={aim.y}
              y2={aim.y}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <line
              x1={aim.x + 2}
              x2={aim.x + reticleR + 4}
              y1={aim.y}
              y2={aim.y}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <line
              x1={aim.x}
              x2={aim.x}
              y1={aim.y - reticleR - 4}
              y2={aim.y - 2}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <line
              x1={aim.x}
              x2={aim.x}
              y1={aim.y + 2}
              y2={aim.y + reticleR + 4}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <circle cx={aim.x} cy={aim.y} r={2.6} fill={color} />
          </motion.g>

          {/* Halo when locked on target */}
          {onTarget && (
            <motion.circle
              cx={aim.x}
              cy={aim.y}
              r={reticleR + 4}
              fill={COLORS.lime}
              opacity={0.18}
              animate={{ scale: [1, 1.6, 1], opacity: [0.25, 0, 0.25] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeOut" }}
              style={{
                transformOrigin: `${aim.x}px ${aim.y}px`,
                filter: "blur(4px)",
              }}
            />
          )}
        </g>
      )}

      {/* Origin pulse around ball */}
      <motion.circle
        cx={BALL.start.x}
        cy={BALL.start.y + 4}
        r={28}
        fill="none"
        stroke={color}
        strokeOpacity={0.35}
        strokeWidth={1.5}
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
        style={{ transformOrigin: `${BALL.start.x}px ${BALL.start.y + 4}px` }}
      />

      {/* Bottom hint when too weak or no goal intent */}
      {tooWeak && (
        <text
          x={BALL.start.x}
          y={BALL.start.y + 60}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.magenta}
          opacity="0.9"
          letterSpacing="2"
        >
          MÁS FUERZA
        </text>
      )}
      {!projected.reachesGoal && !tooWeak && (
        <text
          x={BALL.start.x}
          y={BALL.start.y + 60}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={COLORS.magenta}
          opacity="0.9"
          letterSpacing="2"
        >
          ARRASTRÁ HACIA ABAJO
        </text>
      )}
    </g>
  );
}
