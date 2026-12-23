"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { extras } from "./data";

gsap.registerPlugin(ScrollTrigger);

/** Pointer position as CSS variables, for the soft light that follows the mouse. */
const track = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/**
 * Two compact feature cards: e-invoicing through the ASP partner and the licence quiz.
 * When the section arrives the cards open upward out of a mask one after the other and their
 * contents follow; scrolling back above closes them again. Each card has a slowly moving gradient
 * and a light that follows the pointer.
 */
export function Extras() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-ex]", el);
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "expo.out" },
      });
      cards.forEach((card, i) => {
        const at = i * 0.14;
        tl.fromTo(card, { clipPath: "inset(100% 0% 0% 0% round 28px)", y: 60 }, { clipPath: "inset(0% 0% 0% 0% round 28px)", y: 0, duration: 1.3 }, at)
          .fromTo(card.querySelectorAll("[data-in]"), { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.06 }, at + 0.25)
          .fromTo(card.querySelector("[data-badge]"), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 1.2, ease: "back.out(1.8)" }, at + 0.35);
      });
      ScrollTrigger.create({
        trigger: el, start: "top 78%",
        onEnter: () => tl.timeScale(1).play(),
        onLeaveBack: () => tl.timeScale(1.6).reverse(),
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative py-10 md:py-14" aria-label="E-invoicing and licence quiz">
      <ul data-static className="wrap grid gap-5 md:grid-cols-2">
        {extras.map((x, i) => {
          const dark = i === 0;
          return (
            <li key={x.href}>
              <Link
                href={x.href}
                data-ex
                onPointerMove={track}
                className={`ex-card group relative isolate flex h-full flex-col overflow-hidden rounded-[28px] p-7 lg:p-9 ${dark ? "ex-dark text-white" : "ex-light text-char"}`}
              >
                <span aria-hidden className="ex-blob ex-blob-a" />
                <span aria-hidden className="ex-blob ex-blob-b" />
                <span aria-hidden className="ex-follow" />

                <div className="flex items-start justify-between gap-6">
                  <span className="overflow-hidden">
                    <span data-in className={`inline-flex rounded-full px-3 py-1 text-[12px] tracking-[0.08em] uppercase ${dark ? "bg-white/12 text-white/85" : "bg-white/80 text-[#01686a]"}`}>
                      {x.tag}
                    </span>
                  </span>
                  {/* Small animated badge */}
                  <span data-badge aria-hidden className={`ex-badge relative grid size-16 shrink-0 place-items-center rounded-full ${dark ? "bg-white/10 text-white" : "bg-white text-[#01686a] shadow-[0_14px_30px_-16px_rgba(1,72,74,0.5)]"}`}>
                    <svg viewBox="0 0 64 64" className="ex-orbit absolute inset-0">
                      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 5" />
                      <circle cx="32" cy="2" r="3" fill={dark ? "#b9f3e8" : "#12a39a"} />
                    </svg>
                    {dark ? <FileCheck2 size={22} /> : <span className="text-[15px] font-medium tracking-[-0.02em]">60s</span>}
                  </span>
                </div>

                <span className="mt-6 block overflow-hidden pb-[0.08em]">
                  <span data-in className="block max-w-[22ch] text-[clamp(24px,2.2vw,32px)] leading-[1.12] tracking-[-0.03em]">
                    {x.title}
                  </span>
                </span>
                <span className="mt-3 block overflow-hidden">
                  <span data-in className={`block max-w-[48ch] text-[15.5px] leading-[1.55] ${dark ? "text-white/70" : "text-ash"}`}>{x.text}</span>
                </span>

                <span className="mt-auto block overflow-hidden pt-7">
                  <span data-in className="flex items-center justify-between gap-3">
                    <span className="relative text-[16px] font-medium">
                      {x.cta}
                      <span aria-hidden className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 ${dark ? "bg-white" : "bg-[#01686a]"}`} />
                    </span>
                    <span
                      aria-hidden
                      className={`grid size-11 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 ${dark ? "bg-white text-[#01585a]" : "bg-[#01686a] text-white"}`}
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
