import { motion } from "framer-motion";

/** Subtle moving lights at the top of the stadium for ambient life. */
export function CrowdLights() {
  return (
    <g pointerEvents="none">
      {[80, 160, 240, 320].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={50}
          r="3"
          fill="#fff7d6"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 2 + i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
          style={{ filter: "drop-shadow(0 0 8px #fff7d6)" }}
        />
      ))}
      {/* Floodlight beams */}
      {[
        { x: 80, color: "#fff7d6" },
        { x: 320, color: "#fff7d6" },
      ].map((b) => (
        <motion.path
          key={b.x}
          d={`M ${b.x} 50 L ${b.x - 80} 230 L ${b.x + 80} 230 Z`}
          fill={b.color}
          animate={{ opacity: [0.06, 0.14, 0.06] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </g>
  );
}
