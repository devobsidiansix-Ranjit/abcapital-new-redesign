"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { infinityPath } from "./ribbon-path";

gsap.registerPlugin(ScrollTrigger);

const D = infinityPath(1200, 260, 240);

/** A copper line that draws the infinity mark once when the footer comes into view. */
export function FooterMark() {
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        path.current,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut", scrollTrigger: { trigger: path.current, start: "top 85%", toggleActions: "play none none reverse" } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="my-16 lg:my-24" aria-hidden>
      <svg viewBox="0 0 1200 260" className="h-auto w-full" fill="none">
        <path d={D} stroke="#d3d7da" strokeWidth="1" />
        <path ref={path} d={D} pathLength={1} stroke="#12a39a" strokeWidth="1.5" strokeDasharray="1 1" strokeDashoffset="0" />
      </svg>
    </div>
  );
}
