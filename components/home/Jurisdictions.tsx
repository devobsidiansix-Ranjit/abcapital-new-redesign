"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { comparison, jurisdictions } from "./data";

gsap.registerPlugin(ScrollTrigger);

/** Block skylines: x, width, height (of a 100-high box). The copper block is marked. */
const skylines: Record<string, { x: number; w: number; h: number; copper?: boolean }[]> = {
  mainland: [
    { x: 4, w: 18, h: 46 }, { x: 24, w: 14, h: 64 }, { x: 40, w: 20, h: 92, copper: true }, { x: 62, w: 16, h: 58 }, { x: 80, w: 16, h: 38 },
  ],
  freezone: [
    { x: 8, w: 22, h: 34 }, { x: 32, w: 18, h: 70, copper: true }, { x: 52, w: 24, h: 48 }, { x: 78, w: 14, h: 28 },
  ],
  offshore: [
    { x: 22, w: 16, h: 22 }, { x: 40, w: 20, h: 44, copper: true }, { x: 62, w: 14, h: 18 },
  ],
};

export function Jurisdictions() {
  const root = useRef<HTMLElement>(null);
  const [table, setTable] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(el.querySelectorAll("[data-rise]"), { scaleY: 0.12 }, {
        scaleY: 1, duration: 0.7, ease: "expo.out", stagger: 0.07,
        scrollTrigger: { trigger: el.querySelector("[data-panels]"), start: "top 75%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="sec border-t border-silver bg-white" aria-labelledby="jur-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Jurisdictions</p>
          <h2 id="jur-title" className="t-h2 max-w-[16ch] lg:col-span-9">Where should your company be registered?</h2>
        </div>

        <ul data-panels className="mt-14 grid border-l border-t border-silver md:grid-cols-3">
          {jurisdictions.map((j) => (
            <li key={j.key} className="flex flex-col border-b border-r border-silver">
              <svg viewBox="0 0 100 100" className="h-44 w-full bg-fog md:h-56" preserveAspectRatio="none" aria-hidden>
                {skylines[j.key].map((b, i) => (
                  <rect
                    key={i}
                    data-rise={b.copper ? "" : undefined}
                    x={b.x}
                    y={100 - b.h}
                    width={b.w}
                    height={b.h}
                    fill={b.copper ? "#e58a57" : "#d3d7da"}
                    style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                  />
                ))}
                {j.key === "offshore" && <line x1="0" y1="99.5" x2="100" y2="99.5" stroke="#5d6064" strokeWidth="0.6" strokeDasharray="2 2" />}
              </svg>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="t-h3">{j.name}</h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-ash">{j.line}</p>
                <p className="mt-6 text-[15px] font-medium">{j.fact}</p>
                <Link href={j.href} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-[16px] font-medium underline decoration-silver underline-offset-4 hover:decoration-char">
                  {j.name} setup →
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            aria-expanded={table}
            aria-controls="jur-table"
            onClick={() => setTable(!table)}
            className="b-ghost text-char hover:bg-char hover:text-white"
          >
            {table ? "Hide the comparison" : "Compare all three"}
            <span aria-hidden className={`transition-transform duration-150 ${table ? "rotate-45" : ""}`}>+</span>
          </button>
          <Link href="/mainland-vs-free-zone-uae-quiz/" className="inline-flex min-h-11 items-center text-[16px] underline decoration-silver underline-offset-4 hover:decoration-char">
            Not sure? Answer a few questions →
          </Link>
        </div>

        <div id="jur-table" className="abh-reveal mt-6" data-open={table}>
          <div>
            <div className="overflow-x-auto" data-lenis-prevent>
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
