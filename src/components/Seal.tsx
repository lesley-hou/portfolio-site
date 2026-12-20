import { useId, useRef, useState } from "react";
import { useDrag } from "../lib/drag";
import { place } from "../lib/place";
import { Monogram } from "./Mark";

const LIFT_MS = 300;
const position = place({ x: "83%", y: "33%", mx: "min(260px, calc(100% - 96px))", my: "13%" });

function Bands({ id, tones: [lit, body, dark] }: { id: string; tones: string[] }) {
  return (
    <linearGradient id={id} x1="0" x2="1">
      <stop offset=".2" stopColor={lit} />
      <stop offset=".2" stopColor={body} />
      <stop offset=".66" stopColor={body} />
      <stop offset=".66" stopColor={dark} />
    </linearGradient>
  );
}

function Cylinder({
  rx,
  ry,
  top,
  bottom,
  side,
  face,
}: {
  rx: number;
  ry: number;
  top: number;
  bottom: number;
  side: string;
  face: string;
}) {
  return (
    <>
      <path d={`M${-rx} ${top} V${bottom} A${rx} ${ry} 0 0 0 ${rx} ${bottom} V${top} Z`} fill={side} />
      <ellipse cy={top} rx={rx} ry={ry} fill={face} />
    </>
  );
}

const knurl = Array.from({ length: 11 }, (_, i) => {
  const x = -20 + i * 4;
  const dip = Math.sqrt(1 - (x / 22) ** 2) * 8;
  return [x, 48 + dip, 60 + dip];
});

export function Seal({ onPress }: { onPress: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hits, setHits] = useState(0);
  const [hintUsed, setHintUsed] = useState(false);
  const wasDragged = useDrag(ref, () => setHintUsed(true));
  const id = useId();
  const press = () => {
    setHits((h) => h + 1);
    setTimeout(onPress, LIFT_MS);
  };

  return (
    <div
      ref={ref}
      data-drag
      className="seal at"
      style={position}
      role="button"
      tabIndex={0}
      aria-label="press the stamp"
      onClick={() => !wasDragged() && press()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          press();
        }
      }}
    >
      <span className={`seal-hint${hits || hintUsed ? " used" : ""}`} aria-hidden="true">
        <span className="hl">press me!</span>
        <svg className="mark" viewBox="0 0 64 40">
          <path d="M8 38C2 22 14 8 34 4" pathLength={1} />
          <path d="M24 0L35 4L27 12" pathLength={1} />
        </svg>
      </span>
      <svg key={hits} className={hits ? "thump" : undefined} viewBox="-80 -75 190 205" aria-hidden="true">
        <defs>
          <Bands id={`${id}p`} tones={["#ffc8dc", "#ff9cc0", "#e3769f"]} />
          <Bands id={`${id}i`} tones={["#383838", "#141414", "#000"]} />
          <filter id={`${id}s`}>
            <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves={2} seed={11} result="n" />
            <feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -16 13.6" result="m" />
            <feComposite in="SourceGraphic" in2="m" operator="in" />
          </filter>
        </defs>
        <ellipse className="seal-shadow" cx="16" cy="104" rx="64" ry="21" />
        <g className="seal-body">
          <Cylinder rx={62} ry={22} top={62} bottom={100} side={`url(#${id}i)`} face="#2b2b2b" />
          <Cylinder rx={22} ry={8} top={48} bottom={60} side={`url(#${id}i)`} face="#2b2b2b" />
          <g stroke="#000" strokeWidth="1.6">
            {knurl.map(([x, y1, y2]) => (
              <line key={x} x1={x} y1={y1} x2={x} y2={y2} />
            ))}
          </g>
          <g filter={`url(#${id}s)`}>
            <path
              d="M-17 48 C-17 22 -24 2 -42 -18 L42 -18 C24 2 17 22 17 48 A17 6 0 0 1 -17 48 Z"
              fill={`url(#${id}p)`}
            />
            <Cylinder rx={44} ry={16} top={-50} bottom={-18} side={`url(#${id}p)`} face="#ffb3cf" />
            <path d="M-44 -24 A44 16 0 0 0 44 -24" fill="none" stroke="#c9547e" strokeWidth="1.4" />
          </g>
          <ellipse cy="-50" rx="33" ry="12" fill="var(--white)" stroke="#c9547e" strokeWidth="1.2" />
          <g transform="translate(0 -50) scale(.22 .085) translate(-120 36)">
            <Monogram fill="var(--ink)" />
          </g>
        </g>
      </svg>
    </div>
  );
}
