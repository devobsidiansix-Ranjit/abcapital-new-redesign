"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { faqGroups } from "./data";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** FAQs from the live site, in four tabs. A highlight slides under the active tab; answers open in place. */
export function Faq() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const tabs = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useIso(() => {
    const place = (instant = false) => {
      const t = tabs.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[tab];
      if (!t || !bar.current) return;
      gsap.to(bar.current, { x: t.offsetLeft, y: t.offsetTop, width: t.offsetWidth, height: t.offsetHeight, duration: instant ? 0 : 0.6, ease: "expo.out" });
    };
    place();
    const onResize = () => place(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [tab]);

  useEffect(() => {
    if (!list.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(list.current.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.05 });
  }, [tab]);

  const group = faqGroups[tab];

  return (
    <section className="sec relative" aria-labelledby="faq-title">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <p className="t-eyebrow text-ash">FAQ</p>
          <h2 id="faq-title" className="t-h2 mt-4 max-w-[10ch]">
            Questions, <span className="abh-grad-text">straight answers.</span>
          </h2>
        </div>
        <div className="lg:col-span-8">
          <div ref={tabs} role="tablist" aria-label="FAQ topics" className="relative grid grid-cols-2 gap-1 md:grid-cols-3 rounded-[26px] border border-silver bg-white/70 p-1 backdrop-blur xl:flex xl:rounded-full">
            <span ref={bar} aria-hidden className="absolute left-0 top-0 rounded-full bg-gradient-to-r from-[#01686a] to-[#19b3a4] shadow-md" style={{ width: 0, height: 0 }} />
            {faqGroups.map((g, i) => (
              <button
                key={g.group}
                role="tab"
                type="button"
                aria-selected={tab === i}
                onClick={() => {
                  setTab(i);
                  setOpen(0);
                }}
                className={`relative z-10 min-h-11 shrink-0 rounded-full px-3 py-2.5 text-[14px] leading-tight transition-colors md:px-5 md:py-3 md:text-[15px] duration-300 ${tab === i ? "text-white" : "text-char hover:text-copper-deep"}`}
              >
                {g.group}
              </button>
            ))}
          </div>

          <ul ref={list} role="tabpanel" className="mt-8 border-t border-silver">
            {group.items.map(([q, a], i) => {
              const on = open === i;
              return (
                <li key={q} className="border-b border-silver">
                  <h3>
                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[clamp(18px,1.5vw,22px)] leading-[1.3] tracking-[-0.02em]">
                      <span className="transition-colors duration-300 group-hover:text-copper-deep">{q}</span>
                      <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[rotate,background-color,color,border-color] duration-500 ${on ? "rotate-45 border-transparent bg-[#01686a] text-white" : "border-silver"}`}>
                        +
                      </span>
                    </button>
                  </h3>
                  <div className="abh-reveal" data-open={on}>
                    <div>
                      <p className="t-body pb-6 pr-12 text-ash">{a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
