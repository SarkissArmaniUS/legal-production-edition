import { useId } from "react";

/** ORDEN mark (three pillars) — vector version. Print/social media file: /public/logo-mark.svg */
export function LogoMark({ className = "" }: { className?: string }) {
  const id = `lm${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 390 585" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="585">
          <stop offset="0" stopColor="#f6e2b6" />
          <stop offset=".5" stopColor="#e3bd82" />
          <stop offset="1" stopColor="#b4834a" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path className="[transform-box:fill-box]" d="M5 210 78 157V500L5 465Z" />
        <path className="[transform-box:fill-box]" d="M135 95 250 5V555L193 577 135 535Z" />
        <path className="[transform-box:fill-box]" d="M315 187 385 150V460L315 503Z" />
      </g>
    </svg>
  );
}
