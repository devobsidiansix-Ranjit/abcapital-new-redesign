"use client";

import { useState } from "react";
import { ChevronDown, Hand } from "lucide-react";
import { Button } from "./Button";
import { aed, packages } from "./data";

type Pkg = (typeof packages)[number];

function Detail({ p }: { p: Pkg }) {
  return (
    <div className="abh-swap">
      <p className="text-[15px] text-ash">{p.visas}</p>
      <p className="mt-2 t-h3">{p.name}</p>
      <p className="tnum mt-6 text-[clamp(40px,4.4vw,64px)] font-medium leading-none tracking-[-0.035em]">
        <span className="text-[0.4em] font-normal text-ash">from </span>
        {aed(p.price)}
      </p>
      <ul className="mt-8 grid gap-0 border-t border-silver sm:grid-cols-2 sm:gap-x-6">
        {p.features.map((f) => (
          <li key={f} className="flex items-center gap-3 border-b border-silver py-3 text-[16px]">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-copper" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="#contact" variant="primary">Price this package</Button>
        <Button href="/business-setup-cost-in-dubai-mastersheet/" variant="ghost" className="text-char">All prices</Button>
      </div>
    </div>
  );
}

/** Price list with a detail panel on the right; an accordion with the first item open on phones. */
export function Packages() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);

  return (
    <section className="sec" aria-labelledby="pkg-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Packages</p>
          <h2 id="pkg-title" className="t-h2 max-w-[15ch] lg:col-span-9">Four ways to start, priced before you commit.</h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-2 text-[14px] text-ash lg:hidden">
              <Hand size={15} aria-hidden className="text-[#01686a]" /> Tap a package to see what is included
            </p>
            <ul data-static className="border-t border-silver">
              {packages.map((p, i) => {
                const on = active === i;
                const mOn = mobileOpen === i;
                return (
                  <li key={p.name} className="border-b border-silver">
                    {/* Desktop row */}
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={`relative hidden w-full items-baseline justify-between gap-6 px-5 py-6 text-left transition-colors duration-150 lg:flex ${on ? "bg-white" : "hover:bg-white/60"}`}
                    >
                      <span aria-hidden className={`absolute inset-y-0 left-0 w-[3px] bg-copper transition-transform duration-[350ms] ease-[var(--ease-panel)] origin-top ${on ? "scale-y-100" : "scale-y-0"}`} />
                      <span>
                        <span className="block text-[22px] tracking-[-0.02em]">{p.name}</span>
                        <span className="mt-1 block text-[15px] text-ash">{p.visas}</span>
                      </span>
                      <span className="tnum text-[22px] font-medium tracking-[-0.02em]">{aed(p.price)}</span>
                    </button>

                    {/* Phone accordion */}
                    <button
                      type="button"
                      aria-expanded={mOn}
                      aria-controls={`pkg-${i}`}
                      onClick={() => setMobileOpen(mOn ? null : i)}
                      className={`relative flex min-h-16 w-full items-center gap-4 py-4 pr-1 text-left transition-[padding] duration-300 lg:hidden ${mOn ? "pl-4" : "pl-0"}`}
                    >
                      <span aria-hidden className={`absolute inset-y-3 left-0 w-[3px] origin-top rounded-full bg-[#12a39a] transition-transform duration-300 ${mOn ? "scale-y-100" : "scale-y-0"}`} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[20px] tracking-[-0.02em]">{p.name}</span>
                        <span className="block text-[15px] text-ash">{p.visas}</span>
                      </span>
                      <span className="tnum text-[17px] font-medium">{aed(p.price)}</span>
                      <span
                        aria-hidden
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,box-shadow] duration-300 ${
                          mOn ? "bg-[#01686a] text-white" : "text-[#01686a] shadow-[0_0_0_1px_rgba(1,104,106,0.3)]"
                        }`}
                      >
                        <ChevronDown size={18} className={`transition-transform duration-300 ${mOn ? "rotate-180" : ""}`} />
                      </span>
                      <span className="sr-only">{mOn ? "Hide details" : "Show details"}</span>
                    </button>
                    <div id={`pkg-${i}`} className="abh-reveal lg:hidden" data-open={mOn}>
                      <div>
                        <div className="bg-white p-5">
                          <Detail p={p} />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-[14px] text-ash">Starting prices. Terms apply.</p>
          </div>

          <div className="hidden lg:col-span-6 lg:col-start-7 lg:block" aria-live="polite">
            <div className="bg-white p-10">
              <Detail key={active} p={packages[active]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
