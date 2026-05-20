import { useCallback, useEffect, useRef } from "react";
import styles from "./ScoreGoalGame.module.css";
import { useScoreGoalGame } from "../../hooks/useScoreGoalGame";
import { useShotGesture } from "../../hooks/useShotGesture";
import { GameViewport } from "../GameViewport/GameViewport";
import { GameHud } from "../GameHud/GameHud";
import { StartOverlay } from "../StartOverlay/StartOverlay";
import { ResultOverlay } from "../ResultOverlay/ResultOverlay";
import { ShotInstruction } from "../ShotInstruction/ShotInstruction";
import type { DragVector } from "../../types/scoreGoalGame.types";

export function ScoreGoalGame() {
  const svgRef = useRef<SVGSVGElement>(null);
  const game = useScoreGoalGame();

  const enabled = game.phase === "ready" || game.phase === "aiming";

  const handleRelease = useCallback(
    (drag: DragVector | null) => game.commitShot(drag),
    [game],
  );

  const { drag, onPointerDown } = useShotGesture({
    svgRef,
    enabled,
    onRelease: handleRelease,
  });

  // Transition ready → aiming when the user starts dragging.
  useEffect(() => {
    if (drag && game.phase === "ready") {
      game.beginAiming();
    }
  }, [drag, game]);

  return (
    <div className={styles.root}>
      <GameViewport
        svgRef={svgRef}
        phase={game.phase}
        target={game.round.target}
        drag={drag}
        shotPath={game.shotPath}
        result={game.result}
        keeperDive={game.keeperDive}
        onBallPointerDown={onPointerDown}
      />

      <GameHud
        phase={game.phase}
        goalsScored={game.goalsScored}
        attempts={game.attempts}
      />

      <ShotInstruction phase={game.phase} />

      <StartOverlay visible={game.phase === "intro"} onStart={game.start} />

      <ResultOverlay
        visible={game.phase === "result"}
        outcome={game.result?.outcome ?? null}
        onReplay={game.resetRound}
        onExit={game.exitToIntro}
      />
    </div>
  );
}
