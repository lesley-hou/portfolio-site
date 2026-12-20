export const easeInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
