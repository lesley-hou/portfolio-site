import type { CSSProperties } from "react";

export interface Placement {
  x: string;
  y: string;
  mx: string;
  my: string;
  r?: number;
}

export const place = ({ x, y, mx, my, r = 0 }: Placement) =>
  ({ "--x": x, "--y": y, "--mx": mx, "--my": my, "--r": `${r}deg` }) as CSSProperties;
