import type { ShotOutcome } from "../types/scoreGoalGame.types";

export const COPY = {
  title: "Pateá al ángulo",
  subtitle: "Meté gol y desafiá al Oráculo",
  intro: {
    headline: "Pateá al ángulo",
    sub: "Arrastrá la pelota, soltá y clavala donde duerme la araña.",
    cta: "Empezar",
  },
  aiming: "Arrastrá hacia atrás y soltá",
  ready: "Tocá la pelota para apuntar",
  shooting: "¡Va!",
  badges: {
    perfectGoal: "AL ÁNGULO",
    goal: "GOL",
    saved: "ATAJADÓN",
    post: "AL PALO",
    crossbar: "AL TRAVESAÑO",
    miss: "AFUERA",
  } satisfies Record<ShotOutcome, string>,
  results: {
    perfectGoal: {
      title: "¡GOLAZO!",
      sub: "La clavaste al ángulo. Imposible para el arquero.",
    },
    goal: {
      title: "¡GOOOL!",
      sub: "Entró limpia. Buen disparo.",
    },
    saved: {
      title: "¡ATAJADÓN!",
      sub: "El arquero la leyó. Probá de nuevo.",
    },
    post: {
      title: "¡Al palo!",
      sub: "Estuvo a nada. Ajustá el ángulo.",
    },
    crossbar: {
      title: "¡Al travesaño!",
      sub: "Le pegaste arriba. Bajala un toque.",
    },
    miss: {
      title: "Se fue cerca",
      sub: "Ajustá la puntería y volvé a intentar.",
    },
  } satisfies Record<ShotOutcome, { title: string; sub: string }>,
  replay: "Patear de nuevo",
  exitDemo: "Reiniciar demo",
} as const;
