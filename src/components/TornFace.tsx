import { useMemo, type ReactNode } from "react";
import { torn } from "../lib/random";

export function TornFace({ seed, children }: { seed: number; children: ReactNode }) {
  const clipPath = useMemo(() => torn(seed), [seed]);
  return (
    <span className="face ink" style={{ clipPath }}>
      {children}
    </span>
  );
}
