"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { logos } from "@/content/site";
import { Button } from "./Button";
import { founder } from "./data";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { k: "Founder", v: "Bharat Bajaj" },
  { k: "Tax agency", v: "FTA approved, TAN 30008239" },
  { k: "Licence", v: "No. 1543, SRTIP Sharjah" },
];

/**
 * About, led by the founder. His portrait is a WebGL plane in a teal duotone: point at it and a
 * circle of full colour opens under the cursor with a liquid edge, and the card tilts in 3D after
 * the pointer. The portrait opens from a mask as it scrolls in; the sentence above carries the
 * FTA mark, which grows as you scroll, then the bio, mission and vision rise in turn.
 */
export function About() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const gl = useRef<HTMLDivElement>(null);
  const chip = useRef<HTMLSpanElement>(null);
  const [live, setLive] = useState(false);

  // WebGL portrait, loaded once the section is close
  useEffect(() => {
    const host = gl.current;
    if (!host) return;
    let p: { dispose(): void } | undefined;
    let cancelled = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("./portrait-gl")
          .then(({ mountPortrait }) => mountPortrait(host, asset(founder.image), { reduced, onReady: () => setLive(true) }))
          .then((x) => (cancelled ? x.dispose() : (p = x)))
          .catch(() => {});
      },
      { rootMargin: "400px" },
    );
    io.observe(host);
    return () => {
      cancelled = true;
      io.disconnect();
      p?.dispose();
    };
  }, []);

  // 3D tilt after the pointer
  useEffect(() => {
    const c = card.current;
    if (!c || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rx = gsap.quickTo(c, "rotationX", { duration: 0.8, ease: "power3" });
    const ry = gsap.quickTo(c, "rotationY", { duration: 0.8, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 10);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    return () => {
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerleave", leave);
    };
  }, []);

  // Scroll: portrait mask, FTA chip, copy
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const frame = el.querySelector<HTMLElement>("[data-frame]")!;
      gsap.fromTo(frame, { clipPath: "inset(18% 14% 18% 14% round 30px)", scale: 0.92 }, { clipPath: "inset(0% 0% 0% 0% round 30px)", scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top 95%", end: "top 30%", scrub: 0.6 } });
      gsap.fromTo(chip.current, { width: "1.4em" }, { width: "4.6em", ease: "none", scrollTrigger: { trigger: chip.current, start: "top 85%", end: "top 35%", scrub: 0.6 } });
      gsap.fromTo(el.querySelectorAll("[data-up]"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el.querySelector("[data-copy]"), start: "top 75%", toggleActions: "play none none reverse" } });
      gsap.fromTo(el.querySelector("[data-name]"), { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: frame, start: "top 55%", toggleActions: "play none none reverse" } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="sec relative overflow-x-clip" aria-labelledby="about-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">About</p>
          <h2 id="about-title" data-split className="text-[clamp(32px,4.4vw,64px)] leading-[1.08] tracking-[-0.035em] lg:col-span-9">
            One team for licensing, banking, tax and compliance, led by an{" "}
            <span ref={chip} className="relative inline-block h-[0.9em] w-[4.6em] overflow-hidden rounded-full border border-silver bg-white align-[-0.08em]" role="img" aria-label={logos.fta.alt}>
              <img src={asset(logos.fta.src)} alt="" width={logos.fta.width} height={logos.fta.height} className="absolute left-[0.3em] top-1/2 h-[0.62em] w-auto max-w-none -translate-y-1/2" />
            </span>{" "}
            FTA-approved tax agent.
          </h2>
        </div>

        <div data-static className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-6">
          {/* Founder portrait */}
          <div className="[perspective:1200px] lg:col-span-5">
            <div ref={card} className="relative will-change-transform [transform-style:preserve-3d]">
              <div data-frame className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-[#012f31] shadow-[0_60px_100px_-50px_rgba(1,47,49,0.7)]">
                <img
                  src={asset(founder.image)}
                  alt={`${founder.name}, ${founder.role}`}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-[50%_15%] transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
                />
                <div ref={gl} aria-hidden className={`absolute inset-0 cursor-crosshair transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`} />
                <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#011f21]/85 to-transparent" />
                <span className="pointer-events-none absolute left-5 top-5 rounded-full bg-white/85 px-4 py-2 text-[13px] font-medium text-char backdrop-blur">Founder</span>
                <span className="pointer-events-none absolute right-5 top-5 hidden rounded-full bg-[#012f31]/60 px-3 py-2 text-[12px] text-white/85 backdrop-blur [@media(hover:hover)]:block">Hover for colour</span>
                <div className="pointer-events-none absolute inset-x-6 bottom-6 text-white md:inset-x-8 md:bottom-8">
                  <span className="block overflow-hidden">
                    <span data-name className="block text-[clamp(30px,3vw,44px)] font-medium leading-[1.05] tracking-[-0.03em]">
                      {founder.name}
                    </span>
                  </span>
                  <span className="mt-1 block text-[15px] text-white/75">{founder.role}</span>
                </div>
              </div>
              {/* Badge that floats in front of the card in 3D */}
              <span aria-hidden className="absolute -right-3 top-[38%] hidden rounded-[18px] bg-white px-4 py-3 shadow-[0_24px_50px_-20px_rgba(1,72,74,0.5)] [transform:translateZ(60px)] md:block lg:-right-8">
                <span className="block text-[28px] font-medium leading-none tracking-[-0.03em] text-[#01585a]">20 yrs</span>
                <span className="mt-1 block text-[12px] text-ash">finance and tax</span>
              </span>
            </div>
          </div>

          {/* Copy */}
          <div data-copy className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <span data-up aria-hidden className="abh-grad-text block text-[120px] leading-[0.5]">“</span>
            <p data-up className="mt-6 text-[clamp(20px,1.7vw,26px)] leading-[1.45] tracking-[-0.015em]">{founder.bio}</p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {[
                { k: "Our mission", v: founder.mission },
                { k: "Our vision", v: founder.vision },
              ].map((x) => (
                <div key={x.k} data-up className="rounded-[22px] bg-white/60 p-6 shadow-[0_0_0_1px_rgba(1,104,106,0.08)] backdrop-blur transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(1,104,106,0.2),0_30px_60px_-30px_rgba(1,72,74,0.4)]">
                  <p className="text-[14px] font-medium text-[#01686a]">{x.k}</p>
                  <p className="mt-2 text-[16px] leading-[1.5] text-char/80">{x.v}</p>
                </div>
              ))}
            </div>

            <dl data-up className="mt-12 grid border-t border-silver sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.k} className="border-b border-silver py-5 sm:border-b-0 sm:pr-6">
                  <dt className="text-[14px] text-ash">{f.k}</dt>
                  <dd className="mt-1 text-[17px]">{f.v}</dd>
                </div>
              ))}
            </dl>

            <div data-up className="mt-8">
              <Button
                href="/about-us/"
                variant="dark"
                size="sm"
                icon={
                  <span aria-hidden className="hbtn-dot">
                    <ArrowUpRight strokeWidth={2.2} />
                    <ArrowUpRight strokeWidth={2.2} />
                  </span>
                }
              >
                Meet the whole team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
