import type { Ref } from "react";
import { motion } from "framer-motion";
import { VIEWPORT } from "../../constants/scoreGoalGame.constants";
import { StadiumBackgroundSvg } from "../../assets/svg/StadiumBackgroundSvg";
import { SoccerField } from "../SoccerField/SoccerField";
import { Goal } from "../Goal/Goal";
import { GoalNet } from "../GoalNet/GoalNet";

import { PowerMeter } from "../PowerMeter/PowerMeter";
import { TargetZoneMarker } from "../TargetZone/TargetZone";
import { CrowdLights } from "../CrowdLights/CrowdLights";
import { ImpactEffects } from "../ImpactEffects/ImpactEffects";
import { ConfettiBurst } from "../ConfettiBurst/ConfettiBurst";
import { calculateAimPoint } from "../../helpers/calculateAimPoint";
import type {
  DragVector,
  GamePhase,
  GoalkeeperState,
  ShotResult,
  TargetZone,
} from "../../types/scoreGoalGame.types";
import type { ShotPath } from "../../helpers/getShotPath";
import { Goalkeeper } from "../Goalkeeper/Goalkeeper";
import { SoccerBall } from "../SoccerBall/SoccerBall";
import { AimGuide } from "../AimGuide/AimGuide";

interface GameViewportProps {
  svgRef: Ref<SVGSVGElement>;
  phase: GamePhase;
  target: TargetZone;
  drag: DragVector | null;
  shotPath: ShotPath | null;
  result: ShotResult | null;
  keeperDive: GoalkeeperState | null;
  onBallPointerDown: (e: React.PointerEvent) => void;
}

export function GameViewport({
  svgRef,
  phase,
  target,
  drag,
  shotPath,
  result,
  keeperDive,
  onBallPointerDown,
}: GameViewportProps) {
  const isAiming = phase === "aiming";
  const showTarget = phase !== "intro";

  // Highlight target when projected aim is actually near the target zone.
  const targetHighlighted = (() => {
    if (!isAiming || !drag) return false;
    const aim = calculateAimPoint(drag);
    if (!aim.reachesGoal) return false;
    const dx = aim.position.x - target.position.x;
    const dy = aim.position.y - target.position.y;
    return Math.hypot(dx, dy) < target.radius * 1.05;
  })();

  const showImpact = phase === "resolving" || phase === "result";
  const confettiActive =
    (phase === "resolving" || phase === "result") &&
    (result?.outcome === "goal" || result?.outcome === "perfectGoal");

  // Camera reactions: punch zoom on perfect goal, light shake on goal/post.
  const cameraAnim = (() => {
    if (phase !== "resolving" && phase !== "result")
      return { x: 0, y: 0, scale: 1 };
    const o = result?.outcome;
    if (o === "perfectGoal") {
      return {
        scale: [1, 1.028, 0.998, 1],
        x: [0, -3, 3, -2, 1, 0],
        y: [0, 2, -2, 1, -1, 0],
      };
    }
    if (o === "goal") return { scale: [1, 1.015, 1], x: 0, y: 0 };
    if (o === "post" || o === "crossbar")
      return { x: [0, -2, 2, -1, 0], y: 0, scale: 1 };
    return { x: 0, y: 0, scale: 1 };
  })();

  const diveForKeeper = keeperDive?.dive ?? result?.keeper.dive ?? null;

  return (
    <motion.svg
      ref={svgRef}
      viewBox={`0 0 ${VIEWPORT.width} ${VIEWPORT.height}`}
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      style={{ display: "block", touchAction: "none", userSelect: "none" }}
      animate={cameraAnim}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <StadiumBackgroundSvg />
      <CrowdLights />
      <SoccerField />
      <Goal />
      <GoalNet outcome={result?.outcome ?? null} active={showImpact} />
      <TargetZoneMarker
        target={target}
        highlighted={!!targetHighlighted}
        visible={showTarget}
      />
      <Goalkeeper phase={phase} dive={diveForKeeper} />
      <ImpactEffects result={result} visible={showImpact} />
      <AimGuide drag={isAiming ? drag : null} target={target} />
      <PowerMeter drag={isAiming ? drag : null} />
      <SoccerBall
        phase={phase}
        drag={drag}
        shotPath={shotPath}
        result={result}
        onPointerDown={onBallPointerDown}
      />
      <ConfettiBurst
        active={confettiActive}
        origin={result ? result.destination.position : undefined}
        intensity={result?.outcome === "perfectGoal" ? "perfect" : "normal"}
      />
    </motion.svg>
  );
}
