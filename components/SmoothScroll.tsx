"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<Lenis | null>(null);

/** Access the shared Lenis instance (null until mounted, or when reduced motion is on). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Wraps the whole site in Lenis smooth scrolling, driven by the GSAP ticker so
 * ScrollTrigger and Lenis read the same frame. Touch scrolling stays native
 * (Lenis only smooths wheel input). Skipped for users who prefer reduced motion.
 * Add `data-lenis-prevent` to any inner scroll area (modals, menus) to keep native scrolling there.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;
    const tick = (time: number) => instance?.raf(time * 1000);

    const start = () => {
      if (instance || mq.matches) return;
      instance = new Lenis({ anchors: { offset: -72 }, lerp: 0.12, autoRaf: false });
      instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    };
    const stop = () => {
      gsap.ticker.remove(tick);
      instance?.destroy();
      instance = null;
      setLenis(null);
    };
    const onChange = () => (mq.matches ? stop() : start());

    start();
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
