"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { asset } from "@/lib/asset";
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
 * contents follow; scrolling back above closes them again. Each card sits on a photo that matches
 * its headline: the photo shows clear at the top and the text sits at the foot on a plain dark fade, with a light that
 * follows the pointer; the photo settles from a zoom as the card opens, drifts with the scroll
 * (parallax) and eases in on hover.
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
          .fromTo(card.querySelector("[data-exbg]"), { scale: 1.25 }, { scale: 1, duration: 1.8 }, at)
          .fromTo(card.querySelector("[data-badge]"), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 1.2, ease: "back.out(1.8)" }, at + 0.35);
      });
      // Parallax: each photo drifts against the scroll the whole time its card is on screen
      cards.forEach((card) => {
        gsap.fromTo(card.querySelector("[data-expar]"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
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
          const invoice = i === 0;
          return (
            <li key={x.href}>
              <Link
                href={x.href}
                data-ex
                onPointerMove={track}
                className="ex-card group relative isolate flex h-full min-h-[460px] flex-col overflow-hidden rounded-[28px] bg-[#0b1f2e] p-7 text-white md:min-h-[500px] lg:p-9"
              >
                {/* Photo that matches the headline, with a light neutral shade for the text */}
                <span aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
                  {/* Taller than the card, so it can drift with the scroll (parallax) */}
                  <span data-expar className="absolute inset-x-0 -inset-y-[12%] block">
                    <span className="block h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105">
                      <img data-exbg src={asset(x.image)} alt="" loading="lazy" className={`h-full w-full object-cover ${x.pos}`} />
                    </span>
                  </span>
                </span>
                <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,18,28,0.3)_0%,rgba(6,18,28,0.04)_24%,rgba(6,18,28,0.5)_46%,rgba(6,18,28,0.86)_68%,rgba(6,18,28,0.9)_100%)]" />
                <span aria-hidden className="ex-follow" />

                <div className="flex items-start justify-between gap-6">
                  <span className="overflow-hidden">
                    <span data-in className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[12px] tracking-[0.08em] text-white uppercase backdrop-blur-sm">
                      {x.tag}
                    </span>
                  </span>
                  {/* Small animated badge */}
                  <span data-badge aria-hidden className="ex-badge relative grid size-16 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm">
                    <svg viewBox="0 0 64 64" className="ex-orbit absolute inset-0">
                      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 5" />
                      <circle cx="32" cy="2" r="3" fill="#b9f3e8" />
                    </svg>
                    {invoice ? <FileCheck2 size={22} /> : <span className="text-[15px] font-medium tracking-[-0.02em]">60s</span>}
                  </span>
                </div>

                <span className="mt-auto block overflow-hidden pt-28 pb-[0.08em]">
                  <span data-in className="block max-w-[22ch] text-[clamp(24px,2.2vw,32px)] leading-[1.12] tracking-[-0.03em] [text-shadow:0_2px_18px_rgba(0,0,0,0.35)]">
                    {x.title}
                  </span>
                </span>
                <span className="mt-3 block overflow-hidden">
                  <span data-in className="block max-w-[48ch] text-[15.5px] leading-[1.55] text-white/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.4)]">{x.text}</span>
                </span>

                <span className="block overflow-hidden pt-7">
                  <span data-in className="flex items-center justify-between gap-3">
                    <span className="relative text-[16px] font-medium">
                      {x.cta}
                      <span aria-hidden className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 bg-white`} />
                    </span>
                    <span
                      aria-hidden
                      className={`grid size-11 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 bg-white text-[#01585a]`}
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
