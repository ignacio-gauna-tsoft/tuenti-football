# Pateá al ángulo · Tuenti

Demo premium de microjuego para una evolución de la experiencia gamificada del **Oráculo Tuenti**. En lugar de trivia + ruleta, el usuario juega una microexperiencia táctil: arrastra la pelota, suelta y trata de clavarla al ángulo.

> Stack: **Vite + React + TypeScript + Framer Motion + CSS Modules + SVG inline**. Sin assets remotos, sin backend, listo para GitHub Pages.

---

## 🚀 Cómo correrlo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera dist/
npm run preview   # sirve el build
```

## 🌐 Deploy en GitHub Pages

`vite.config.ts` ya tiene `base: './'`, así que el build funciona en cualquier subpath (`https://<usuario>.github.io/<repo>/`) sin romper rutas.

Opción A — gh-pages (incluido como devDependency):

```bash
npm run deploy
```

Opción B — GitHub Actions: publicar el contenido de `dist/` con `actions/deploy-pages`.

Opción C — Manual: subir el contenido de `dist/` a la branch `gh-pages`.

> El proyecto no usa routing, así que no hay 404s en sub-rutas en Pages.

---

## 🎮 Cómo se juega

1. Pantalla intro: tocá **Empezar**.
2. Mantené presionada la pelota.
3. **Arrastrá hacia atrás** para cargar el tiro. Aparece la guía de trayectoria, el aro de potencia y se ilumina el target si apuntás al ángulo.
4. Soltá. La pelota viaja con arco, rotación, sombra y profundidad.
5. El arquero reacciona:
   - **Golazo al ángulo** → confetti + badge dorado.
   - **Gol** → red iluminada, partículas.
   - **Atajadón** → impacto contra el arquero.
   - **Palo / travesaño** → micro destello.
   - **Afuera** → mensaje suave.
6. **Patear de nuevo** rota la zona objetivo y mantiene el marcador. **Reiniciar demo** vuelve a la intro.

Funciona tanto con **mouse** como con **touch** (Pointer Events).

---

## 📐 Formato y responsive

- El escenario **siempre se mantiene vertical** (proporción 9:18) sobre un _phone stage_ centrado.
- En **desktop**: stage con `aspect-ratio: 9/18`, `max-width: 430px`, sombra premium y fondo decorativo.
- En **mobile** (< 480px): el juego ocupa el viewport completo con safe areas. Sin scroll, sin pinch-zoom.
- Coordenadas internas en `viewBox 400×800` → el contenido se escala perfecto a cualquier tamaño.

---

## 🧱 Arquitectura (APD)

```
src/
  app/                              # bootstrap visual + stage
  styles/globals.css                # tokens y reset
  features/scoreGoalGame/
    components/                     # UI (cada uno con su .module.css cuando aplica)
      ScoreGoalGame/                # contenedor + orquestación de la feature
      GameViewport/                 # SVG scene con todas las capas
      GameHud/                      # marcador + brand
      StartOverlay/                 # intro DOM
      ResultOverlay/                # overlay de resultado
      ShotInstruction/              # banner de fase
      SoccerField/                  # cancha (SVG)
      Goal/  GoalNet/  Goalkeeper/  # arco, red, arquero
      SoccerBall/                   # pelota interactiva
      AimGuide/  PowerMeter/        # guía visual del tiro
      TargetZone/                   # ángulo objetivo
      CrowdLights/  ImpactEffects/  ConfettiBurst/
    assets/svg/                     # SVGs inline como componentes React
    hooks/
      useScoreGoalGame.ts           # state machine + orquestación
      useShotGesture.ts             # pointer drag → DragVector
      useReducedMotion.ts
    helpers/                        # lógica pura testeable
      calculateShotVector.ts
      calculateShotDestination.ts
      classifyShotOutcome.ts
      determineGoalkeeperDive.ts
      getShotPath.ts
      normalizeDragVector.ts
      clampShotPower.ts
      createRoundSeed.ts
    utils/                          # primitives genéricos
      clamp.ts  lerp.ts  mapRange.ts  random.ts  formatGameText.ts
    constants/
      scoreGoalGame.constants.ts    # geometría, potencia, tiempos
      scoreGoalGame.motion.ts       # easings/variants
      scoreGoalGame.copy.ts         # textos
    types/scoreGoalGame.types.ts
    index.ts
```

### Separación de responsabilidades

- **Presentación (`components/`)** → solo renderiza, recibe props.
- **Orquestación (`hooks/useScoreGoalGame`)** → state machine: `intro → ready → aiming → shooting → resolving → result`.
- **Gesto (`hooks/useShotGesture`)** → convierte Pointer Events a un `DragVector` en coordenadas SVG.
- **Lógica derivada (`helpers/`)** → funciones puras: vector, destino, clasificación, decisión del arquero, path del disparo.
- **Utils** → primitives matemáticas reutilizables.
- **Constants** → todos los tunings centralizados (geometría, potencia, dificultad, copy, colores).

### Configurar dificultad y game feel

Editá `src/features/scoreGoalGame/constants/scoreGoalGame.constants.ts`:

- `SHOT.maxDragMagnitude`, `SHOT.minDragMagnitude` → sensibilidad del drag.
- `POWER.reachThreshold` → potencia mínima para llegar al arco.
- `SHOT.keeperGuessChance` → qué tan a menudo el arquero adivina (0..1).
- `TARGET.perfectRadius` → tamaño de la zona de "golazo".
- `KEEPER.reachRadius` → alcance del arquero.
- `TIMINGS.*` → ritmo de cada fase.
- `COLORS` → paleta. También en `src/styles/globals.css` como variables CSS.

---

## 🎨 Decisiones técnicas relevantes

- **SVG único + viewBox 400×800** para que todo (cancha, arco, pelota, arquero, guía) viva en el mismo espacio de coordenadas y escale perfecto. Los overlays (intro, HUD, resultado, instrucción) son DOM por sobre el SVG.
- **Pointer Events** + conversión `client → viewBox` vía `getBoundingClientRect`. Esto soporta mouse + touch sin librerías extra y sin Canvas.
- **Framer Motion** para microanimaciones: idle breath, dive del arquero (spring), trayectoria de la pelota (keyframes con cubic bezier), pulsación del target, confetti, glow de la red, vibración del viewport en golazo.
- **State machine** explícita; las transiciones son controladas por timers en `useScoreGoalGame` y limpiadas al desmontar / cambiar de ronda.
- **Sin Canvas / Three.js / engines**. Todo se renderiza con SVG + CSS + Framer Motion.
- **Sin assets remotos**: SVGs inline como componentes React, fuente system (`-apple-system, Segoe UI, ...`).
- **`base: './'` en Vite** → funciona en cualquier ruta de despliegue.
- **Accesibilidad**: contraste alto, botones nativos con `:focus-visible`, soporte de `prefers-reduced-motion` (reset global de animaciones en `globals.css`).

---

## 🧪 Cómo testear rápido

1. `npm run dev` y abrir en desktop → confirmar que el escenario se ve como un teléfono en el centro.
2. Activar DevTools → modo mobile (iPhone 14) → confirmar que ocupa la pantalla completa con safe areas.
3. Probar tiros:
   - Drag corto hacia abajo + leve a la derecha → tiro suave al ángulo izquierdo.
   - Drag largo hacia abajo recto → tiro fuerte al centro (suele atajar el arquero).
   - Drag muy corto → mensaje "MÁS FUERZA" y disparo afuera.
   - Drag largo apuntando al target iluminado → **golazo al ángulo** con confetti dorado.
4. Probar replay y "Reiniciar demo".

---

## 💡 Pulidos opcionales sugeridos (no incluidos)

- Sonidos locales (`tap`, `whoosh`, `net`, `crowd-roar`) en `public/` con un pequeño audio manager.
- Variantes visuales de arquero (skins) y de zona objetivo (centro, abajo).
- Marcador persistente con `localStorage`.
- Modo "best of 5" con cierre celebratorio.
- Compartir resultado (clipboard) con texto del Oráculo.

---

Hecho con cariño para mostrar cómo **el Oráculo Tuenti puede evolucionar hacia microjuegos realmente interactivos**.
