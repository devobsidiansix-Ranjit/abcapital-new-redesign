"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const LenisContext = createContext<Lenis | null>(null);

/** Access the shared Lenis instance (null until mounted, or when reduced motion is on). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Wraps the whole site in Lenis smooth scrolling.
 * One instance for every route, skipped for users who prefer reduced motion.
 * Add `data-lenis-prevent` to any inner scroll area (modals, menus) to keep native scrolling there.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;

    const start = () => {
      if (instance || mq.matches) return;
      instance = new Lenis({ anchors: true, autoRaf: true });
      setLenis(instance);
    };
    const stop = () => {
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
