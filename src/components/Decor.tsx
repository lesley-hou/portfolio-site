import { useMemo } from "react";
import { pageNumber, pages } from "../data/pages";
import { faxDate, useLocalTime, year } from "../lib/clock";
import { pad } from "../lib/format";
import { seeded } from "../lib/random";

const corners = ["tl", "tr", "bl", "br"] as const;

const streaksFor = (seed: number) => {
  const r = seeded(seed);
  return Array.from({ length: 9 }, () => {
    const y = (r() * 100).toFixed(1);
    const x0 = (r() * 50).toFixed(0);
    const x1 = (50 + r() * 50).toFixed(0);
    const a = (0.12 + r() * 0.3).toFixed(2);
    const h = 1 + Math.round(r() * 2);
    return `linear-gradient(90deg, transparent ${x0}%, rgba(20,20,20,${a}) ${x0}% ${x1}%, transparent ${x1}%) 0 ${y}% / 100% ${h}px no-repeat`;
  }).join(",");
};

const barcode = (() => {
  const r = seeded(3);
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < 56; i++) {
    const w = 1 + Math.floor(r() * 3);
    if (i % 2 === 0) bars.push({ x, w });
    x += w;
  }
  return { bars, width: x };
})();

export function Filters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="worn">
        <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves={2} seed={9} result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 7.2" result="m" />
        <feComposite in="SourceGraphic" in2="m" operator="in" result="c" />
        <feDisplacementMap in="c" in2="n" scale={2.4} />
      </filter>
    </svg>
  );
}

export function Paper({ seed }: { seed: number }) {
  const streaks = useMemo(() => streaksFor(seed), [seed]);
  return (
    <>
      <div className="blot" />
      <div className="toner" />
      <div className="streaks" style={{ background: streaks }} />
      {corners.map((c) => (
        <svg key={c} className={`reg ${c}`} viewBox="0 0 22 22" aria-hidden="true">
          <circle cx="11" cy="11" r="5.5" fill="none" stroke="currentColor" strokeWidth=".8" />
          <path d="M11 0v22M0 11h22" stroke="currentColor" strokeWidth=".8" />
        </svg>
      ))}
    </>
  );
}

export function LocalTime() {
  return <>{useLocalTime()}</>;
}

export function FaxHead({ page }: { page: number }) {
  const time = useLocalTime();
  const count = page > 0 ? `   ${pageNumber(page)}/${pad(pages.length)}` : "";
  return <div className="faxhead" aria-hidden="true">{`${faxDate()} ${time.slice(0, 5)}${count}`}</div>;
}

export function Barcode() {
  return (
    <div className="barcode" aria-hidden="true">
      <svg viewBox={`0 0 ${barcode.width} 30`} preserveAspectRatio="none">
        {barcode.bars.map((b) => (
          <rect key={b.x} x={b.x} width={b.w} height={30} />
        ))}
      </svg>
      <span>{`0 ${year()} 001 7`}</span>
    </div>
  );
}
