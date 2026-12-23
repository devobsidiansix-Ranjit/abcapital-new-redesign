"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aed, cost } from "./data";

gsap.registerPlugin(ScrollTrigger);

/**
 * The one pinned scene: two bars drawn to scale (authority fee vs our fee). Everything rises in when the section enters the viewport;
 * the fill waits for the pin. Figures never count. Under 768 px there is no
 * pin: the bars grow once when the section comes into view.
 */
export function CostScene() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = el.querySelector<HTMLElement>("[data-pin]")!;

      // 1. Entrance, as soon as the section enters the viewport: the figures and empty
      //    bar tracks rise in. Nothing waits for the pin.
      const enter = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none reverse" },
      });
      enter
        .fromTo(q("[data-row]"), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.1 }, 0);

      // 2. Pinned: once the scene sits in the viewport it holds still, and scrolling
      //    fills the two bars, drawn to scale.
      //    On screens too short to hold the whole scene there is no pin: the bars fill
      //    with the scroll while they cross the viewport, so they are never left empty.
      const fits = pin.offsetHeight <= innerHeight;
      const dl = el.querySelector("dl")!;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: fits
          ? { trigger: pin, start: "top top", end: "+=100%", pin, scrub: 0.6 }
          : { trigger: dl, start: "top 85%", end: "bottom 55%", scrub: 0.6 },
      });
      tl.fromTo(q("[data-bar='gov']"), { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, 0.1)
        .fromTo(q("[data-bar='ours']"), { scaleX: 0 }, { scaleX: 1, duration: 0.15 }, 0.5)
        .fromTo(q("[data-total]"), { scaleX: 0 }, { scaleX: 1, duration: 0.2 }, 0.7)
        .fromTo(q("[data-fig]"), { opacity: 0.35 }, { opacity: 1, duration: 0.1, stagger: 0.18 }, 0.3);
    });

    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(q("[data-bar]"), { scaleX: 0 }, {
        scaleX: 1, duration: 0.9, ease: "expo.out", stagger: 0.08,
        scrollTrigger: { trigger: q("[data-stage]")[0], start: "top 75%", toggleActions: "play none none reverse" },
      });
    });

    return () => mm.revert();
  }, []);

  const govPct = (cost.authority / cost.total) * 100;
  const oursPct = (cost.ours / cost.total) * 100;

  return (
    <section ref={root} aria-labelledby="cost-title">
      <div data-pin className="wrap py-[72px] md:py-[clamp(56px,9vh,110px)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <p className="t-eyebrow text-ash">What a setup costs</p>
            <h2 id="cost-title" className="t-h2 mt-4 max-w-[14ch]">Two lines on every quote.</h2>
            <p className="t-body mt-6 text-ash">
              The authority fee is set by the free zone or mainland department and nobody can discount it. Our fee is the only part you are comparing.
            </p>
            <ul className="mt-10 border-t border-silver">
              {cost.points.map((p) => (
                <li key={p.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-silver py-4">
                  <span className="text-[17px]">{p.label}</span>
                  <span className="tnum text-[17px] font-medium">{p.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-stage className="relative lg:col-span-6 lg:col-start-7 lg:self-center">

            <p data-row className="text-[15px] text-ash">{cost.example}</p>
            <dl className="mt-6 grid gap-8 md:mt-10">
              <div data-row>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[17px]">Government and authority fee</dt>
                  <dd data-fig className="tnum text-[clamp(22px,2.2vw,32px)] font-medium tracking-[-0.02em]">{aed(cost.authority)}</dd>
                </div>
                <div className="mt-3 h-14 bg-fog">
                  <div data-bar="gov" className="h-full origin-left bg-silver" style={{ width: `${govPct}%` }} />
                </div>
              </div>
              <div data-row>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[17px]">AB Capital processing fee</dt>
                  <dd data-fig className="tnum text-[clamp(22px,2.2vw,32px)] font-medium tracking-[-0.02em] text-copper-deep">{aed(cost.ours)}</dd>
                </div>
                <div className="mt-3 h-14 bg-fog">
                  <div data-bar="ours" className="h-full origin-left bg-copper" style={{ width: `${oursPct}%` }} />
                </div>
              </div>
              <div data-row>
                <div data-total className="h-px origin-left bg-char" />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <dt className="text-[17px] font-medium">Total payable</dt>
                  <dd data-fig className="tnum text-[clamp(28px,3vw,44px)] font-medium tracking-[-0.03em]">{aed(cost.total)}</dd>
                </div>
              </div>
            </dl>
            <p className="mt-8 text-[14px] leading-relaxed text-ash">{cost.source}</p>
            <Link href="/business-setup-cost-in-dubai-mastersheet/" className="mt-4 inline-flex min-h-11 items-center gap-2 text-[16px] font-medium underline decoration-silver underline-offset-4 hover:decoration-char">
              See all 596 published prices →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
