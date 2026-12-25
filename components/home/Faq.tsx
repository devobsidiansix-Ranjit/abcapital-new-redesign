"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { faqGroups } from "./data";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * FAQs from the live site, in four tabs. A highlight slides under the active tab; answers open in place.
 * Entrance: as the section comes into view the tab bar rises, its tabs follow one by one, the questions
 * rise in a stagger and their + buttons pop in (the heading's words rise through ScrollFX). It hides
 * again once the section is back below the screen. Switching tabs replays the questions' rise.
 */
export function Faq() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const tabs = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const root = useRef<HTMLElement>(null);
  const seen = useRef(false);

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

  // Entrance on viewport entry. Built each time from the elements on the page, so it always uses
  // the questions of the current tab. An IntersectionObserver reads the real position, whatever
  // changes height above it.
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      seen.current = true;
      return;
    }
    const parts = () => {
      const bar = tabs.current;
      const btns = bar ? Array.from(bar.querySelectorAll<HTMLElement>("[role=tab]")) : [];
      const rows = list.current ? Array.from(list.current.children) : [];
      const plus = list.current ? Array.from(list.current.querySelectorAll<HTMLElement>("[data-plus]")) : [];
      return { bar, btns, rows, plus };
    };
    const hide = () => {
      const { bar, btns, rows, plus } = parts();
      gsap.set(bar, { y: 30, scale: 0.97, autoAlpha: 0 });
      gsap.set(btns, { y: 14, autoAlpha: 0 });
      gsap.set(rows, { y: 44, autoAlpha: 0 });
      gsap.set(plus, { scale: 0, rotate: -90 });
    };
    let tl: gsap.core.Timeline | undefined;
    const show = () => {
      const { bar, btns, rows, plus } = parts();
      tl?.kill();
      tl = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(bar, { y: 0, scale: 1, autoAlpha: 1, duration: 1.1 }, 0)
        .to(btns, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08 }, 0.2)
        .to(rows, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.1 }, 0.3)
        .to(plus, { scale: 1, rotate: 0, duration: 0.8, ease: "back.out(2)", stagger: 0.1 }, 0.6);
    };
    hide();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !seen.current) {
          seen.current = true;
          show();
        } else if (!e.isIntersecting && seen.current && e.boundingClientRect.top > 0) {
          seen.current = false;
          tl?.kill();
          hide();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tl?.kill();
    };
  }, []);

  // Switching tabs: the new questions rise in (only once the section has made its entrance)
  const firstTab = useRef(true);
  useEffect(() => {
    if (firstTab.current) {
      firstTab.current = false;
      return;
    }
    if (!list.current || !seen.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(list.current.children, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out", stagger: 0.05 });
  }, [tab]);

  const group = faqGroups[tab];

  return (
    <section ref={root} className="sec relative" aria-labelledby="faq-title">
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
                      <span data-plus aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[rotate,background-color,color,border-color] duration-500 ${on ? "rotate-45 border-transparent bg-[#01686a] text-white" : "border-silver"}`}>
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
