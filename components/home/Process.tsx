"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "./data";

gsap.registerPlugin(ScrollTrigger);

/** Sticky heading on the left, a copper line drawn with the scroll through the eight steps. */
export function Process() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(el.querySelector("[data-line]"), { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", scrub: 0.6 },
      });
      el.querySelectorAll("li").forEach((li) => {
        li.classList.remove("is-on");
        ScrollTrigger.create({ trigger: li, start: "top 60%", toggleClass: { targets: li, className: "is-on" } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="sec bg-char text-white" aria-labelledby="proc-title">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="t-eyebrow text-sand">Process</p>
            <h2 id="proc-title" className="t-h2 mt-4 max-w-[12ch]">From first call to licence</h2>
            <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.5] text-sand">
              Mainland setup in eight steps. Free zone steps differ and have their own version.
            </p>
          </div>
        </div>

        <ol ref={list} className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden className="absolute bottom-2 left-[15px] top-2 w-px bg-rule" />
          <span aria-hidden data-line className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-copper" />
          {steps.map((s, i) => (
            <li key={s.title} className="is-on group relative grid grid-cols-[32px_1fr] gap-6 pb-12 last:pb-0">
              <span className="tnum relative z-10 grid h-8 w-8 place-items-center border border-rule bg-char text-[13px] text-sand transition-colors duration-[350ms] group-[.is-on]:border-copper group-[.is-on]:bg-copper group-[.is-on]:text-cocoa">
                {i + 1}
              </span>
              <div className="pt-0.5">
                <h3 className="text-[clamp(22px,2.2vw,32px)] leading-[1.15] tracking-[-0.025em] text-sand transition-colors duration-[350ms] group-[.is-on]:text-white">{s.title}</h3>
                {s.text && <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.5] text-sand">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
