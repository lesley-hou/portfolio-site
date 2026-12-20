import { seeded } from "../lib/random";

const W = 262;
const H = 58;

const path = (() => {
  const r = seeded(17);
  const cx = W / 2;
  const cy = H / 2;
  const rx = W / 2 - 3;
  const ry = H / 2 - 3;
  const a0 = -2.5 + r() * 0.5;
  const steps = 54;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = a0 + t * 2.22 * Math.PI;
    const j = 1 + (r() - 0.5) * 0.04 + (t > 0.8 ? (t - 0.8) * 0.35 : 0);
    d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rx * j).toFixed(1)} ${(cy + Math.sin(a) * ry * (j + (t > 0.8 ? 0.06 : 0))).toFixed(1)}`;
  }
  return d;
})();

export function HandCircle() {
  return (
    <svg className="mark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={path} pathLength={1} />
    </svg>
  );
}
