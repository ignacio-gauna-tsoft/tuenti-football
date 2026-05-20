import type { SVGProps } from "react";
import { GOAL } from "../../constants/scoreGoalGame.constants";

/**
 * Stylised goal frame with subtle perspective. Posts have a faint inner glow
 * and a metallic gradient. Rendered AFTER the field but BEFORE the net.
 */
export function GoalFrameSvg(props: SVGProps<SVGGElement>) {
  const { leftPost, rightPost, crossbar, groundLine, postThickness } = GOAL;
  return (
    <g {...props}>
      <defs>
        <linearGradient id="tf-post" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#cfd8ff" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#9aa3d0" />
        </linearGradient>
        <linearGradient id="tf-crossbar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#c2c8e6" />
        </linearGradient>
        <filter id="tf-post-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer glow */}
      <g filter="url(#tf-post-glow)" opacity="0.5">
        <rect
          x={leftPost - 2}
          y={crossbar - 2}
          width={postThickness + 4}
          height={groundLine - crossbar + 2}
          fill="#29e7ff"
        />
        <rect
          x={rightPost - postThickness - 2}
          y={crossbar - 2}
          width={postThickness + 4}
          height={groundLine - crossbar + 2}
          fill="#29e7ff"
        />
        <rect
          x={leftPost - 2}
          y={crossbar - 2}
          width={rightPost - leftPost + 4}
          height={postThickness + 4}
          fill="#29e7ff"
        />
      </g>

      {/* Crossbar */}
      <rect
        x={leftPost}
        y={crossbar}
        width={rightPost - leftPost}
        height={postThickness}
        rx={postThickness / 2}
        fill="url(#tf-crossbar)"
      />
      {/* Left post */}
      <rect
        x={leftPost}
        y={crossbar}
        width={postThickness}
        height={groundLine - crossbar}
        rx={postThickness / 2}
        fill="url(#tf-post)"
      />
      {/* Right post */}
      <rect
        x={rightPost - postThickness}
        y={crossbar}
        width={postThickness}
        height={groundLine - crossbar}
        rx={postThickness / 2}
        fill="url(#tf-post)"
      />

      {/* Highlights */}
      <rect
        x={leftPost + 2}
        y={crossbar + postThickness + 2}
        width="2"
        height={groundLine - crossbar - postThickness - 4}
        fill="#ffffff"
        opacity="0.6"
      />
      <rect
        x={rightPost - postThickness + 2}
        y={crossbar + postThickness + 2}
        width="2"
        height={groundLine - crossbar - postThickness - 4}
        fill="#ffffff"
        opacity="0.4"
      />
    </g>
  );
}
