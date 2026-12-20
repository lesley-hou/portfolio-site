export const curl = (q: number, size: number) => -size * Math.sin(Math.PI * q) * (1 - 1.6 * q);

export function bendStrips(
  strips: HTMLElement[],
  shades: HTMLElement[][],
  w: number,
  z: number,
  darkness: number,
  angle: (k: number) => number,
) {
  let x = 0;
  strips.forEach((strip, k) => {
    const a = angle(k);
    const r = (a * Math.PI) / 180;
    strip.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${a}deg)`;
    const dark = (darkness * (1 - Math.abs(Math.cos(r)))).toFixed(3);
    shades[k].forEach((s) => (s.style.opacity = dark));
    x += w * Math.cos(r);
    z -= w * Math.sin(r);
  });
}

export const stripShades = (strip: HTMLElement) => [...strip.querySelectorAll<HTMLElement>(":scope > .side > .shade")];
