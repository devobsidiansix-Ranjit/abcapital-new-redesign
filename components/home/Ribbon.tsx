"use client";

import { useId } from "react";
import { infinityPath } from "./ribbon-path";

const STILL = infinityPath(600, 300);

/** Still infinity ribbon drawing (used faintly behind the contact section). */
export function RibbonStill({ className = "", faint = false }: { className?: string; faint?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 600 300" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="600" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7d8286" />
          <stop offset="0.28" stopColor="#f3f4f5" />
          <stop offset="0.5" stopColor="#9da3a7" />
          <stop offset="0.72" stopColor="#eceeef" />
          <stop offset="1" stopColor="#80868a" />
        </linearGradient>
      </defs>
      <g opacity={faint ? 0.14 : 1}>
        <path d={STILL} stroke="#0e0e0f" strokeWidth="30" strokeLinejoin="round" opacity="0.5" transform="translate(0 6)" />
        <path d={STILL} stroke={`url(#s${id})`} strokeWidth="26" strokeLinejoin="round" />
        <path d={STILL} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" transform="translate(0 -9)" />
        <path d={STILL} stroke="#e58a57" strokeWidth="2.5" transform="translate(0 7)" />
      </g>
    </svg>
  );
}
