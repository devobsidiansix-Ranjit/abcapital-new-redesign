"use client";

import { useEffect, useRef, type PointerEvent as RPointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { proof } from "./data";

gsap.registerPlugin(ScrollTrigger);

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Which edge the pointer crossed, as the clip that hides the photo behind that edge. */
function edgeClip(e: RPointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  if (Math.abs(x) > Math.abs(y)) return x < 0 ? "inset(0% 100% 0% 0% round 24px)" : "inset(0% 0% 0% 100% round 24px)";
  return y < 0 ? "inset(0% 0% 100% 0% round 24px)" : "inset(100% 0% 0% 0% round 24px)";
}

/** One figure. It counts up when it scrolls in; pointing at it floods it with a photo from the edge you came in by. */
function Tile({ m }: { m: (typeof proof.more)[number] }) {
  const enter = (e: RPointerEvent<HTMLLIElement>) => {
    const f = e.currentTarget.querySelector("[data-photo]");
    gsap.fromTo(f, { clipPath: edgeClip(e) }, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 0.8, ease: "expo.out", overwrite: true });
  };
  const leave = (e: RPointerEvent<HTMLLIElement>) => {
    gsap.to(e.currentTarget.querySelector("[data-photo]"), { clipPath: edgeClip(e), duration: 0.6, ease: "expo.out", overwrite: true });
    gsap.to(e.currentTarget.querySelector("[data-photo] img"), { x: 0, y: 0, duration: 0.8, ease: "power3" });
  };
  const move = (e: RPointerEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget.querySelector("[data-photo] img"), { x: ((e.clientX - r.left) / r.width - 0.5) * -24, y: ((e.clientY - r.top) / r.height - 0.5) * -24, duration: 0.8, ease: "power3" });
  };

  return (
    <li
      data-tile
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerMove={move}
      className={`group relative isolate flex min-h-[210px] flex-col overflow-hidden rounded-[24px] bg-white/65 p-6 shadow-[0_0_0_1px_rgba(1,104,106,0.09)] backdrop-blur md:min-h-[240px] md:p-7`}
    >
      <span data-photo aria-hidden className="absolute inset-0 -z-10 overflow-hidden" style={{ clipPath: "inset(100% 0% 0% 0% round 24px)" }}>
        <img src={asset(m.image)} alt="" loading="lazy" className="absolute -inset-[16px] h-[calc(100%+32px)] w-[calc(100%+32px)] max-w-none object-cover" />
        <span className="absolute inset-0 bg-[linear-gradient(160deg,rgba(1,31,33,0.55)_0%,rgba(1,40,42,0.85)_100%)]" />
      </span>
      <span className="tnum flex items-baseline text-[clamp(40px,4vw,60px)] font-medium leading-none tracking-[-0.04em] transition-colors duration-500 group-hover:text-white">
        <span data-count={m.n}>{m.n.toLocaleString("en-US")}</span>
        <span className="abh-grad-text ml-0.5 transition-[filter] duration-500 group-hover:brightness-150">{m.suffix}</span>
      </span>
      <span className="mt-3 block text-[17px] font-medium tracking-[-0.01em] transition-colors duration-500 group-hover:text-white">{m.label}</span>
      <span className="mt-auto block pt-6 text-[14px] leading-[1.5] text-ash transition-colors duration-500 group-hover:text-white/80">{m.text}</span>
    </li>
  );
}

/**
 * Proof: ten years in numbers. The lead figure's digits roll into place; the tiles rise in a wave
 * and count up from zero. Point at a tile and one of our photos floods it from the side you came
 * in by, drifting against the cursor, and the figure turns white over it.
 */
export function Proof() {
  const root = useRef<HTMLElement>(null);
  const big = useRef<HTMLParagraphElement>(null);
  const text = proof.lead.value.toLocaleString("en-US");

  useEffect(() => {
    const el = root.current;
    const b = big.current;
    if (!el || !b) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      b.querySelectorAll<HTMLElement>("[data-d]").forEach((c, i) => {
        gsap.fromTo(c, { y: 0, yPercent: 0 }, { y: 0, yPercent: -Number(c.dataset.d) * 10, duration: 1.4, ease: "expo.out", delay: i * 0.08, scrollTrigger: { trigger: b, start: "top 80%", toggleActions: "play none none reverse" } });
      });
      gsap.fromTo(el.querySelector("[data-lead-label]"), { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 80%", toggleActions: "play none none reverse" } });

      const tiles = el.querySelectorAll<HTMLElement>("[data-tile]");
      gsap.fromTo(tiles, { y: 70, opacity: 0, rotateX: -18 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el.querySelector("[data-tiles]"), start: "top 85%", toggleActions: "play none none reverse" } });
      tiles.forEach((t) => {
        const n = t.querySelector<HTMLElement>("[data-count]")!;
        const to = Number(n.dataset.count);
        const o = { v: 0 };
        ScrollTrigger.create({
          trigger: t,
          start: "top 88%",
          onEnter: () => gsap.fromTo(o, { v: 0 }, { v: to, duration: 1.8, ease: "expo.out", onUpdate: () => void (n.textContent = Math.round(o.v).toLocaleString("en-US")) }),
          onLeaveBack: () => void (n.textContent = "0"),
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="sec" aria-labelledby="proof-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Proof</p>
          <h2 id="proof-title" className="t-h2 max-w-[14ch] lg:col-span-9">
            Ten years, <span className="abh-grad-text">in numbers.</span>
          </h2>
        </div>

        <div data-static className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 lg:pt-4">
            <p ref={big} className="tnum flex items-start text-[clamp(84px,11vw,180px)] font-medium leading-[0.9] tracking-[-0.04em]" aria-label={`${text}${proof.lead.suffix} ${proof.lead.label}`}>
              {text.split("").map((ch, i) =>
                /\d/.test(ch) ? (
                  <span key={i} aria-hidden className="relative inline-block h-[0.9em] overflow-hidden tracking-normal">
                    <span data-d={ch} className="flex flex-col" style={{ transform: `translateY(-${Number(ch) * 10}%)` }}>
                      {DIGITS.map((d) => (
                        <span key={d} className="block h-[0.9em]">
                          {d}
                        </span>
                      ))}
                    </span>
                  </span>
                ) : (
                  <span key={i} aria-hidden className="inline-block h-[0.9em] tracking-normal">
                    {ch}
                  </span>
                ),
              )}
              <span aria-hidden className="abh-grad-text inline-block h-[0.9em]">{proof.lead.suffix}</span>
            </p>
            <span className="mt-4 block overflow-hidden">
              <span data-lead-label className="block text-[clamp(22px,2.2vw,32px)] tracking-[-0.02em]">
                {proof.lead.label} in the UAE
              </span>
            </span>
            <p className="mt-6 max-w-[38ch] text-[16px] leading-[1.55] text-ash">Mainland, free zone and offshore companies, set up for founders from more than 50 countries.</p>
            <p className="mt-8 text-[14px] text-ash">{proof.note}</p>
          </div>

          <ul data-tiles className="grid gap-3 [perspective:1200px] sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            {proof.more.map((m) => (
              <Tile key={m.label} m={m} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
