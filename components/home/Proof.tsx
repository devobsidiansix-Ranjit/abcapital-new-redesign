"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { proof } from "./data";

gsap.registerPlugin(ScrollTrigger);

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const INK = "#01686a";
const SOFT = "#dcf2ef";
const MINT = "#2bb7a8";
const PEACH = "#f2a98a";
/** Stroke props for a line that draws itself in (pathLength 100, so the dash maths is the same for every shape). */
const line = { stroke: INK, strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none", pathLength: 100, "data-draw": "" };
const move = "transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] [transform-box:fill-box]";

/**
 * One drawing per figure, in the site's teal with a soft fill. The strokes draw themselves in when
 * the tile arrives; on hover a part of each one moves (the card slides out, the pins bob, the stamp presses).
 */
function Vector({ icon }: { icon: (typeof proof.more)[number]["icon"] }) {
  return (
    <span
      aria-hidden
      className="grid size-[68px] shrink-0 place-items-center rounded-[20px] bg-[linear-gradient(140deg,#ffffff_0%,#eef9f7_60%,#fdf1ea_100%)] shadow-[0_14px_30px_-18px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-3 group-hover:scale-105 md:size-[76px]"
    >
      <svg viewBox="0 0 72 72" className="h-[48px] w-[48px] overflow-visible md:h-[54px] md:w-[54px]">
        {icon === "bank" && (
          <>
            <rect data-fill x="11" y="29" width="42" height="27" rx="2" fill={SOFT} />
            <path {...line} d="M7 27 L32 12 L57 27 Z" />
            <path {...line} d="M16 32 V51 M26 32 V51 M38 32 V51 M48 32 V51" />
            <path {...line} d="M8 56 H56 M5 61 H59" />
            <g className={`${move} group-hover:translate-x-[5px] group-hover:-translate-y-[3px]`}>
              <rect data-fill x="41" y="42" width="26" height="17" rx="3.5" fill="#fff" stroke={INK} strokeWidth="2.4" />
              <path {...line} stroke={MINT} d="M41 48 H67" />
              <path {...line} stroke={PEACH} d="M46 54 H52" />
            </g>
          </>
        )}
        {icon === "approval" && (
          <>
            <circle data-fill cx="36" cy="36" r="17" fill={SOFT} />
            <circle cx="36" cy="36" r="26" fill="none" stroke="#e2ebea" strokeWidth="5" />
            <circle {...line} data-to="6" strokeDasharray="94 100" cx="36" cy="36" r="26" stroke={MINT} strokeWidth="5" transform="rotate(-90 36 36)" />
            <g className={`${move} origin-center group-hover:scale-[1.15]`}>
              <path {...line} strokeWidth="3.6" d="M27 37 L33.5 43.5 L46 30" />
            </g>
          </>
        )}
        {icon === "globe" && (
          <>
            <circle data-fill cx="32" cy="38" r="23" fill={SOFT} />
            <circle {...line} cx="32" cy="38" r="23" />
            <ellipse {...line} cx="32" cy="38" rx="10" ry="23" />
            <path {...line} d="M9 38 H55 M13 26 C24 30 40 30 51 26 M13 50 C24 46 40 46 51 50" />
            <g className="group-hover:animate-[pv-bob_1.1s_ease-in-out_infinite]">
              <path data-fill d="M54 27 C54 27 46 19.5 46 14.5 A8 8 0 0 1 62 14.5 C62 19.5 54 27 54 27 Z" fill={PEACH} />
              <circle cx="54" cy="14.5" r="3" fill="#fff" />
            </g>
            <g className="group-hover:animate-[pv-bob_1.1s_ease-in-out_0.25s_infinite]">
              <path data-fill d="M17 31 C17 31 11 25.5 11 21.8 A6 6 0 0 1 23 21.8 C23 25.5 17 31 17 31 Z" fill={MINT} />
              <circle cx="17" cy="21.8" r="2.2" fill="#fff" />
            </g>
          </>
        )}
        {icon === "tax" && (
          <>
            <path data-fill d="M17 9 H42 L54 21 V62 H17 Z" fill="#fff" />
            <path {...line} d="M17 9 H42 L54 21 V62 H17 Z" />
            <path {...line} d="M42 9 V21 H54" />
            <path {...line} d="M24 30 H45 M24 37 H47 M24 44 H37" />
            <g className={`${move} origin-center group-hover:-rotate-12 group-hover:scale-110`}>
              <circle data-fill cx="50" cy="53" r="12" fill={SOFT} />
              <circle {...line} cx="50" cy="53" r="12" stroke={MINT} />
              <path {...line} d="M44.5 53 L48.5 57 L55.5 49" />
            </g>
          </>
        )}
        {icon === "team" && (
          <>
            <path data-fill d="M21 58 C21 44 51 44 51 58 Z" fill={SOFT} />
            <circle {...line} cx="36" cy="25" r="8.5" />
            <path {...line} d="M21 58 C21 44 51 44 51 58" />
            <g className={`${move} group-hover:translate-x-[3px]`}>
              <circle {...line} stroke={MINT} cx="16" cy="32" r="6.5" />
              <path {...line} stroke={MINT} d="M5 57 C5 47 18 45 24 49" />
            </g>
            <g className={`${move} group-hover:-translate-x-[3px]`}>
              <circle {...line} stroke={PEACH} cx="56" cy="32" r="6.5" />
              <path {...line} stroke={PEACH} d="M67 57 C67 47 54 45 48 49" />
            </g>
          </>
        )}
      </svg>
    </span>
  );
}

/** One figure: a drawing, then the number counting up when it scrolls in. The last tile spans two columns so the grid stays full. */
/** Card gradients in the navy, blue and green of the A&A reference, one per tile in order. */
const FILLS = [
  "linear-gradient(145deg,#041d2d 0%,#0a3a63 60%,#0057a5 100%)",
  "linear-gradient(145deg,#0057a5 0%,#0a407a 55%,#0b5c46 100%)",
  "linear-gradient(145deg,#0b5c46 0%,#12804f 60%,#25ab4a 100%)",
  "linear-gradient(145deg,#123453 0%,#0a3f78 55%,#0057a5 100%)",
  "linear-gradient(110deg,#041d2d 0%,#0a407a 50%,#0057a5 72%,#1d7a3c 100%)",
];

/** One figure: the number with its drawing beside it, then the label and a line of detail. */
function Tile({ m, i }: { m: (typeof proof.more)[number]; i: number }) {
  return (
    <li
      data-tile
      style={{ backgroundImage: FILLS[i % FILLS.length] }}
      className="group relative isolate flex min-h-[200px] flex-col overflow-hidden rounded-[24px] p-6 text-white shadow-[0_24px_50px_-36px_rgba(4,29,45,0.7)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-34px_rgba(4,29,45,0.75)] md:p-7"
    >
      {/* Soft light in the top corner, a little stronger on hover */}
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_85%_at_100%_0%,rgba(255,255,255,0.16),transparent_60%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-4">
        <span className="tnum flex items-baseline pt-1 text-[clamp(40px,4vw,60px)] font-medium leading-none tracking-[-0.04em]">
          <span data-count={m.n}>{m.n.toLocaleString("en-US")}</span>
          <span className="ml-0.5 bg-[linear-gradient(100deg,#5fd4e6_0%,#4fd1a5_55%,#7ddc7a_100%)] bg-clip-text text-transparent">{m.suffix}</span>
        </span>
        <Vector icon={m.icon} />
      </div>
      <span className="mt-3 block text-[17px] font-medium tracking-[-0.01em]">{m.label}</span>
      <span className="mt-auto block pt-5 text-[14px] leading-[1.5] text-white/75">{m.text}</span>
    </li>
  );
}

/**
 * Proof: the track record in numbers. The lead figure's digits roll into place; the tiles rise in
 * a wave, their drawings sketch themselves in and the figures count up from zero. Each tile is a
 * navy, blue or green gradient card; pointing at one lifts it and sets part of its drawing moving.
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
        gsap.fromTo(
          c,
          { y: 0, yPercent: 0 },
          { y: 0, yPercent: -Number(c.dataset.d) * 10, duration: 1.4, ease: "expo.out", delay: i * 0.08, scrollTrigger: { trigger: b, start: "top 80%", toggleActions: "play none none reverse" } },
        );
      });
      gsap.fromTo(
        el.querySelector("[data-lead-label]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 80%", toggleActions: "play none none reverse" } },
      );

      const tiles = el.querySelectorAll<HTMLElement>("[data-tile]");
      gsap.fromTo(
        tiles,
        { y: 70, opacity: 0, rotateX: -18 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: el.querySelector("[data-tiles]"), start: "top 85%", toggleActions: "play none none reverse" },
        },
      );
      tiles.forEach((t) => {
        // The drawing: strokes draw in (the gauge stops at 94 %), fills grow in behind them
        const strokes = t.querySelectorAll<SVGElement>("[data-draw]");
        const fills = t.querySelectorAll<SVGElement>("[data-fill]");
        gsap.set(strokes, { strokeDasharray: 100, strokeDashoffset: 100 });
        const draw = gsap
          .timeline({ paused: true })
          .fromTo(fills, { scale: 0.4, autoAlpha: 0, transformOrigin: "50% 50%" }, { scale: 1, autoAlpha: 1, duration: 0.9, ease: "back.out(1.7)", stagger: 0.06 }, 0)
          .to(strokes, { strokeDashoffset: (_i: number, e: SVGElement) => Number(e.dataset.to ?? 0), duration: 1.1, ease: "power2.inOut", stagger: 0.07 }, 0.1);
        ScrollTrigger.create({ trigger: t, start: "top 88%", onEnter: () => draw.timeScale(1).play(), onLeaveBack: () => draw.timeScale(2).reverse() });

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
          <h2 id="proof-title" className="t-h2 max-w-[22ch] text-balance lg:col-span-9">
            Our track record, <span className="abh-grad-text">in numbers.</span>
          </h2>
        </div>

        {/* Desktop: the lead figure with the last tile under it on the left, the other four in a 2 x 2 grid on the right */}
        <div data-static className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-4">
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
              <span aria-hidden className="abh-grad-text inline-block h-[0.9em]">
                {proof.lead.suffix}
              </span>
            </p>
            <span className="mt-4 block overflow-hidden">
              <span data-lead-label className="block text-[clamp(22px,2.2vw,32px)] tracking-[-0.02em]">
                {proof.lead.label} in the UAE
              </span>
            </span>
            <p className="mt-6 max-w-[38ch] text-[16px] leading-[1.55] text-ash">Mainland, free zone and offshore companies, set up for founders from more than 50 countries.</p>
            <p className="mt-8 text-[14px] text-ash">{proof.note}</p>
          </div>

          <ul data-tiles className="grid gap-3 [perspective:1200px] sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            {proof.more.slice(0, 4).map((m, i) => (
              <Tile key={m.label} m={m} i={i} />
            ))}
          </ul>
          <ul className="-mt-7 grid [perspective:1200px] lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-end">
            {proof.more.slice(4).map((m, i) => (
              <Tile key={m.label} m={m} i={i + 4} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
