import { useCallback, useEffect, useRef, useState } from "react";
import { VIEWPORT, SHOT } from "../constants/scoreGoalGame.constants";
import { calculateShotVector } from "../helpers/calculateShotVector";
import type { DragVector, Vec2 } from "../types/scoreGoalGame.types";
import { clamp } from "../utils/clamp";

interface UseShotGestureArgs {
  svgRef: React.RefObject<SVGSVGElement | null>;
  enabled: boolean;
  onRelease: (drag: DragVector | null) => void;
}

interface UseShotGestureReturn {
  drag: DragVector | null;
  isDragging: boolean;
  onPointerDown: (e: React.PointerEvent) => void;
}

const clientToSvg = (
  svg: SVGSVGElement,
  clientX: number,
  clientY: number,
): Vec2 => {
  const rect = svg.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
  return {
    x: ((clientX - rect.left) * VIEWPORT.width) / rect.width,
    y: ((clientY - rect.top) * VIEWPORT.height) / rect.height,
  };
};

export const useShotGesture = ({
  svgRef,
  enabled,
  onRelease,
}: UseShotGestureArgs): UseShotGestureReturn => {
  const [drag, setDrag] = useState<DragVector | null>(null);
  const dragRef = useRef<DragVector | null>(null);
  const startRef = useRef<Vec2 | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const teardownRef = useRef<(() => void) | null>(null);
  const releaseRef = useRef(onRelease);

  useEffect(() => {
    releaseRef.current = onRelease;
  }, [onRelease]);

  const setDragValue = useCallback((v: DragVector | null) => {
    dragRef.current = v;
    setDrag(v);
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (!enabled) return;
      const svg = svgRef.current;
      if (!svg) return;
      e.preventDefault();
      pointerIdRef.current = e.pointerId;
      startRef.current = clientToSvg(svg, e.clientX, e.clientY);
      setDragValue(calculateShotVector({ x: 0, y: 0 }));

      const handleMove = (ev: PointerEvent) => {
        if (
          pointerIdRef.current !== null &&
          ev.pointerId !== pointerIdRef.current
        )
          return;
        const start = startRef.current;
        if (!start) return;
        const current = clientToSvg(svg, ev.clientX, ev.clientY);
        const raw: Vec2 = {
          x: clamp(
            current.x - start.x,
            -SHOT.maxDragVisual,
            SHOT.maxDragVisual,
          ),
          y: clamp(
            current.y - start.y,
            -SHOT.maxDragVisual,
            SHOT.maxDragVisual,
          ),
        };
        setDragValue(calculateShotVector(raw));
      };

      const finish = (commit: boolean) => {
        const finalDrag = dragRef.current;
        const valid =
          commit && !!finalDrag && finalDrag.magnitude >= SHOT.minDragMagnitude;
        setDragValue(null);
        startRef.current = null;
        pointerIdRef.current = null;
        teardownRef.current?.();
        teardownRef.current = null;
        releaseRef.current(valid ? finalDrag : null);
      };

      const handleUp = (ev: PointerEvent) => {
        if (
          pointerIdRef.current !== null &&
          ev.pointerId !== pointerIdRef.current
        )
          return;
        finish(true);
      };
      const handleCancel = () => finish(false);

      window.addEventListener("pointermove", handleMove, { passive: false });
      window.addEventListener("pointerup", handleUp);
      window.addEventListener("pointercancel", handleCancel);

      teardownRef.current = () => {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
        window.removeEventListener("pointercancel", handleCancel);
      };
    },
    [enabled, svgRef, setDragValue],
  );

  useEffect(() => () => teardownRef.current?.(), []);

  return { drag, isDragging: drag !== null, onPointerDown };
};
