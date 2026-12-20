import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { easeInOut } from "../lib/motion";
import { bendStrips, curl, stripShades } from "../lib/strips";
import { Strip } from "./Strip";

interface Props {
  from: number;
  to: number;
  sheets: RefObject<(HTMLElement | null)[]>;
  onDone: () => void;
}

interface Span {
  left: number;
  right: number;
}

export const TURN_MS = 1000;
const PHONE = "(max-width: 700px)";
const CURL = 200;
const BLEED = 40;

// dragged items can leave their parent, so measure descendants too
const measure = (spread: HTMLElement): (Span | null)[] =>
  [...spread.children].map((child) => {
    const { position } = getComputedStyle(child);
    if (position !== "absolute" && position !== "fixed") return null;
    let left = Infinity;
    let right = -Infinity;
    for (const el of [child, ...child.querySelectorAll("*")]) {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      left = Math.min(left, r.left);
      right = Math.max(right, r.right);
    }
    return left === Infinity ? null : { left, right };
  });

// cloneNode drops textarea values
const snapshot = (live: HTMLElement, spans: (Span | null)[], box: Element, from: number, to: number) => {
  const clone = live.cloneNode(false) as HTMLElement;
  [...live.children].forEach((child, i) => {
    const span = spans[i];
    if (span && (span.right < from - BLEED || span.left > to + BLEED)) return;
    const copy = child.cloneNode(true) as HTMLElement;
    const typed = child.querySelectorAll("textarea");
    copy.querySelectorAll("textarea").forEach((t, j) => (t.value = typed[j].value));
    clone.append(copy);
  });
  box.replaceChildren(clone);
  clone.scrollTop = live.scrollTop;
};

export function Turner({ from, to, sheets, onDone }: Props) {
  const forward = to > from;
  const lo = Math.min(from, to);
  const hi = Math.max(from, to);
  const [phone] = useState(() => matchMedia(PHONE).matches);
  const strips = phone ? 10 : 14;
  const root = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  useLayoutEffect(() => {
    const el = root.current!;
    const width = innerWidth;
    const spine = phone ? 0 : width / 2;
    const w = (width - spine) / strips;
    el.style.setProperty("--spine", `${spine}px`);
    el.style.setProperty("--w", `${w}px`);
    el.style.setProperty("--W", `${width - spine}px`);

    const loPage = sheets.current[lo]!.querySelector<HTMLElement>(".spread")!;
    const hiPage = sheets.current[hi]!.querySelector<HTMLElement>(".spread")!;
    const loSpans = measure(loPage);
    const hiSpans = measure(hiPage);
    const still = el.querySelector(".still")!;
    if (forward) snapshot(loPage, loSpans, still, 0, spine);
    else snapshot(hiPage, hiSpans, still, spine, width);
    const leaf = [...el.querySelectorAll<HTMLElement>(":scope > .pageleaf > .strip")];
    leaf.forEach((strip, k) => {
      const [front, back] = strip.querySelectorAll(":scope > .side > .slice");
      snapshot(loPage, loSpans, front, spine + k * w, spine + (k + 1) * w);
      snapshot(hiPage, hiSpans, back, (strips - 1 - k) * w, (strips - k) * w);
    });
    const shades = leaf.map(stripShades);
    const casts = [...el.querySelectorAll<HTMLElement>(".cast")];

    const pose = (p: number) => {
      const q = forward ? easeInOut(p) : 1 - easeInOut(p);
      const edge = curl(q, CURL);
      bendStrips(leaf, shades, w, 0, 0.42, (k) => -180 * q + edge * (k / (strips - 1)) ** 1.7);
      const shadow = Math.sin(Math.PI * q).toFixed(3);
      casts.forEach((c) => (c.style.opacity = shadow));
    };

    // the first frame is spent painting the copies
    let raf = 0;
    let start = 0;
    let warm = false;
    const frame = (now: number) => {
      if (!warm) {
        warm = true;
        raf = requestAnimationFrame(frame);
        return;
      }
      start ||= now;
      const p = Math.min(1, (now - start) / TURN_MS);
      pose(p);
      if (p < 1) raf = requestAnimationFrame(frame);
      else done.current();
    };
    pose(0);
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [sheets, forward, lo, hi, phone, strips]);

  return (
    <div ref={root} className="turner" aria-hidden="true">
      <div className={`still ${forward ? "l" : "r"}`} />
      <div className="cast l" />
      <div className="cast r" />
      <div className="pageleaf" style={{ "--n": strips } as CSSProperties}>
        {Array.from({ length: strips }, (_, k) => (
          <Strip key={k} k={k} />
        ))}
      </div>
    </div>
  );
}
