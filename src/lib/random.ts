export const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

export const torn = (seed: number) => {
  const r = seeded(seed);
  const top = Array.from({ length: 13 }, (_, i) => `${(i / 12) * 100}% ${(r() * 9).toFixed(1)}%`);
  const bottom = Array.from({ length: 13 }, (_, i) => `${100 - (i / 12) * 100}% ${(100 - r() * 9).toFixed(1)}%`);
  return `polygon(${top.join(",")}, ${(99 - r() * 1.5).toFixed(1)}% 50%, ${bottom.join(",")}, ${(r() * 1.5).toFixed(1)}% 50%)`;
};
