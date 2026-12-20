import type { CSSProperties, ReactNode } from "react";

interface Props {
  k: number;
  front?: ReactNode;
  back?: ReactNode;
  children?: ReactNode;
}

export function Strip({ k, front, back, children }: Props) {
  return (
    <div className="strip" style={{ "--k": k } as CSSProperties}>
      <div className="side front">
        <div className="slice">{front}</div>
        <div className="shade" />
      </div>
      <div className="side back">
        <div className="slice">{back}</div>
        <div className="shade" />
      </div>
      {children}
    </div>
  );
}
