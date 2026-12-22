"use client";

import Link from "next/link";
import type { PointerEvent as RPointerEvent, ReactNode } from "react";
import { tools } from "./data";

/** Which edge the pointer crossed, as the translate that hides the fill behind that edge. */
function edgeOffset(e: RPointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  return Math.abs(x) > Math.abs(y) ? (x < 0 ? "translate(-101%,0)" : "translate(101%,0)") : y < 0 ? "translate(0,-101%)" : "translate(0,101%)";
}

function Tile({ href, className, fill, children }: { href: string; className: string; fill: string; children: ReactNode }) {
  const enter = (e: RPointerEvent<HTMLAnchorElement>) => {
    const f = e.currentTarget.querySelector<HTMLElement>("[data-fill]");
    if (!f) return;
    f.style.transition = "none";
    f.style.transform = edgeOffset(e);
    void f.offsetWidth;
    f.style.transition = "";
    f.style.transform = "translate(0,0)";
  };
  const leave = (e: RPointerEvent<HTMLAnchorElement>) => {
    const f = e.currentTarget.querySelector<HTMLElement>("[data-fill]");
    if (f) f.style.transform = edgeOffset(e);
  };
  return (
    <Link href={href} onPointerEnter={enter} onPointerLeave={leave} className={`group relative isolate flex flex-col overflow-hidden ${className}`}>
      <span aria-hidden data-fill className={`abh-tile-fill absolute inset-0 -z-10 ${fill}`} style={{ transform: "translate(0,101%)" }} />
      {children}
    </Link>
  );
}

const Arrow = () => (
  <span aria-hidden className="mt-auto pt-6 text-[22px] transition-transform duration-150 group-hover:translate-x-1">→</span>
);

/** Tile map of the free tools. On hover each tile fills from the edge the pointer came in. */
export function Tools() {
  return (
    <section className="sec bg-white" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Smart tools</p>
          <h2 id="tools-title" className="t-h2 max-w-[14ch] lg:col-span-9">Work it out yourself</h2>
        </div>

        <ul className="mt-14 grid gap-px border border-silver bg-silver sm:grid-cols-2 lg:grid-cols-4">
          <li className="sm:col-span-2 lg:row-span-2">
            <Tile href={tools.big.href} fill="bg-char-2" className="h-full min-h-[320px] bg-char p-8 text-white lg:min-h-[420px] lg:p-10">
              <span className="text-[15px] text-sand">Calculator</span>
              <span className="mt-4 block max-w-[12ch] text-[clamp(32px,3.6vw,52px)] leading-[1.02] tracking-[-0.035em]">{tools.big.title}</span>
              <span className="mt-5 block max-w-[40ch] text-[17px] leading-[1.5] text-sand">{tools.big.text}</span>
              <span aria-hidden className="mt-auto inline-flex pt-8">
                <span className="b-copper">Open the calculator →</span>
              </span>
            </Tile>
          </li>
          <li className="sm:col-span-2">
            <Tile href={tools.tax.href} fill="bg-[#014a4c]" className="h-full min-h-[200px] bg-brand p-8 text-white">
              <span className="text-[15px] text-white/75">Calculator</span>
              <span className="mt-3 block text-[clamp(24px,2.2vw,32px)] leading-[1.1] tracking-[-0.03em]">{tools.tax.title}</span>
              <span className="mt-2 block text-[16px] text-white/80">{tools.tax.text}</span>
              <Arrow />
            </Tile>
          </li>
          {tools.small.map((t) => (
            <li key={t.title}>
              <Tile href={t.href} fill="bg-char" className="h-full min-h-[150px] bg-white p-6 transition-colors duration-[350ms] hover:text-white">
                <span className="text-[20px] leading-[1.2] tracking-[-0.02em]">{t.title}</span>
                <Arrow />
              </Tile>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
