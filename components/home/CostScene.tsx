"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aed, cost } from "./data";

gsap.registerPlugin(ScrollTrigger);

/**
 * What business setup costs. Left: the claim and three reference prices. Right: a quote card
 * drawn like the real thing. A donut and a split bar show the two fees to scale, each with a
 * clear label: the government fee (paid to the authority, fixed) and the agency fee (ours, the only
 * part you compare). When the section comes into view the card rises, the ring draws, the bar splits
 * and a "No hidden charges" stamp lands. It plays once on entry, with no pin.
 */
export function CostScene() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: q("[data-card]")[0], start: "top 80%", toggleActions: "play none none reverse" },
      });
      tl.fromTo(q("[data-card]"), { y: 80, rotateX: 18, autoAlpha: 0 }, { y: 0, rotateX: 0, autoAlpha: 1, duration: 1.3 }, 0)
        .fromTo(q("[data-arc]"), { strokeDashoffset: (_: number, t: Element) => Number((t as SVGElement).dataset.len) }, { strokeDashoffset: 0, duration: 1.6, ease: "power3.inOut", stagger: 0.35 }, 0.3)
        .fromTo(q("[data-seg]"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.inOut", stagger: 0.3 }, 0.5)
        .fromTo(q("[data-line]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 }, 0.5)
        .fromTo(q("[data-stamp]"), { scale: 2.4, rotate: -40, autoAlpha: 0 }, { scale: 1, rotate: -12, autoAlpha: 1, duration: 0.7, ease: "back.out(2)" }, 1.4)
        .fromTo(q("[data-ref]"), { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.2);
    });
    return () => mm.revert();
  }, []);

  const govPct = (cost.authority / cost.total) * 100;
  const oursPct = 100 - govPct;
  const R = 70;
  const C = 2 * Math.PI * R;
  const gap = 6; // gap between the two arcs, in px along the ring
  const govLen = (C * govPct) / 100 - gap;
  const oursLen = (C * oursPct) / 100 - gap;

  return (
    <section ref={root} aria-labelledby="cost-title" className="sec">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <p className="t-eyebrow text-copper-deep">What business setup costs</p>
            <h2 id="cost-title" className="t-h2 mt-4 max-w-[14ch]">Two lines on every quote.</h2>
            <p className="t-body mt-6 text-ash">
              Every quote splits into the government fee, set by the free zone or mainland department and paid to them, and our agency fee. Nobody can discount the government fee, so our fee is the only part you are comparing.
            </p>
            <ul className="mt-10 grid gap-3">
              {cost.points.map((p) => (
                <li key={p.label} data-ref className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-2xl border border-silver/70 bg-white px-5 py-4">
                  <span className="text-[16px] font-medium">{p.label}</span>
                  <span className="tnum text-[16px] font-semibold text-copper-deep">{p.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative [perspective:1200px] lg:col-span-6 lg:col-start-7 lg:self-center">
            <article data-card className="relative rounded-[28px] border border-[#01686a]/15 bg-white p-6 shadow-[0_40px_90px_-50px_rgba(1,72,74,0.55)] md:p-9">
              <header className="flex items-start justify-between gap-4 border-b border-dashed border-silver pb-5">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ash">Sample quote</p>
                  <p className="mt-1 text-[17px] font-semibold md:text-[19px]">IFZA licence, 1 visa, 1 year</p>
                </div>
              </header>

              <div className="mt-7 grid items-center gap-8 sm:grid-cols-[180px_1fr] md:gap-10">
                {/* Donut: both fees drawn to scale */}
                <div className="relative mx-auto size-[180px]">
                  <svg viewBox="0 0 180 180" className="size-full -rotate-90" aria-hidden>
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#eef3f2" strokeWidth="22" />
                    <circle data-arc data-len={C} cx="90" cy="90" r={R} fill="none" stroke="#01585a" strokeWidth="22" strokeLinecap="butt"
                      strokeDasharray={`${govLen} ${C}`} strokeDashoffset={0} />
                    <circle data-arc data-len={C} cx="90" cy="90" r={R} fill="none" stroke="#46c7b6" strokeWidth="22" strokeLinecap="butt"
                      strokeDasharray={`${oursLen} ${C}`} strokeDashoffset={0} transform={`rotate(${(govPct / 100) * 360} 90 90)`} />
                  </svg>
                  <div className="absolute inset-0 grid place-content-center text-center">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ash">Total</span>
                    <span className="tnum text-[22px] font-bold leading-tight">{aed(cost.total)}</span>
                  </div>
                </div>

                <dl className="grid gap-5">
                  <div data-line className="flex items-start gap-3.5">
                    <span aria-hidden className="mt-1 size-3.5 shrink-0 rounded-[4px] bg-[#01585a]" />
                    <div className="min-w-0 flex-1">
                      <dt className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#01585a]">Government fee</span>
                        <span className="tnum text-[20px] font-bold">{aed(cost.authority)}</span>
                      </dt>
                      <dd className="mt-1 text-[14px] leading-snug text-ash">Paid to the free zone authority. Fixed by law, the same through any agent.</dd>
                    </div>
                  </div>
                  <div data-line className="flex items-start gap-3.5">
                    <span aria-hidden className="mt-1 size-3.5 shrink-0 rounded-[4px] bg-[#46c7b6]" />
                    <div className="min-w-0 flex-1">
                      <dt className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0b8a83]">Agency fee</span>
                        <span className="tnum text-[20px] font-bold text-copper-deep">{aed(cost.ours)}</span>
                      </dt>
                      <dd className="mt-1 text-[14px] leading-snug text-ash">AB Capital processing fee. The only line you are comparing.</dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Split bar with percentages */}
              <div className="mt-8">
                <div className="flex h-11 gap-1.5 overflow-hidden rounded-xl">
                  <div data-seg className="flex origin-left items-center rounded-l-xl bg-[#01585a] px-4 text-[13px] font-semibold text-white" style={{ width: `${govPct}%` }}>
                    Government {govPct.toFixed(1)}%
                  </div>
                  <div data-seg className="grid min-w-[56px] origin-left place-items-center rounded-r-xl bg-[#46c7b6] text-[13px] font-bold text-[#01383a]" style={{ width: `${oursPct}%` }}>
                    {oursPct.toFixed(1)}%
                  </div>
                </div>
              </div>

              <div data-line className="mt-7 flex items-baseline justify-between gap-4 border-t border-dashed border-silver pt-5">
                <span className="text-[16px] font-semibold">Total payable</span>
                <span className="tnum text-[clamp(26px,2.6vw,36px)] font-bold tracking-[-0.02em]">{aed(cost.total)}</span>
              </div>

              <span
                data-stamp
                aria-hidden
                className="absolute -top-6 right-4 grid size-[92px] rotate-[-12deg] place-items-center rounded-full border-2 border-dashed border-[#0b8a83] bg-white text-center text-[11px] font-bold uppercase leading-tight tracking-[0.06em] text-[#0b8a83] shadow-[0_12px_30px_-14px_rgba(1,72,74,0.5)] md:-right-5 md:-top-7"
              >
                No hidden
                <br />
                charges
              </span>
            </article>

            <p className="mt-6 text-[14px] leading-relaxed text-ash">{cost.source}</p>
            <Link href="/business-setup-cost-in-dubai-mastersheet/" className="mt-3 inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold underline underline-offset-4">
              See all 596 published prices →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
