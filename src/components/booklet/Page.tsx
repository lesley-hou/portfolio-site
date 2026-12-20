import type { ReactNode } from "react";

interface PageProps {
  left?: boolean;
  n: string;
  kind?: string;
  title?: string;
  deco?: ReactNode;
  children: ReactNode;
}

export function Page({ left, n, kind, title, deco, children }: PageProps) {
  return (
    <div className={`page${left ? " bk" : ""}${kind ? ` ${kind}` : ""}`}>
      <div className="pin">
        <header className="ph">
          <span>lesley hou</span>
          <span>p. {n}</span>
        </header>
        {title ? (
          <h3 className="pt">
            {title}
            <i>.</i>
          </h3>
        ) : (
          <div className="pt-gap" />
        )}
        {children}
      </div>
      {deco}
    </div>
  );
}
