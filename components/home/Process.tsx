"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "./data";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth path through the step markers. From each marker it runs straight down until it has
 * cleared that step's text (`below`), and only then swings across to the next marker, so the
 * line never runs through a title that wraps onto two lines.
 */
function pathThrough(pts: { x: number; y: number; below: number }[]) {
  if (!pts.length) return "";
  let d = `M ${pts[0].x} ${pts[0].y - 60} L ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const from = Math.min(Math.max(a.y, a.below), b.y - 40);
    if (from > a.y) d += ` L ${a.x} ${from}`;
    const dy = b.y - from;
    d += ` C ${a.x} ${from + dy * 0.62}, ${b.x} ${b.y - dy * 0.62}, ${b.x} ${b.y}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L ${last.x} ${last.y + 40}`;
}

/**
 * Process, eight steps.
 * Phones: a numbered list with a thin line drawn with the scroll.
 * Desktop: the steps sit left and right in a zigzag and one thick gradient line winds down
 * through every step marker as you scroll, with a glowing head.
 * Every screen: each step slides in as it comes up the screen (from its own side on desktop),
 * lights up as the line reaches it and stays lit; scrolling back up rewinds both.
 */
export function Process() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    // Each step slides in as it comes up the screen, then lights up (and stays lit) once it
    // reaches 62 % of the viewport, where the line's head is. Both rewind on the way back up.
    mm.add({ wide: "(min-width: 1024px)", ok: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { wide, ok } = ctx.conditions as { wide: boolean; ok: boolean };
      if (!ok) return;
      el.querySelectorAll<HTMLElement>("li").forEach((li, i) => {
        li.classList.remove("is-on");
        const dot = li.querySelector("[data-dot]");
        const body = li.querySelector("[data-body]");
        const tl = gsap
          .timeline({ paused: true, defaults: { ease: "expo.out" } })
          .fromTo(dot, { scale: 0.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.9, ease: "back.out(2)" }, 0)
          .fromTo(body, { autoAlpha: 0, x: wide ? (i % 2 ? 60 : -60) : 0, y: wide ? 0 : 28 }, { autoAlpha: 1, x: 0, y: 0, duration: 1.1 }, 0.08);
        ScrollTrigger.create({ trigger: li, start: "top 88%", onEnter: () => tl.timeScale(1).play(), onLeaveBack: () => tl.timeScale(1.6).reverse() });
        ScrollTrigger.create({ trigger: li, start: "top 62%", onEnter: () => li.classList.add("is-on"), onLeaveBack: () => li.classList.remove("is-on") });
      });
      return () => el.querySelectorAll("li").forEach((li) => li.classList.add("is-on"));
    });

    // Phones and tablets: the thin vertical line
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(el.querySelector("[data-line]"), { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", scrub: 0.6 },
      });
    });

    // Desktop: the winding ribbon
    mm.add("(min-width: 1024px)", () => {
      const svg = el.querySelector<SVGSVGElement>("[data-svg]")!;
      const ribbon = svg.querySelector<SVGPathElement>("[data-ribbon]")!;
      const track = svg.querySelector<SVGPathElement>("[data-track]")!;
      const head = svg.querySelector<SVGCircleElement>("[data-head]")!;
      const grad = svg.querySelector<SVGLinearGradientElement>("linearGradient")!;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let len = 1;
      let progress = reduced ? 1 : 0;

      const draw = () => {
        ribbon.style.strokeDashoffset = String(len * (1 - progress));
        const p = ribbon.getPointAtLength(len * progress);
        head.setAttribute("cx", String(p.x));
        head.setAttribute("cy", String(p.y));
        head.style.opacity = progress > 0.002 && progress < 0.998 ? "1" : "0";
      };

      const build = () => {
        const box = el.getBoundingClientRect();
        const pts = Array.from(el.querySelectorAll<HTMLElement>("li")).map((li) => {
          const r = li.querySelector<HTMLElement>("[data-dot]")!.getBoundingClientRect();
          // The text box's layout bottom (offsets ignore the slide-in transform), plus a little air
          const body = li.querySelector<HTMLElement>("[data-body]")!;
          const below = li.offsetTop + body.offsetTop + body.offsetHeight + 22;
          return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, below };
        });
        svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        const d = pathThrough(pts);
        ribbon.setAttribute("d", d);
        track.setAttribute("d", d);
        grad.setAttribute("y2", String(box.height));
        len = ribbon.getTotalLength();
        ribbon.style.strokeDasharray = `${len} ${len}`;
        draw();
      };

      build();
      const st = reduced
        ? null
        : ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 62%",
            scrub: 0.8,
            onUpdate: (s) => {
              progress = s.progress;
              draw();
            },
          });
      const ro = new ResizeObserver(() => build());
      ro.observe(el);
      return () => {
        ro.disconnect();
        st?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="sec text-char" aria-labelledby="proc-title">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-12">
          <div className="lg:grid lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <p className="t-eyebrow text-ash">Process</p>
              <h2 id="proc-title" className="t-h2 mt-4 max-w-[12ch]">From first call to licence</h2>
            </div>
            <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.5] text-ash lg:col-span-4 lg:col-start-9 lg:mt-auto">
              Mainland setup in eight steps. Free zone steps differ and have their own version.
            </p>
          </div>
        </div>

        <ol ref={list} data-static className="relative lg:col-span-12 lg:mt-10">
          {/* Phones: thin line */}
          <span aria-hidden className="absolute bottom-2 left-[15px] top-2 w-px bg-silver lg:hidden" />
          <span aria-hidden data-line className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-copper lg:hidden" />

          {/* Desktop: the winding gradient ribbon, drawn with the scroll */}
          <svg data-svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block" fill="none">
            <defs>
              <linearGradient id="proc-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
                <stop offset="0" stopColor="#01686a" />
                <stop offset="0.35" stopColor="#12a39a" />
                <stop offset="0.65" stopColor="#6cc3d6" />
                <stop offset="0.85" stopColor="#46c7b6" />
                <stop offset="1" stopColor="#f2a98a" />
              </linearGradient>
              <filter id="proc-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>
            <path data-track stroke="#dfe7e7" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 10" />
            <path data-ribbon stroke="url(#proc-grad)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
            <circle data-head r="16" fill="#46c7b6" filter="url(#proc-glow)" style={{ opacity: 0 }} />
          </svg>

          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`is-on group relative grid grid-cols-[32px_1fr] gap-6 pb-12 last:pb-0 lg:w-[40%] lg:grid-cols-[48px_1fr] lg:pb-28 ${i % 2 ? "lg:ml-[56%]" : "lg:ml-[4%]"}`}
            >
              <span
                data-dot
                className="tnum relative z-10 grid h-8 w-8 place-items-center rounded-[6px] border border-silver bg-white text-[13px] text-ash transition-[background-color,border-color,color,box-shadow,scale] duration-[450ms] group-[.is-on]:border-copper group-[.is-on]:bg-copper group-[.is-on]:text-cocoa lg:h-12 lg:w-12 lg:rounded-full lg:text-[15px] lg:shadow-[0_0_0_8px_#fff] lg:group-[.is-on]:scale-110 lg:group-[.is-on]:shadow-[0_0_0_8px_#fff,0_12px_30px_-8px_rgba(1,104,106,0.6)]"
              >
                {i + 1}
              </span>
              <div data-body className="pt-0.5 lg:pt-2">
                <h3 className="text-[clamp(22px,2.2vw,32px)] leading-[1.15] tracking-[-0.025em] text-char/35 transition-colors duration-[350ms] group-[.is-on]:text-char">{s.title}</h3>
                {s.text && <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.5] text-ash">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
