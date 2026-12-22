"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { proof } from "./data";

gsap.registerPlugin(ScrollTrigger);

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** The lead figure's digits roll into place once (900 ms). Server HTML already shows the final number. */
export function Proof() {
  const big = useRef<HTMLParagraphElement>(null);
  const text = proof.lead.value.toLocaleString("en-US");

  useEffect(() => {
    const el = big.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cols = el.querySelectorAll<HTMLElement>("[data-d]");
      cols.forEach((c, i) => {
        const d = Number(c.dataset.d);
        gsap.fromTo(c, { y: 0, yPercent: 0 }, {
          y: 0, yPercent: -d * 10, duration: 0.9, ease: "expo.out", delay: i * 0.07,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="sec bg-white" aria-labelledby="proof-title">
      <div className="wrap">
        <h2 id="proof-title" className="t-eyebrow text-ash">Proof</h2>
        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-7">
            <p ref={big} className="tnum flex items-start text-[clamp(88px,15vw,220px)] font-medium leading-[0.9]" aria-label={`${text}${proof.lead.suffix} ${proof.lead.label}`}>
              {text.split("").map((ch, i) =>
                /\d/.test(ch) ? (
                  <span key={i} aria-hidden className="relative inline-block h-[0.9em] overflow-hidden tracking-normal">
                    <span data-d={ch} className="flex flex-col" style={{ transform: `translateY(-${Number(ch) * 10}%)` }}>
                      {DIGITS.map((d) => (
                        <span key={d} className="block h-[0.9em]">{d}</span>
                      ))}
                    </span>
                  </span>
                ) : (
                  <span key={i} aria-hidden className="inline-block h-[0.9em] tracking-normal">{ch}</span>
                ),
              )}
              <span aria-hidden className="inline-block h-[0.9em] text-copper">{proof.lead.suffix}</span>
            </p>
            <p className="mt-4 text-[clamp(22px,2.2vw,32px)] tracking-[-0.02em]">{proof.lead.label}</p>
          </div>

          <dl className="grid grid-cols-2 border-t border-silver lg:col-span-5">
            {proof.more.map((m) => (
              <div key={m.label} className="border-b border-silver py-5 pr-4 odd:border-r odd:pr-4 even:pl-5">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="tnum block text-[clamp(28px,2.8vw,40px)] font-medium leading-none tracking-[-0.03em]">{m.value}</span>
                  <span aria-hidden className="mt-2 block text-[15px] text-ash">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-10 text-[14px] text-ash">{proof.note}</p>
      </div>
    </section>
  );
}
