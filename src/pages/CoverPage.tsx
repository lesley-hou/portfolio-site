import { useRef, useState } from "react";
import { Booklet } from "../components/booklet/Booklet";
import { Barcode, FaxHead, LocalTime, Paper } from "../components/Decor";
import { DateStamp } from "../components/Mark";
import { Seal } from "../components/Seal";
import { TornFace } from "../components/TornFace";
import { pages } from "../data/pages";
import { faxDate } from "../lib/clock";
import { useDrag } from "../lib/drag";
import { pad } from "../lib/format";

interface Imprint {
  id: number;
  at: number;
  left: number;
  top: number;
  rotate: number;
  fading?: boolean;
}

const MAX_IMPRINTS = 5;
// matches .imprint fade delay
const INK_LIFE_MS = 3000;
const coverlineClass = ["coverline here", "coverline", "coverline alt"];

export function CoverPage({ go }: { go: (page: number) => void }) {
  const spread = useRef<HTMLElement>(null);
  const sticker = useRef<HTMLSpanElement>(null);
  const nextId = useRef(0);
  useDrag(sticker);
  const [imprints, setImprints] = useState<Imprint[]>([]);

  const stampSeal = () => {
    const s = spread.current!.getBoundingClientRect();
    const next: Imprint = {
      id: nextId.current++,
      at: performance.now(),
      left: (0.3 + Math.random() * 0.38) * s.width,
      top: (0.1 + Math.random() * 0.42) * s.height,
      rotate: (Math.random() - 0.5) * 50,
    };
    setImprints((list) => {
      const live = list.filter((im) => !im.fading && next.at - im.at < INK_LIFE_MS);
      const oldest = live.length >= MAX_IMPRINTS ? live[0].id : null;
      return [...list.map((im) => (im.id === oldest ? { ...im, fading: true } : im)), next];
    });
  };
  const removeImprint = (id: number) => setImprints((list) => list.filter((im) => im.id !== id));

  return (
    <article ref={spread} className="spread p-cover">
      <Paper seed={7} />
      <div className="block" />
      <div className="sun" />
      <div className="wm">portfolio</div>
      <div className="margin-l">{"lesley hou — software engineer — boston, ma — ".repeat(10)}</div>
      <div className="vcol">{`${faxDate()} · boston, ma · `.repeat(12)}</div>
      <FaxHead page={0} />

      <div className="meta">
        <span>boston, ma</span>
        <span>
          <LocalTime /> et
        </span>
      </div>

      <Booklet />

      <nav className="lines" aria-label="in this issue">
        <span ref={sticker} data-drag className="sticker" aria-hidden="true">
          <span className="tag s-pink">
            <TornFace seed={5}>senior swe @ hubspot</TornFace>
          </span>
          <i className="tape real" />
        </span>
        {pages.map((p, i) => {
          const body = (
            <>
              <span className="kick">p. {pad(i + 1)}</span>
              <strong>{p.title}</strong>
              <span className="dek">{p.dek}</span>
            </>
          );
          return i === 0 ? (
            <div key={p.id} className={coverlineClass[i]} aria-current="page">
              {body}
            </div>
          ) : (
            <a
              key={p.id}
              className={coverlineClass[i]}
              href={`#${p.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(i);
              }}
            >
              {body}
            </a>
          );
        })}
      </nav>

      <Seal onPress={stampSeal} />
      {imprints.map((im) => (
        <div
          key={im.id}
          className={`imprint${im.fading ? " fading" : ""}`}
          style={{ left: im.left, top: im.top, rotate: `${im.rotate}deg` }}
          onAnimationEnd={(e) => e.animationName === "ink-fade" && removeImprint(im.id)}
        >
          <DateStamp color="var(--red)" />
        </div>
      ))}

      <Barcode />
      <span className="tagline">software engineer — boston, ma</span>
      <h1 className="name ink">
        <span>lesley</span>
        <span>hou</span>
      </h1>
    </article>
  );
}
