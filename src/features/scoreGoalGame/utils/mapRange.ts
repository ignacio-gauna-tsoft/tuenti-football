import { clamp } from "./clamp";

export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  clamped = true,
): number => {
  const t = (value - inMin) / (inMax - inMin);
  const v = outMin + t * (outMax - outMin);
  return clamped
    ? clamp(v, Math.min(outMin, outMax), Math.max(outMin, outMax))
    : v;
};
