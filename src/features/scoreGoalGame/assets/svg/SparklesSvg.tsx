import type { SVGProps } from "react";

interface SparklesSvgProps extends SVGProps<SVGGElement> {
  count?: number;
  radius?: number;
  color?: string;
}

/** Decorative starburst sparkles centered at (0, 0). */
export function SparklesSvg({
  count = 12,
  radius = 60,
  color = "#ffd24a",
  ...props
}: SparklesSvgProps) {
  return (
    <g {...props}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const size = 2 + ((i * 7) % 4);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 30})`}>
            <path
              d={`M 0 ${-size} L ${size * 0.3} 0 L 0 ${size} L ${-size * 0.3} 0 Z`}
              fill={color}
            />
          </g>
        );
      })}
    </g>
  );
}
