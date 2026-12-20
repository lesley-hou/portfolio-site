import { clamp, easeInOut } from "../../lib/motion";
import { bendStrips, curl, stripShades } from "../../lib/strips";

export const COVER_W = 236;
export const PAGE_W = COVER_W - 5;
export const STRIPS = 10;
export const FILLER = [1.5, 3, 4.5];

const PAPER = 1.2;
const BOARD = 2.4;
const BLOCK = 6; // pages under the last leaf
const CURL = 95;

const falloff = Array.from({ length: STRIPS }, (_, k) => Math.exp(-k / 1.4));
const falloffSum = falloff.reduce((a, b) => a + b, 0);

export interface Parts {
  strips: HTMLElement[][];
  shades: HTMLElement[][][];
  filler: HTMLElement[];
  spine: HTMLElement;
}
interface Pose {
  cover: boolean;
  progress: number;
  forward: boolean;
}

export const findParts = (root: HTMLElement, leafCount: number): Parts => {
  const strips = Array.from({ length: leafCount }, (_, i) => [
    ...root.querySelectorAll<HTMLElement>(`.leaf${i} > .strip`),
  ]);
  return {
    strips,
    shades: strips.map((leaf) => leaf.map(stripShades)),
    filler: [...root.querySelectorAll<HTMLElement>(".zpg")],
    spine: root.querySelector<HTMLElement>(".zspine")!,
  };
};

export function layout({ strips, shades, filler, spine }: Parts, poses: Pose[]) {
  const n = poses.length;
  const open = easeInOut(clamp(poses[0].progress * 1.7));
  const top = BLOCK + PAPER * n;
  const floor = BOARD + PAPER * poses.slice(1).reduce((sum, p) => sum + p.progress, 0);
  spine.style.opacity = Math.max(0, 1 - open * 3).toFixed(3);

  poses.forEach(({ cover, progress: q, forward }, i) => {
    const w = (cover ? COVER_W : PAGE_W) / STRIPS;
    let hinge = (top + BOARD) * (1 - q);
    let lift = 0;
    let flex = 0.3;
    if (!cover) {
      const right = BLOCK + PAPER * (n - i);
      const left = BOARD + PAPER * i;
      const h = right + (left - right) * q;
      // a dip on the left would open a gap
      const dip = open * Math.max(0, Math.cos(Math.PI * q));
      const drop = Math.max(0, h - floor) * dip;
      hinge = h - drop;
      lift = drop / (w * falloffSum);
      flex = 1;
    }
    const edge = flex * (forward ? curl(q, CURL) : -curl(1 - q, CURL));
    bendStrips(strips[i], shades[i], w, hinge, 0.38, (k) => {
      const gutter = (-lift * falloff[k] * 180) / Math.PI;
      return -180 * q + edge * (k / (STRIPS - 1)) ** 1.6 + gutter;
    });
  });

  const w = PAGE_W / STRIPS;
  const base = BLOCK + PAPER;
  const drop = Math.max(0, base - floor) * open;
  const lift = drop / (w * falloffSum);
  filler.forEach((page, j) => {
    const h = FILLER[j];
    let x = 0;
    let z = base - drop;
    for (let k = 0; k < STRIPS && z < h; k++) {
      const dz = w * Math.sin(lift * falloff[k]);
      const dx = w * Math.cos(lift * falloff[k]);
      x += dx * Math.min(1, (h - z) / dz);
      z += dz;
    }
    page.style.left = `${x.toFixed(2)}px`;
    page.style.width = `${(PAGE_W - x).toFixed(2)}px`;
    page.style.transform = `translateZ(${h}px)`;
  });
}

export function fitPages(root: HTMLElement) {
  const faces = new Map<string, HTMLElement[]>();
  root.querySelectorAll<HTMLElement>(".zleaf").forEach((leaf, i) =>
    leaf.querySelectorAll<HTMLElement>(":scope > .strip > .side").forEach((face) => {
      const pin = face.querySelector<HTMLElement>(".pin");
      if (!pin) return;
      const key = `${i}${face.classList.contains("back") ? "b" : "f"}`;
      faces.set(key, [...(faces.get(key) ?? []), pin]);
    }),
  );
  const groups = [...faces.values()];
  const pins = groups.flat();
  pins.forEach((p) => (p.style.zoom = "1"));
  const zoom = Math.min(
    1,
    ...groups.map(([pin]) => {
      const page = pin.parentElement!;
      const cs = getComputedStyle(page);
      const roomH = page.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const roomW = page.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      return Math.min(roomH / pin.scrollHeight, roomW / pin.scrollWidth);
    }),
  );
  if (zoom < 1) pins.forEach((p) => (p.style.zoom = String(Math.floor(zoom * 100) / 100)));
}
