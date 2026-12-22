"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { logos } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { k: "Founder", v: "Bharat Bajaj" },
  { k: "Tax agency", v: "FTA approved, TAN 30008239" },
  { k: "Licence", v: "No. 1543, SRTIP Sharjah" },
];

/** One sentence; the FTA tax agency mark sits inside it and grows as you scroll. */
export function About() {
  const chip = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = chip.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(el, { width: "1.4em" }, {
        width: "4.6em", ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="sec border-t border-silver bg-white" aria-labelledby="about-title">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">About</p>
        <div className="lg:col-span-9">
          <h2 id="about-title" className="text-[clamp(32px,4.4vw,64px)] leading-[1.08] tracking-[-0.035em]">
            One team for licensing, banking, tax and compliance, led by an{" "}
            <span
              ref={chip}
              className="relative inline-block h-[0.9em] w-[4.6em] overflow-hidden border border-silver bg-white align-[-0.08em]"
              role="img"
              aria-label={logos.fta.alt}
            >
              <img src={asset(logos.fta.src)} alt="" width={logos.fta.width} height={logos.fta.height} className="absolute left-[0.15em] top-1/2 h-[0.62em] w-auto max-w-none -translate-y-1/2" />
            </span>{" "}
            FTA-approved tax agent.
          </h2>

          <dl className="mt-14 grid border-t border-silver md:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k} className="border-b border-silver py-5 md:border-b-0 md:pr-6">
                <dt className="text-[15px] text-ash">{f.k}</dt>
                <dd className="mt-1 text-[19px]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about-us/" className="mt-8 inline-flex min-h-11 items-center gap-2 text-[16px] font-medium underline decoration-silver underline-offset-4 hover:decoration-char">
            Meet the whole team →
          </Link>
        </div>
      </div>
    </section>
  );
}
