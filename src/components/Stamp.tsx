import { useRef } from "react";
import type { StampData } from "../data/stamps";
import { raise, useDrag } from "../lib/drag";
import { place } from "../lib/place";
import { TornFace } from "./TornFace";

interface Props {
  stamp: StampData;
  index: number;
  open: boolean;
  onToggle: (el: HTMLElement) => void;
}

export function Stamp({ stamp, index, open, onToggle }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const wasDragged = useDrag(ref);

  return (
    <button
      ref={ref}
      type="button"
      data-drag
      className={`tag at s-${stamp.fill}${stamp.big ? " big" : ""}${open ? " is-on" : ""}`}
      style={place(stamp)}
      aria-label={`${stamp.title}: ${stamp.caption}`}
      aria-expanded={open}
      onClick={() => {
        const el = ref.current;
        if (!el || wasDragged()) return;
        el.style.zIndex = String(raise());
        onToggle(el);
      }}
    >
      <TornFace seed={31 + index * 97}>
        <i>[{stamp.num}]</i>
        {stamp.title}
        <small>{stamp.caption}</small>
      </TornFace>
      {stamp.tape && <i className="tape" style={stamp.tape} />}
    </button>
  );
}
