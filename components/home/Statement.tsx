"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { statementParts } from "./data";

gsap.registerPlugin(ScrollTrigger);

const RING = "TEN YEARS OF EXPERIENCE · AB CAPITAL · DUBAI · ";
/** Background photo, as in the hero: work over Dubai's free zones at golden hour, the Burj Khalifa behind. */
const BG = "/wp-content/uploads/2026/10/Golden-Hour-Workday-Over-Dubai.webp";

/**
 * The big statement, ten years in one sentence. A seal turns beside it: "10+" inside a ring of
 * text that spins as you scroll. As the sentence scrolls through, its words light up one by one
 * and small photos open inside the line between them. Point at a photo and its picture zooms while
 * a larger print of it lifts out above the line, without moving the words around it.
 * It sits on a large rounded panel, after the A&A reference: the photo of work over Dubai at golden
 * hour fills the panel under a navy, blue and green gradient (deep navy under the text, light over the
 * skyline on the right), with the sentence in white. The photo drifts through the panel as you scroll (parallax).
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
      // Parallax: the photo is taller than the panel and travels down through it over the whole section,
      // still moving while the sentence is held in place, so the skyline drifts behind the words
      gsap.fromTo(el.querySelector("[data-stbg] img"), { scale: 1.08, yPercent: -10 }, { scale: 1, yPercent: 10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(el.querySelector("[data-stbg]"), { autoAlpha: 0 }, { autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.6 } });
      gsap.fromTo(el.querySelector("[data-seal]"), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 40%", scrub: 0.6 } });
    });
    return () => mm.revert();
  }, []);

  let n = 0;
  return (
    <section ref={root} className="st-dark sec relative overflow-x-clip" aria-label="Ten years of experience">
      <div data-block className="wrap relative isolate">
        {/* Panel behind the block: the photo, always visible, under the reference's navy, blue and green */}
        <div data-stbg data-static aria-hidden className="pointer-events-none absolute -inset-y-12 left-1/2 -z-10 w-[calc(100vw-24px)] max-w-[1480px] -translate-x-1/2 overflow-hidden rounded-[28px] shadow-[0_50px_110px_-60px_rgba(4,29,45,0.85)] md:-top-16 md:-bottom-24 md:w-[calc(100vw-48px)] md:rounded-[32px]">
          <img src={asset(BG)} alt="" loading="lazy" className="absolute inset-x-0 -top-[14%] h-[128%] w-full max-w-none object-cover object-[55%_70%] will-change-transform md:object-[60%_58%]" />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,29,45,0.95)_0%,rgba(4,29,45,0.9)_48%,rgba(0,87,165,0.42)_74%,rgba(29,120,60,0.18)_100%)] md:bg-[linear-gradient(90deg,rgba(4,29,45,0.95)_0%,rgba(4,29,45,0.86)_34%,rgba(0,87,165,0.42)_58%,rgba(0,87,165,0.1)_80%,rgba(37,171,74,0.06)_100%)]" />
          <span className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(4,29,45,0.25)_0%,transparent_28%,transparent_72%,rgba(4,29,45,0.35)_100%)] md:block" />
        </div>

        <div className="flex items-center justify-between gap-6">
          <p className="t-eyebrow text-white/70">10+ years of experience</p>
          {/* The seal: 10+ inside a ring of turning text */}
          <div data-seal aria-hidden className="relative grid size-[110px] shrink-0 place-items-center rounded-full bg-white/85 shadow-[0_20px_50px_-24px_rgba(1,47,49,0.55)] backdrop-blur-md md:size-[150px]">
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

        <p data-text className="mt-6 max-w-[28ch] text-white text-[clamp(28px,min(4vw,7.4vh),60px)] font-medium leading-[1.12] tracking-[-0.035em] md:mt-2">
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

        {/* Phones: room under the sentence where the photo shows clear */}
        <div aria-hidden className="h-[220px] md:hidden" />
      </div>
    </section>
  );
}
