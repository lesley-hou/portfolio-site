import { useId } from "react";
import { faxDate } from "../lib/clock";

// [lh] in jetbrains mono bold, centred on (120, -36)
const MONOGRAM =
  "M18.5 11V-83H46.5V-71.5H31V-0.5H46.5V11ZM98.4 0Q93 0 89 -2.2Q84.9 -4.4 82.6 -8.4Q80.3 -12.5 80.3 -17.8V-61.7H62.7V-73H92.8V-17.8Q92.8 -14.8 94.6 -13.1Q96.3 -11.3 99.3 -11.3H115.9V0ZM127.7 0V-73H140.2V-55L139.9 -44.5H140.1Q140.8 -49.3 143.9 -52.2Q147.8 -56 154.7 -56Q162.8 -56 167.7 -50.6Q172.5 -45.2 172.5 -36.1V0H160V-34.8Q160 -39.8 157.4 -42.5Q154.8 -45.2 150.1 -45.2Q145.5 -45.2 142.8 -42.4Q140.2 -39.6 140.2 -34.4V0ZM193.5 11V-0.5H209V-71.5H193.5V-83H221.5V11Z";

export function Monogram({ fill }: { fill: string }) {
  return <path d={MONOGRAM} fill={fill} />;
}

export function Mark({ className, color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="14 -87 212 102" aria-hidden="true">
      <Monogram fill={color} />
    </svg>
  );
}

export const SPARK = "M50 8C53 36 64 47 92 50C64 53 53 64 50 92C47 64 36 53 8 50C36 47 47 36 50 8Z";

export function Spark({ className, color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="2 2 96 96" aria-hidden="true">
      <path d={SPARK} fill={color} />
    </svg>
  );
}

const CANCEL = [6, 17, 28, 39, 50].map((y) => `M0 ${y}q3.5 -3 7 0${"t7 0".repeat(8)}`).join("");

export function Cancel({ className, color }: { className?: string; color: string }) {
  return (
    <svg className={className} viewBox="0 0 63 56" aria-hidden="true">
      <path d={CANCEL} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
}

export function DateStamp({ color }: { color: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke={color}>
      <defs>
        <path id={`${id}r`} d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
      </defs>
      <circle cx="60" cy="60" r="53" strokeWidth="3" />
      <circle cx="60" cy="60" r="31" strokeWidth="1.5" />
      <text fill={color} stroke="none" fontFamily="Space Mono" fontSize="9" fontWeight="700" letterSpacing="2">
        <textPath href={`#${id}r`}>LESLEY HOU · BOSTON, MA · USA · </textPath>
      </text>
      <text
        x="60"
        y="56"
        textAnchor="middle"
        fill={color}
        stroke="none"
        fontFamily="Space Mono"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing=".5"
      >
        {faxDate().toUpperCase()}
      </text>
      <g transform="translate(60 75) scale(.1) translate(-120 36)">
        <Monogram fill={color} />
      </g>
    </svg>
  );
}
