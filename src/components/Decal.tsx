import { useRef, type CSSProperties, type ReactNode } from "react";
import { useDrag } from "../lib/drag";
import { SPARK } from "./Mark";

type DecalKind = "smiley" | "star" | "heart" | "sparkle";

const shapes = {
  star: "M50 10 L61 37 L90 39 L67 58 L75 87 L50 71 L25 87 L33 58 L10 39 L39 37 Z",
  heart: "M50 84 C20 64 10 46 14 32 C18 18 38 14 50 30 C62 14 82 18 86 32 C90 46 80 64 50 84 Z",
};

const outline: Record<DecalKind, ReactNode> = {
  smiley: <circle cx="50" cy="50" r="38" />,
  star: <path d={shapes.star} />,
  heart: <path d={shapes.heart} />,
  sparkle: <path d={SPARK} />,
};

const art: Record<DecalKind, ReactNode> = {
  smiley: (
    <>
      <circle cx="50" cy="50" r="38" fill="var(--pink)" />
      <ellipse cx="38" cy="43" rx="4.5" ry="6.5" fill="var(--ink)" />
      <ellipse cx="62" cy="43" rx="4.5" ry="6.5" fill="var(--ink)" />
      <path d="M33 59 Q50 75 67 59" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="29" cy="56" rx="5" ry="3" fill="#ff6f9f" opacity=".7" />
      <ellipse cx="71" cy="56" rx="5" ry="3" fill="#ff6f9f" opacity=".7" />
    </>
  ),
  star: <path d={shapes.star} fill="var(--blue)" stroke="var(--blue)" strokeWidth="6" strokeLinejoin="round" />,
  heart: <path d={shapes.heart} fill="var(--red)" />,
  sparkle: <path d={SPARK} fill="var(--pink)" />,
};

interface Props {
  kind: DecalKind;
  size: number;
  rotate: number;
  style: CSSProperties;
}

export function Decal({ kind, size, rotate, style }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  useDrag(ref);
  return (
    <span
      ref={ref}
      data-drag
      className="decal"
      aria-hidden="true"
      style={{ ...style, width: size, height: size, rotate: `${rotate}deg` }}
    >
      <svg viewBox="-4 -4 108 108">
        <g fill="#fff" stroke="#fff" strokeWidth="14" strokeLinejoin="round">
          {outline[kind]}
        </g>
        {art[kind]}
        <ellipse cx="38" cy="26" rx="14" ry="5" fill="#fff" opacity=".35" transform="rotate(-28 38 26)" />
      </svg>
    </span>
  );
}
