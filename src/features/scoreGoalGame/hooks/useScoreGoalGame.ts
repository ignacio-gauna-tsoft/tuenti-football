import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TIMINGS } from "../constants/scoreGoalGame.constants";
import { calculateShotDestination } from "../helpers/calculateShotDestination";
import { classifyShotOutcome } from "../helpers/classifyShotOutcome";
import { createRoundSeed } from "../helpers/createRoundSeed";
import { determineGoalkeeperDive } from "../helpers/determineGoalkeeperDive";
import { getShotPath, type ShotPath } from "../helpers/getShotPath";
import type {
  DragVector,
  GamePhase,
  GoalkeeperState,
  RoundSeed,
  ShotResult,
} from "../types/scoreGoalGame.types";

interface UseScoreGoalGameReturn {
  phase: GamePhase;
  round: RoundSeed;
  result: ShotResult | null;
  /** keeper dive decided at shot-commit time so the keeper reacts DURING the flight */
  keeperDive: GoalkeeperState | null;
  goalsScored: number;
  attempts: number;
  start: () => void;
  beginAiming: () => void;
  commitShot: (drag: DragVector | null) => void;
  resetRound: () => void;
  exitToIntro: () => void;
  shotPath: ShotPath | null;
}

export const useScoreGoalGame = (): UseScoreGoalGameReturn => {
  const [phase, setPhase] = useState<GamePhase>("intro");
  const [round, setRound] = useState<RoundSeed>(() => createRoundSeed());
  const [result, setResult] = useState<ShotResult | null>(null);
  const [keeperDive, setKeeperDive] = useState<GoalkeeperState | null>(null);
  const [shotPath, setShotPath] = useState<ShotPath | null>(null);
  const [goalsScored, setGoalsScored] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const timeouts = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timeouts.current.forEach((id) => window.clearTimeout(id));
    timeouts.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const resetEphemeral = useCallback(() => {
    clearTimers();
    setResult(null);
    setKeeperDive(null);
    setShotPath(null);
  }, [clearTimers]);

  const start = useCallback(() => {
    resetEphemeral();
    setPhase("ready");
  }, [resetEphemeral]);

  const beginAiming = useCallback(() => {
    setPhase((p) => (p === "ready" ? "aiming" : p));
  }, []);

  const commitShot = useCallback(
    (drag: DragVector | null) => {
      if (!drag) {
        setPhase("ready");
        return;
      }
      const destination = calculateShotDestination(drag);
      const keeper = determineGoalkeeperDive(destination, round.target);
      const shotResult = classifyShotOutcome(destination, round.target, keeper);
      const path = getShotPath(destination);

      // Commit the SHOT immediately: path + keeper decision become visible now.
      // The keeper starts diving during the flight (after a small reaction delay)
      // and the OUTCOME classification is revealed at impact.
      setShotPath(path);
      setKeeperDive(keeper);
      setPhase("shooting");
      setAttempts((a) => a + 1);

      const reactTime = path.durationMs * TIMINGS.keeperReactAt;
      const impactTime = path.durationMs + TIMINGS.impactBeatMs;
      const resultTime = impactTime + TIMINGS.resultDelayMs;

      // Keeper "ramps" the decision a bit after the user releases — just sets
      // the dive state again so motion springs animate from idle to dive.
      // (We already set it above; this is a no-op safety net for re-renders.)
      const tReact = window.setTimeout(() => {
        setKeeperDive((k) => k ?? keeper);
      }, reactTime);

      const tImpact = window.setTimeout(() => {
        setResult(shotResult);
        setPhase("resolving");
        if (
          shotResult.outcome === "perfectGoal" ||
          shotResult.outcome === "goal"
        ) {
          setGoalsScored((g) => g + 1);
        }
      }, impactTime);

      const tResult = window.setTimeout(() => {
        setPhase("result");
      }, resultTime);

      timeouts.current.push(tReact, tImpact, tResult);
    },
    [round.target],
  );

  const resetRound = useCallback(() => {
    resetEphemeral();
    setRound((prev) => createRoundSeed(prev));
    setPhase("ready");
  }, [resetEphemeral]);

  const exitToIntro = useCallback(() => {
    resetEphemeral();
    setGoalsScored(0);
    setAttempts(0);
    setRound((prev) => createRoundSeed(prev));
    setPhase("intro");
  }, [resetEphemeral]);

  return useMemo(
    () => ({
      phase,
      round,
      result,
      keeperDive,
      goalsScored,
      attempts,
      start,
      beginAiming,
      commitShot,
      resetRound,
      exitToIntro,
      shotPath,
    }),
    [
      phase,
      round,
      result,
      keeperDive,
      goalsScored,
      attempts,
      start,
      beginAiming,
      commitShot,
      resetRound,
      exitToIntro,
      shotPath,
    ],
  );
};
