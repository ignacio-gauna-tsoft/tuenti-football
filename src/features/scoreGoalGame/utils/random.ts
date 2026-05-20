export const randomBetween = (min: number, max: number): number =>
  min + Math.random() * (max - min);

export const randomInt = (min: number, max: number): number =>
  Math.floor(randomBetween(min, max + 1));

export const pickOne = <T>(items: readonly T[]): T => {
  if (items.length === 0) throw new Error("pickOne: empty array");
  return items[Math.floor(Math.random() * items.length)];
};

export const weightedRandom = <T>(
  items: readonly { value: T; weight: number }[],
): T => {
  const total = items.reduce((acc, it) => acc + it.weight, 0);
  let r = Math.random() * total;
  for (const it of items) {
    r -= it.weight;
    if (r <= 0) return it.value;
  }
  return items[items.length - 1].value;
};
