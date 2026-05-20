import { motion } from "framer-motion";
import { GoalNetSvg } from "../../assets/svg/GoalNetSvg";
import type { ShotOutcome } from "../../types/scoreGoalGame.types";

interface GoalNetProps {
  outcome: ShotOutcome | null;
  active: boolean;
}

export function GoalNet({ outcome, active }: GoalNetProps) {
  const isGoal = outcome === "goal" || outcome === "perfectGoal";
  const glow = isGoal ? (outcome === "perfectGoal" ? 1 : 0.7) : 0;

  return (
    <motion.g
      initial={false}
      animate={{
        scale: isGoal && active ? [1, 1.02, 1] : 1,
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ transformOrigin: "200px 230px" }}
    >
      <GoalNetSvg glow={glow} stretch={isGoal && active ? 1 : 0} />
    </motion.g>
  );
}
