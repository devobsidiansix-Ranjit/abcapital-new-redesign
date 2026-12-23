"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { statementParts } from "./data";

gsap.registerPlugin(ScrollTrigger);

const RING = "TEN YEARS OF EXPERIENCE · AB CAPITAL · DUBAI · ";

/**
 * The big statement, ten years in one sentence. A seal turns beside it: "10+" inside a ring of
 * text that spins as you scroll. As the sentence scrolls through, its words light up one by one
 * and small photos open inside the line between them. Point at a photo and its picture zooms while
 * a larger print of it lifts out above the line, without moving the words around it.
 */
export function Statement() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const pieces = Array.from(el.querySelectorAll<HTMLElement>("[data-word], [data-pill]"));
      // The whole sentence is held on screen while it lights up: the block pins in the middle of
      // the viewport for the length of the reveal. If it is taller than the screen (very short
      // windows) it scrubs in place instead, finishing while its last line is still well in view.
      const block = el.querySelector<HTMLElement>("[data-block]")!;
      const fits = block.offsetHeight < innerHeight * 0.92;
      const tl = gsap.timeline({
        scrollTrigger: fits
          ? { trigger: block, start: "center center", end: "+=90%", pin: true, pinSpacing: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true }
          : { trigger: el.querySelector("[data-text]"), start: "top 85%", end: "bottom 85%", scrub: 0.6 },
      });
      pieces.forEach((p, i) => {
        if (p.hasAttribute("data-pill")) tl.fromTo(p, { "--o": 0 }, { "--o": 1, duration: 0.5, ease: "power2.out" }, i * 0.1);
        else tl.fromTo(p, { opacity: 0.14, y: 14, filter: "blur(5px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.3, ease: "none" }, i * 0.1);
      });
      gsap.fromTo(el.querySelector("[data-ring]"), { rotate: -90 }, { rotate: 270, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(el.querySelector("[data-seal]"), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 40%", scrub: 0.6 } });
      gsap.fromTo(el.querySelector("[data-orb]"), { yPercent: -30, rotate: 0 }, { yPercent: 30, rotate: 120, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  let n = 0;
  return (
    <section ref={root} className="sec relative overflow-x-clip" aria-label="Ten years of experience">
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -right-[10vw] top-1/2 h-[60vw] w-[60vw] -translate-y-1/2 rounded-full bg-[conic-gradient(from_90deg,rgba(70,199,182,0.25),rgba(1,104,106,0.05),rgba(70,199,182,0.25))] opacity-70 [mask-image:radial-gradient(closest-side,#000_55%,transparent)]"
      />
      <div data-block className="wrap relative">
        <div className="flex items-center justify-between gap-6">
          <p className="t-eyebrow text-ash">10+ years of experience</p>
          {/* The seal: 10+ inside a ring of turning text */}
          <div data-seal aria-hidden className="relative grid size-[110px] shrink-0 place-items-center md:size-[150px]">
            <svg data-ring viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
              <defs>
                <path id="st-ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text className="fill-[#01585a] text-[15.5px] font-medium tracking-[0.18em]">
                <textPath href="#st-ring">{RING + RING}</textPath>
              </text>
            </svg>
            <span className="abh-grad-text relative text-[38px] font-medium leading-none tracking-[-0.05em] md:text-[52px]">10+</span>
          </div>
        </div>

        <p data-text className="mt-6 max-w-[28ch] text-[clamp(28px,min(4vw,7.4vh),60px)] font-medium leading-[1.12] tracking-[-0.035em] md:mt-2">
          {statementParts.map((part, pi) => {
            if ("img" in part) {
              const k = n++;
              return (
                <span key={pi} data-pill className="st-pill group relative mx-[0.12em] inline-block h-[0.82em] align-[-0.1em]" style={{ "--o": 1 } as CSSProperties}>
                  <span className="absolute inset-0 overflow-hidden rounded-full bg-[#dfeeea] shadow-[0_10px_30px_-12px_rgba(1,72,74,0.45)]">
                    <img src={asset(part.img)} alt="" loading="lazy" className="st-pill-img h-full w-full object-cover" />
                  </span>
                  {/* Larger print that lifts out above the line on hover */}
                  <span aria-hidden className={`st-pop pointer-events-none absolute bottom-[120%] z-20 hidden h-[4.2em] w-[3.4em] overflow-hidden rounded-[0.3em] shadow-[0_40px_80px_-30px_rgba(1,47,49,0.7)] md:block ${k % 2 ? "right-0 origin-bottom-right" : "left-0 origin-bottom-left"}`}>
                    <img src={asset(part.img)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </span>
                  <span className="sr-only">{part.alt}</span>
                </span>
              );
            }
            return part.t.split(" ").map((w, wi) => (
              <span key={`${pi}-${wi}`} data-word className={`inline-block ${part.hi ? "abh-grad-text" : ""}`}>
                {w}&nbsp;
              </span>
            ));
          })}
        </p>
      </div>
    </section>
  );
}
