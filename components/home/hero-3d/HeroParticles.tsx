"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHATSAPP_LINK } from "@/content/site";
import { Button } from "../Button";
import type { HeroScene } from "./hero-scene";
import { proof } from "../data";

gsap.registerPlugin(ScrollTrigger);

const hidden = { opacity: 0, visibility: "hidden" as const };
const headline = "mt-5 text-[clamp(36px,4.1vw,60px)] font-medium leading-[1.04] tracking-[-0.032em] text-balance";
const figures = [proof.lead, ...proof.more.filter((f) => f.label !== "nationalities served")]
  .slice(0, 3)
  .map((f) => ({ label: f.label, value: typeof f.value === "number" ? f.value.toLocaleString("en-US") + ("suffix" in f ? f.suffix : "") : f.value }));
const steps = ["World", "Dubai", "Prices"];
const stepOn = [
  "group-data-[step=0]/hero:text-white",
  "group-data-[step=1]/hero:text-white",
  "group-data-[step=2]/hero:text-white",
];

/**
 * ARCHIVED. The Three.js particle hero, kept here for reuse. The home page now uses
 * components/home/Hero.tsx (photo background). To bring this one back, import
 * `HeroParticles` from "@/components/home/hero-3d/HeroParticles" in app/(site)/page.tsx
 * and render it in place of `<Hero />`.
 *
 * Sticky three-screen hero. A Three.js particle cloud morphs with the scroll:
 * globe (clients from 50+ nationalities) -> Dubai skyline -> "596" (services priced).
 * The captions change with it. Without WebGL the text still tells the same story.
 */
export function HeroParticles() {
  const root = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = root.current;
    const stage = host.current;
    if (!el || !stage) return;
    const q = gsap.utils.selector(el);
    let scene: HeroScene | null = null;
    let cancelled = false;
    let progress = 0;

    if (document.createElement("canvas").getContext("webgl2")) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      import("./hero-scene")
        .then(({ mountHero }) => mountHero(stage, { mobile: window.innerWidth < 768, reduced, onReady: () => setLive(true) }))
        .then((s) => {
          if (cancelled) return s.dispose();
          scene = s;
          s.setProgress(progress);
        })
        .catch(() => {});
    }

    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          progress = self.progress;
          scene?.setProgress(progress);
          el.dataset.step = String(progress < 0.33 ? 0 : progress < 0.64 ? 1 : 2);
        },
      },
    });
    tl.to(q("[data-a]"), { autoAlpha: 0, y: -50, duration: 0.12, ease: "power1.in" }, 0.05)
      .to(q("[data-cue]"), { autoAlpha: 0, duration: 0.05 }, 0.02)
      .fromTo(q("[data-b]"), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.3)
      .to(q("[data-b]"), { autoAlpha: 0, y: -50, duration: 0.1, ease: "power1.in" }, 0.52)
      .fromTo(q("[data-c]"), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.72)
      .fromTo(q("[data-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, 0);

    return () => {
      cancelled = true;
      tl.scrollTrigger?.kill();
      tl.kill();
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={root} data-step="0" className="group/hero relative h-[260vh] bg-char text-white md:h-[320vh]" aria-labelledby="hero-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_28%,rgba(229,138,87,0.13),transparent_70%)] md:bg-[radial-gradient(45%_60%_at_70%_48%,rgba(229,138,87,0.12),transparent_70%)]"
        />
        <div ref={host} aria-hidden className={`absolute inset-0 transition-opacity duration-[1400ms] ${live ? "opacity-100" : "opacity-0"}`} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-char via-char/70 to-transparent md:h-40 md:via-transparent" />

        <div className="wrap relative flex h-full flex-col justify-end pb-28 md:justify-center md:pb-0 md:pt-16">
          <div className="relative md:max-w-[min(560px,44vw)]">
            {/* 01 World */}
            <div data-a>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-3 pr-4 text-[12px] font-medium uppercase tracking-[0.1em] text-sand backdrop-blur-sm">
                <span aria-hidden className="relative flex size-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-copper/70 motion-reduce:animate-none" />
                  <span className="relative size-1.5 rounded-full bg-copper" />
                </span>
                Clients from 50+ nationalities
              </p>
              <h1 id="hero-title" className={headline}>
                <span className="block">Set up in the UAE.</span>
                <span className="block text-white/50">Every fee published.</span>
              </h1>
              <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-sand md:text-[17px]">
                596 services priced in AED. Each quote shows the authority fee and our fee on separate lines.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#contact" variant="primary">
                  Price my setup
                </Button>
                <Button href={WHATSAPP_LINK} external variant="ghost" className="text-white hover:bg-white hover:text-char">
                  Ask on WhatsApp
                </Button>
              </div>
              <dl className="mt-10 hidden max-w-[460px] grid-cols-3 border-t border-white/10 pt-5 md:grid">
                {figures.map((f) => (
                  <div key={f.label} className="pr-4">
                    <dt className="sr-only">{f.label}</dt>
                    <dd className="text-[22px] font-medium leading-none tracking-[-0.02em] text-white">{f.value}</dd>
                    <dd className="mt-2 text-[13px] leading-[1.35] text-white/50">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 02 Dubai */}
            <div data-b className="absolute inset-x-0 top-1/2 -translate-y-1/2 max-md:top-auto max-md:bottom-0 max-md:translate-y-0" style={hidden}>
              <p className="t-eyebrow text-copper">02 · Dubai</p>
              <p className={`${headline} max-w-[14ch]`}>Mainland, free zone or offshore.</p>
              <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-sand md:text-[17px]">
                2,500+ activities on the mainland and 1,500+ in the free zones. One team registers you in any of them.
              </p>
            </div>

            {/* 03 Prices */}
            <div data-c className="absolute inset-x-0 top-1/2 -translate-y-1/2 max-md:top-auto max-md:bottom-0 max-md:translate-y-0" style={hidden}>
              <p className="t-eyebrow text-copper">03 · Prices</p>
              <p className={`${headline} max-w-[13ch]`}>596 services, priced in AED.</p>
              <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-sand md:text-[17px]">The authority fee and our fee, on separate lines, before you commit.</p>
              <Link
                href="/business-setup-cost-in-dubai-mastersheet/"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-[16px] font-medium underline decoration-rule underline-offset-4 hover:decoration-copper"
              >
                See every price →
              </Link>
            </div>
          </div>
        </div>

        {/* Step counter with scroll progress */}
        <div className="wrap pointer-events-none absolute inset-x-0 bottom-8 hidden justify-end md:flex">
          <div className="relative">
            <ol className="flex gap-6 text-[13px] tracking-[0.04em]">
              {steps.map((s, i) => (
                <li key={s} className={`flex items-center gap-2 text-white/35 transition-colors duration-[350ms] ${stepOn[i]}`}>
                  <span className="text-copper">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <span aria-hidden className="absolute -bottom-3 left-0 h-px w-full bg-rule" />
            <span aria-hidden data-progress className="absolute -bottom-3 left-0 h-px w-full origin-left scale-x-0 bg-copper" />
          </div>
        </div>

        {/* Scroll cue */}
        <div data-cue aria-hidden className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-sand md:flex">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-rule">
            <span className="abh-cue absolute inset-x-0 top-0 h-1/2 bg-copper" />
          </span>
        </div>
      </div>
    </section>
  );
}
