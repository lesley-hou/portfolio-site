import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { useDrag } from "../../lib/drag";
import { Strip } from "../Strip";
import { clamp, easeInOut } from "../../lib/motion";
import { place } from "../../lib/place";
import { COVER_W, FILLER, PAGE_W, STRIPS, findParts, fitPages, layout, type Parts } from "./layout";
import { leaves } from "./leaves";

const TURN_MS = 950;
const CLOSE_STAGGER_MS = 70;
const LAST = leaves.length - 1;
const position = place({ x: "14%", y: "17%", mx: "14px", my: "15%" });

interface Motion {
  from: number;
  to: number;
  start: number;
}

export function Booklet() {
  const ref = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState(0);
  const [hintUsed, setHintUsed] = useState(false);
  const wasDragged = useDrag(ref, () => setHintUsed(true));
  const progress = useRef(leaves.map(() => 0));
  const motion = useRef<(Motion | null)[]>(leaves.map(() => null));
  const parts = useRef<Parts | null>(null);
  const raf = useRef(0);

  const draw = (now: number) => {
    const root = body.current!;
    // hot reload can change the leaf count
    if (parts.current?.strips.length !== leaves.length) {
      progress.current = leaves.map(() => 0);
      motion.current = leaves.map(() => null);
      parts.current = findParts(root, leaves.length);
    }
    let moving = false;
    progress.current = progress.current.map((v, i) => {
      const m = motion.current[i];
      if (!m) return v;
      const p = clamp((now - m.start) / TURN_MS);
      if (p >= 1) motion.current[i] = null;
      else moving = true;
      return m.from + (m.to - m.from) * easeInOut(p);
    });
    layout(
      parts.current,
      leaves.map((leaf, i) => {
        const m = motion.current[i];
        return { cover: !!leaf.cover, progress: progress.current[i], forward: m ? m.to > m.from : true };
      }),
    );
    raf.current = moving ? requestAnimationFrame(draw) : 0;
  };

  useEffect(() => {
    fitPages(body.current!);
    document.fonts.ready.then(() => body.current && fitPages(body.current));
  }, []);

  useEffect(() => {
    draw(performance.now());
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- draw only reads refs
  }, []);

  const go = (next: number) => {
    const now = performance.now();
    const closing = next === 0 && spread > 1;
    leaves.forEach((_, i) => {
      const to = i < next ? 1 : 0;
      if (Math.abs(progress.current[i] - to) < 1e-3 && !motion.current[i]) return;
      const delay = closing ? (spread - 1 - i) * CLOSE_STAGGER_MS : 0;
      motion.current[i] = { from: progress.current[i], to, start: now + delay };
    });
    setSpread(next);
    if (next) setHintUsed(true);
    if (!raf.current) raf.current = requestAnimationFrame(draw);
  };

  const forward = () => go(spread >= LAST ? 0 : spread + 1);
  const back = () => go(Math.max(0, spread - 1));

  // each link is copied into every strip
  const hover = (e: PointerEvent<HTMLDivElement>, on: boolean) => {
    const link = (e.target as Element).closest("a.url");
    if (!link) return;
    e.currentTarget
      .querySelectorAll(`a.url[href="${link.getAttribute("href")}"]`)
      .forEach((a) => a.classList.toggle("hot", on));
  };

  const onClick = (e: MouseEvent) => {
    if (wasDragged() || (e.target as Element).closest("a")) return;
    const spine = body.current!.querySelector(".zback")!.getBoundingClientRect().left;
    if (spread > 0 && e.clientX < spine) back();
    else forward();
  };

  return (
    <div
      ref={ref}
      data-drag
      className={`zine at${spread ? " open" : ""}`}
      style={position}
      role="button"
      tabIndex={0}
      aria-label={spread === 0 ? "open the booklet" : spread === LAST ? "close the booklet" : "turn the page"}
      onClick={onClick}
      onPointerOver={(e) => hover(e, true)}
      onPointerOut={(e) => hover(e, false)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
          e.preventDefault();
          forward();
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          back();
        }
      }}
    >
      <div className="zine-shadow" />
      <span className={`zine-hint${hintUsed ? " used" : ""}`} aria-hidden="true">
        flip through me!
        <svg className="mark" viewBox="0 0 70 50">
          <path d="M2 10C20 2 34 4 36 14C38 24 24 26 24 18C24 8 46 8 56 40" pathLength={1} />
          <path d="M47 34L56 41L60 31" pathLength={1} />
        </svg>
      </span>
      <div ref={body} className="zbody">
        <div className="zback" />
        <div className="zedge r" />
        <div className="zedge b" />
        {FILLER.map((h) => (
          <div key={h} className="zpg" />
        ))}
        <div className="zspine" />
        {leaves.map((leaf, i) => {
          const width = leaf.cover ? COVER_W : PAGE_W;
          return (
            <div
              key={i}
              className={`zleaf leaf${i}${leaf.cover ? " is-cover" : ""}`}
              style={{ "--w": `${width / STRIPS}px`, "--page": `${width}px`, "--n": STRIPS } as CSSProperties}
            >
              {Array.from({ length: STRIPS }, (_, k) => (
                <Strip key={k} k={k} front={leaf.front} back={leaf.back ?? <div className="bk page" />}>
                  {leaf.cover && k === STRIPS - 1 && <div className="cedge" />}
                </Strip>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
