import { Fragment, useLayoutEffect, useRef, type CSSProperties } from "react";
import { barColors, type ClipRow, type StampData } from "../data/stamps";
import { useDrag } from "../lib/drag";

interface Props {
  stamp: StampData;
  anchor: DOMRect;
  z: number;
  tilt: number;
  jitter: number;
  extraTape: boolean;
  onClose: () => void;
}

function Value({ row }: { row: ClipRow }) {
  const text = row.href ? `${row.value} ↗` : row.value;
  const body = row.highlight ? <span className="hl">{text}</span> : text;
  return row.href ? (
    <a href={row.href} target="_blank" rel="noreferrer">
      {body}
    </a>
  ) : (
    body
  );
}

export function Clipping({ stamp, anchor, z, tilt, jitter, extraTape, onClose }: Props) {
  const ref = useRef<HTMLElement>(null);
  useDrag(ref);

  useLayoutEffect(() => {
    const el = ref.current!;
    if (getComputedStyle(el).position === "fixed") {
      el.style.top = `${Math.max(16, Math.min(anchor.bottom + 12, innerHeight - el.offsetHeight - 64))}px`;
      return;
    }
    const page = el.parentElement!.getBoundingClientRect();
    const left = Math.min(Math.max(16, anchor.left - page.left + jitter * 0.5), page.width - el.offsetWidth - 40);
    const top = Math.min(
      Math.max(16, anchor.bottom - page.top + 12 + jitter * 0.2),
      page.height - el.offsetHeight - 20,
    );
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }, [anchor, jitter]);

  const [bar, barInk] = barColors[stamp.fill];
  const { clip } = stamp;
  return (
    <aside
      ref={ref}
      data-drag
      className="clipping"
      style={{ zIndex: z, "--cr": `${tilt}deg`, "--bar": bar, "--barink": barInk } as CSSProperties}
    >
      <div className="bar">
        <span>[{stamp.num}] project</span>
        <button type="button" data-nodrag aria-label={`close ${stamp.title}`} onClick={onClose}>
          ×
        </button>
      </div>
      <h3>{stamp.title}</h3>
      {clip.image && (
        <img className="shot" src={clip.image.src} alt={clip.image.alt} width={760} height={475} draggable={false} />
      )}
      <p>{clip.description}</p>
      <dl>
        {clip.rows.map((row) => (
          <Fragment key={row.term}>
            <dt>{row.term}</dt>
            <dd>
              <Value row={row} />
            </dd>
          </Fragment>
        ))}
      </dl>
      <i className="tape" style={{ left: -22, top: -8, rotate: "-36deg" }} />
      {extraTape && <i className="tape" style={{ right: -20, bottom: -6, rotate: "-32deg", width: 64 }} />}
      <span className="dots" />
    </aside>
  );
}
