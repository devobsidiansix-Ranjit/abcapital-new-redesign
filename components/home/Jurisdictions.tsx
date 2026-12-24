"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Boxes, Building2, Globe, Rotate3d } from "lucide-react";
import { useLenis } from "@/components/SmoothScroll";
import { Button } from "./Button";
import { comparison, jurisdictions } from "./data";
import type { JurisdictionScene } from "./jurisdiction-gl";

gsap.registerPlugin(ScrollTrigger);

/** The headline figure and three facts per jurisdiction, from the package prices and the comparison table. */
const detail: Record<string, { figure: string; unit?: string; note: string; facts: [string, string][] }> = {
  mainland: {
    unit: "AED", figure: "19,990", note: "from, with 1 visa",
    facts: [["Setup", "7 to 14 days"], ["Office", "Required"], ["Visas", "No space limit"]],
  },
  freezone: {
    unit: "AED", figure: "4,999", note: "from, licence only",
    facts: [["Setup", "3 to 7 days"], ["Office", "Flexi desk"], ["Visas", "By office size"]],
  },
  offshore: {
    figure: "0 m²", note: "of office needed in the UAE",
    facts: [["Setup", "5 to 10 days"], ["Office", "Not required"], ["Visas", "Not granted"]],
  },
};

/** Callouts pinned to the 3D model. state: which layout they belong to (0, 1, 2). */
const callouts = [
  { anchor: "m-tower", state: 0, value: "2,500+", text: "business activities", side: "r" },
  { anchor: "m-edge", state: 0, value: "UAE-wide", text: "trade and government work", side: "l" },
  { anchor: "f-block", state: 1, value: "1,500+", text: "business activities", side: "r" },
  { anchor: "f-ring", state: 1, value: "Flexi desk", text: "allotted by the free zone", side: "l" },
  { anchor: "o-isle", state: 2, value: "0 m²", text: "office in the UAE", side: "r" },
  { anchor: "o-sea", state: 2, value: "Abroad", text: "hold investments, trade outside", side: "l" },
] as const;

/** Icon on each jurisdiction button. */
const icons = [Building2, Boxes, Globe];

/** Setup time in days, from the comparison table, drawn on a 14 day dial. */
const days: [number, number][] = [[7, 14], [3, 7], [5, 10]];

export function Jurisdictions() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const gl = useRef<JurisdictionScene | null>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [table, setTable] = useState(false);
  const [dragged, setDragged] = useState(false);
  const root = useRef<HTMLElement>(null);
  const entered = useRef(false);
  const lenis = useLenis();

  // WebGL city, loaded once the section comes near the viewport
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    let dead = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !gl.current && !dead) {
        import("./jurisdiction-gl").then(({ createJurisdictionScene }) => {
          if (dead || gl.current) return;
          try {
            gl.current = createJurisdictionScene(c);
            // If the section already made its entrance, the city rises as soon as it exists
            gl.current.setRise(entered.current || matchMedia("(prefers-reduced-motion: reduce)").matches);
            gl.current.setProgress(pin.current ? pin.current.progress * 2 : 0);
            gl.current.setVisible(true);
          } catch { /* no WebGL: the gradient card stays */ }
        });
      }
      gl.current?.setVisible(e.isIntersecting);
    }, { rootMargin: "200px" });
    io.observe(c);
    return () => { dead = true; io.disconnect(); gl.current?.dispose(); gl.current = null; };
  }, []);

  // Entrance, desktop and phone: as the section comes into view the jurisdiction buttons pop up one
  // by one, the details rise, the city card opens out of a rounded clip, its dial and counter slide in
  // and the city itself grows out of the plate. Reversed when the section goes back below the screen.
  // The heading's words rise through ScrollFX (data-split). An IntersectionObserver, not a
  // ScrollTrigger, so the pin below it cannot shift where it starts.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      entered.current = true;
      return;
    }
    const q = gsap.utils.selector(el);
    const tabs = q<HTMLElement>("[role=tab]");
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    // The buttons carry a CSS transform transition for hover; it is switched off while GSAP moves them
    tl.set(tabs, { transition: "none" }, 0)
      .fromTo(tabs, { y: 46, scale: 0.86, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.2, ease: "back.out(1.6)", stagger: 0.12 }, 0.15)
      .set(tabs, { clearProps: "transition" })
      .fromTo(q("[data-jur-panel]"), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.3 }, 0.45)
      .fromTo(q("[data-jur-city]"), { y: 70, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.5 }, 0)
      .fromTo(q("[data-jur-card]"), { clipPath: "inset(10% 8% 10% 8% round 48px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "power3.inOut" }, 0)
      .fromTo(q("[data-jur-ui]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 }, 0.8);
    let shown = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !shown) {
          shown = entered.current = true;
          tl.timeScale(1).play();
          gl.current?.setRise(true);
        } else if (!e.isIntersecting && shown && e.boundingClientRect.top > 0) {
          shown = entered.current = false;
          tl.timeScale(1.8).reverse();
          gl.current?.setRise(false);
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tl.kill();
    };
  }, []);

  // Hide the "Drag to rotate" hint after the first drag
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const on = () => setDragged(true);
    el.addEventListener("jur-drag", on);
    return () => el.removeEventListener("jur-drag", on);
  }, []);

  // Desktop: pin the stage and let the scroll drive the city and the copy
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      let last = -1;
      pin.current = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: true,
        snap: { snapTo: [0, 0.5, 1], directional: false, duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: "power2.inOut" },
        onUpdate: (self) => {
          const p = self.progress * 2;
          gl.current?.setProgress(p);
          bars.current.forEach((b, i) => {
            if (b) b.style.transform = `scaleX(${Math.max(0, Math.min(1, p - i + 0.5))})`;
          });
          const a = Math.min(2, Math.round(p));
          if (a !== last) { last = a; setActive(a); }
        },
      });
      return () => { pin.current = null; bars.current.forEach((b) => b && (b.style.transform = "")); };
    });
    return () => mm.revert();
  }, []);

  function go(i: number) {
    const st = pin.current;
    if (st) {
      const y = st.start + ((st.end - st.start) * i) / 2;
      if (lenis) lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo({ top: y, behavior: "smooth" });
      return;
    }
    setActive(i);
    gl.current?.setProgress(i);
  }

  return (
    <section ref={root} className="relative" aria-labelledby="jur-title">
      <div ref={stage} className="lg:flex lg:h-[100svh] lg:items-center">
        {/* Short laptop screens (768px tall and less): tighter spacing and type so the whole column fits the pinned stage */}
        <div className="wrap grid w-full items-center gap-8 py-12 lg:grid-cols-12 lg:gap-8 lg:pt-[96px] lg:pb-10 lg:[@media(max-height:760px)]:pt-[80px] lg:[@media(max-height:760px)]:pb-6">
          {/* Copy */}
          <div className="contents lg:col-span-5 lg:block">
            <div className="order-1">
            <p className="t-eyebrow text-ash">Jurisdictions</p>
            <h2 id="jur-title" data-split className="mt-5 max-w-[14ch] text-[clamp(34px,3.4vw,54px)] leading-[1.04] tracking-[-0.035em] lg:[@media(max-height:760px)]:mt-3 lg:[@media(max-height:760px)]:max-w-[17ch] lg:[@media(max-height:760px)]:text-[40px]">
              Where should your company be registered?
            </h2>
            </div>

            {/* Jurisdiction buttons: the active one filled, the others raised white buttons */}
            <div role="tablist" aria-label="Jurisdictions" className="order-3 grid grid-cols-3 gap-2 sm:gap-3 lg:mt-10 lg:[@media(max-height:760px)]:mt-6">
              {jurisdictions.map((j, i) => {
                const on = active === i;
                const Icon = icons[i];
                return (
                  <button
                    key={j.key}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`jur-panel-${j.key}`}
                    onClick={() => go(i)}
                    className={`group relative cursor-pointer overflow-hidden rounded-2xl px-3 pt-3 pb-4 text-left transition-[transform,box-shadow,background-color,color] duration-300 ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.97] sm:px-4 sm:pt-3.5 ${
                      on
                        ? "bg-[linear-gradient(135deg,#01585a_0%,#0f8f86_60%,#19b3a4_100%)] text-white shadow-[0_16px_32px_-14px_rgba(1,88,90,0.75)]"
                        : "bg-white text-char shadow-[0_0_0_1px_rgba(1,104,106,0.16),0_10px_24px_-16px_rgba(1,72,74,0.45)] hover:-translate-y-1 hover:shadow-[0_0_0_1.5px_rgba(1,104,106,0.45),0_18px_32px_-18px_rgba(1,72,74,0.55)]"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span aria-hidden className={`grid size-8 place-items-center rounded-full transition-colors duration-300 sm:size-9 ${on ? "bg-white/20 text-white" : "bg-[#e6f4f2] text-[#01686a] group-hover:bg-[#01686a] group-hover:text-white"}`}>
                        <Icon size={17} strokeWidth={1.9} />
                      </span>
                      <span className={`text-[12px] tabular-nums ${on ? "text-white/75" : "text-ash"}`}>0{i + 1}</span>
                    </span>
                    <span className="mt-2.5 block text-[14px] leading-tight font-semibold sm:text-[16px]">{j.name}</span>
                    {/* Progress through the three layouts */}
                    <span aria-hidden className={`absolute inset-x-0 bottom-0 h-[3px] ${on ? "bg-white/25" : "bg-[#dfe7e7]"}`}>
                      <span
                        ref={(n) => { bars.current[i] = n; }}
                        className={`absolute inset-0 origin-left transition-transform duration-500 lg:transition-none ${on ? "bg-white" : "bg-[#12a39a]"} ${active >= i ? "scale-x-100" : "scale-x-0"}`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Panels share one grid cell; the active one rolls in */}
            <div data-jur-panel className="order-4 grid lg:mt-9 lg:[@media(max-height:760px)]:mt-6">
              {jurisdictions.map((j, i) => {
                const d = detail[j.key];
                const on = active === i;
                return (
                  <div key={j.key} id={`jur-panel-${j.key}`} role="tabpanel" aria-hidden={!on} inert={!on} className="[grid-area:1/1]">
                    <div className={`jur-roll ${on ? "is-on" : i < active ? "is-up" : ""}`}>
                      <p className="flex items-baseline gap-2 leading-none tracking-[-0.04em]">
                        {d.unit && <span className="text-[20px] text-ash">{d.unit}</span>}
                        <span className="text-[clamp(48px,4.6vw,72px)] font-medium lg:[@media(max-height:760px)]:text-[52px]">{d.figure}</span>
                      </p>
                      <p className="mt-2 text-[15px] text-ash">{d.note}</p>
                      <p className="mt-6 max-w-[38ch] text-[17px] leading-[1.5] lg:[@media(max-height:760px)]:mt-4">{j.line}</p>
                      <dl className="mt-6 flex flex-wrap gap-2 lg:[@media(max-height:760px)]:mt-4">
                        {d.facts.map(([k, v]) => (
                          <div key={k} className="flex items-center gap-2 rounded-full bg-white/70 py-1.5 pr-3.5 pl-1.5 text-[14px] shadow-[0_0_0_1px_rgba(1,104,106,0.14)]">
                            <dt className="rounded-full bg-[#e6f4f2] px-2 py-0.5 text-[12px] text-[#01686a]">{k}</dt>
                            <dd className="font-medium">{v}</dd>
                          </div>
                        ))}
                      </dl>
                      <Link href={j.href} className="group/l mt-8 inline-flex items-center gap-3 text-[16px] font-medium lg:[@media(max-height:760px)]:mt-5">
                        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-[#01686a] text-white transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/l:rotate-45">
                          <ArrowUpRight size={18} />
                        </span>
                        {j.name} setup
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3D city */}
          <div data-jur-city className="relative order-2 lg:order-none lg:col-span-7">
            <div data-jur-card className="relative h-[clamp(300px,80vw,460px)] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#9fd3f5_0%,#cfe6f4_38%,#fbe3d4_72%,#fcd2b6_100%)] shadow-[inset_0_0_0_1px_rgba(1,104,106,0.12)] lg:h-[min(72svh,640px)]">
              {/* Drag to turn the model; touch-pan-y keeps vertical swipes scrolling the page on phones */}
              <canvas ref={canvas} aria-hidden data-drag className="absolute inset-0 size-full touch-pan-y" />

              {/* Labels that hang from the model; positioned every frame by the scene */}
              {callouts.map((c) => (
                <div key={c.anchor} data-anchor={c.anchor} data-state={c.state} aria-hidden className="jur-tag pointer-events-none absolute top-0 left-0 opacity-0" data-side={c.side}>
                  <span className="jur-tag-dot" />
                  <span className="jur-tag-line" />
                  <span className="jur-tag-card">
                    <b>{c.value}</b>
                    <small>{c.text}</small>
                  </span>
                </div>
              ))}

              {/* Setup time dial */}
              <div data-jur-ui className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/75 p-2 pr-3.5 sm:bottom-auto sm:top-5 sm:left-5 sm:p-2.5 sm:pr-4 shadow-[0_10px_30px_-18px_rgba(1,72,74,0.5)] backdrop-blur-md">
                <svg viewBox="0 0 44 44" className="size-10 -rotate-90 sm:size-12" aria-hidden>
                  <circle cx="22" cy="22" r="18" fill="none" stroke="#e0e8e8" strokeWidth="4" />
                  <circle
                    cx="22" cy="22" r="18" fill="none" stroke="#12a39a" strokeWidth="4" strokeLinecap="round"
                    pathLength={14}
                    strokeDasharray={`${days[active][1] - days[active][0]} 14`}
                    strokeDashoffset={-days[active][0]}
                    className="transition-[stroke-dasharray,stroke-dashoffset] duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
                  />
                </svg>
                <span>
                  <span className="block text-[11px] tracking-[0.08em] text-ash uppercase">Setup time</span>
                  <span className="block text-[15px] leading-tight font-medium tabular-nums sm:text-[18px]">{days[active][0]} to {days[active][1]} days</span>
                  <span className="hidden text-[11px] text-ash sm:block">on a 14 day dial</span>
                </span>
              </div>
              <div aria-hidden className="pointer-events-none absolute inset-x-6 bottom-5 flex items-end justify-between">
                <span key={active} className="jur-ghost hidden sm:inline text-[clamp(40px,5vw,84px)] leading-none font-medium tracking-[-0.05em] text-[#01686a]/10">
                  {jurisdictions[active].name}
                </span>
                <span data-jur-ui className="mb-1 ml-auto flex items-center gap-3">
                  <span
                    className={`hidden items-center gap-1.5 rounded-full bg-white/75 px-3 py-1.5 text-[12px] font-medium text-[#01585a] shadow-[0_8px_20px_-14px_rgba(1,72,74,0.5)] backdrop-blur-md transition-opacity duration-500 sm:flex ${dragged ? "opacity-0" : "opacity-100"}`}
                  >
                    <Rotate3d size={14} strokeWidth={2} />
                    Drag to rotate
                  </span>
                  <span className="text-[12px] tracking-[0.08em] text-ash uppercase tabular-nums">0{active + 1} / 03</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap pt-10 pb-12 md:pb-16 lg:pt-4">
        <div className="flex flex-col gap-4 border-t border-char/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            aria-expanded={table}
            aria-controls="jur-table"
            onClick={() => setTable(!table)}
            variant="ghost"
            className="text-char"
            icon={<span aria-hidden className={`block transition-transform duration-150 ${table ? "rotate-45" : ""}`}>+</span>}
          >
            {table ? "Hide the comparison" : "Compare all three"}
          </Button>
          <Link href="/mainland-vs-free-zone-uae-quiz/" className="inline-flex min-h-11 items-center text-[16px] underline decoration-silver underline-offset-4 hover:decoration-char">
            Not sure? Answer a few questions →
          </Link>
        </div>

        <div id="jur-table" className="abh-reveal mt-6" data-open={table}>
          <div>
            <ul className="grid gap-4 md:hidden">
              {jurisdictions.map((j, ji) => (
                <li key={j.key} className="abh-card p-6">
                  <p className="text-[20px] font-medium">{j.name}</p>
                  <dl className="mt-3 grid">
                    {comparison.map((r) => (
                      <div key={r.label} className="grid grid-cols-[38%_1fr] gap-3 border-t border-silver py-3 text-[15px]">
                        <dt className="font-medium">{r.label}</dt>
                        <dd className="leading-[1.5] text-ash">{r.values[ji]}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[720px] border-collapse text-left text-[16px]">
                <caption className="sr-only">Mainland, free zone and offshore compared</caption>
                <thead>
                  <tr className="border-b border-char">
                    <th scope="col" className="w-[16%] py-4 pr-4 font-medium text-ash">&nbsp;</th>
                    {jurisdictions.map((j) => (
                      <th key={j.key} scope="col" className="py-4 pr-6 text-[19px] font-medium">{j.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((r) => (
                    <tr key={r.label} className="border-b border-silver align-top">
                      <th scope="row" className="py-4 pr-4 font-medium">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className="py-4 pr-6 leading-[1.5] text-ash">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
