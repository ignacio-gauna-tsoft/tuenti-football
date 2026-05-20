import { ScoreGoalGame } from "../features/scoreGoalGame";
import styles from "./App.module.css";

export function App() {
  return (
    <div className={styles.shell}>
      <div className={styles.bgAura} aria-hidden />
      <div className={styles.bgGrid} aria-hidden />
      <main className={styles.stageWrapper}>
        <div className={styles.stage}>
          <ScoreGoalGame />
        </div>
        <p className={styles.tagline}>
          Tuenti · Oráculo <span>·</span> demo de microjuego
        </p>
      </main>
    </div>
  );
}
