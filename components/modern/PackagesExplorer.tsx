"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { WHATSAPP_LINK } from "@/content/site";

type Plan = { name: string; visas: string; price: string; features: string[] };

const ease = "ease-[cubic-bezier(0.7,0,0.2,1)]";
const pad = (n: number) => String(n).padStart(2, "0");
const fmt = (price: string) => {
  const n = Number(price.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n.toLocaleString("en-US") : price.replace("*", "");
};

/**
 * Packages as an index + detail panel: an editorial list of packages (name, visas, price)
 * and one large panel with the selected package's details. Hover (desktop) or tap selects.
 * Every panel is server-rendered; inactive ones are only hidden, so all features stay in the HTML.
 */
export function PackagesExplorer({ plans }: { plans: Plan[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:gap-12">
      {/* Index list (desktop only; mobile/tablet show every package as a card) */}
      <div role="tablist" aria-label="Business setup packages" aria-orientation="vertical" className="hidden border-t border-white/10 lg:col-span-6 lg:block">
        {plans.map((pl, i) => {
          const on = i === active;
          return (
            <button
              key={pl.name}
              type="button"
              role="tab"
              id={`pkg-tab-${i}`}
              aria-selected={on}
              aria-controls={`pkg-panel-${i}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative isolate block w-full overflow-hidden border-b border-white/10 text-left outline-none focus-visible:ring-2 focus-visible:ring-abgold"
            >
              {/* active fill wipes in from the left */}
              <span aria-hidden className={`absolute inset-0 -z-10 origin-left bg-gradient-to-r from-brand to-brand/30 transition-transform duration-700 ${ease} ${on ? "scale-x-100" : "scale-x-0"}`} />
              <span aria-hidden className={`absolute left-0 top-0 h-full w-[3px] bg-abgold transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />

              <span className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 px-4 py-5 md:gap-x-6 md:px-6 md:py-7">
                <span className={`font-display text-[12px] font-medium tracking-[0.2em] transition-colors duration-500 ${on ? "text-abgold" : "text-white/40"}`}>({pad(i + 1)})</span>

                <span className="min-w-0">
                  <span className={`block text-[clamp(20px,2.6vw,32px)] font-semibold leading-tight tracking-[-0.01em] transition-[color,translate] duration-700 ${ease} ${on ? "translate-x-2 text-white" : "text-white/55 group-hover:text-white/80"}`}>
                    {pl.name}
                  </span>
                  <span className={`mt-1.5 inline-block text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-500 ${on ? "translate-x-2 text-[#6ff3e4]" : "text-white/35"}`}>{pl.visas}</span>
                </span>

                <span className={`text-right font-display transition-colors duration-500 ${on ? "text-white" : "text-white/45"}`}>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] text-current opacity-70">AED</span>
                  <span className="text-[clamp(18px,2vw,26px)] font-bold leading-none tracking-[-0.02em]">{fmt(pl.price)}</span>
                </span>
              </span>
            </button>
          );
        })}
        <p className="mt-5 text-[12px] uppercase tracking-[0.2em] text-white/40">Hover a package to see what is included</p>
      </div>

      {/* Detail panel: all cards stacked on mobile, 2 cols on tablet, only the selected one on desktop */}
      <div className="lg:col-span-6">
        <div className="grid gap-5 md:grid-cols-2 lg:sticky lg:top-[150px] lg:block">
          {plans.map((pl, i) => (
            <div
              key={pl.name}
              role="tabpanel"
              id={`pkg-panel-${i}`}
              aria-labelledby={`pkg-tab-${i}`}
              className={`${i !== active ? "lg:hidden" : ""} relative isolate overflow-hidden rounded-[32px] bg-white p-6 text-brand-deep shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] animate-in fade-in slide-in-from-bottom-4 duration-500 md:p-9`}
            >
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full ab-glow text-[#6ff3e4]/30" />
              <span aria-hidden className="pointer-events-none absolute -bottom-6 right-4 -z-10 select-none font-display text-[clamp(110px,14vw,180px)] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(1_104_106/0.08)]">
                {pad(i + 1)}
              </span>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight !text-brand-deep">{pl.name}</h3>
                <span className="rounded-full bg-brand/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">{pl.visas}</span>
              </div>

              <p className="mt-6 flex items-start gap-2 font-display">
                <span className="mt-2.5 text-[13px] font-semibold tracking-[0.15em] text-slate-500">AED</span>
                <span className="text-[clamp(48px,6vw,76px)] font-bold leading-none tracking-[-0.04em] text-brand-deep">{fmt(pl.price)}</span>
                <span className="mt-1 text-[26px] font-bold text-abgold">*</span>
              </p>
              <p className="mt-1 text-[13px] text-slate-500">Starting from</p>

              <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">What&apos;s included</p>
              <ul className="mt-4 grid gap-x-6 gap-y-3 text-[14px] text-slate-700 sm:grid-cols-2">
                {pl.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener"
                  className="group/cta inline-flex items-center justify-between gap-4 rounded-full bg-brand-deep py-2 pl-6 pr-2 text-[14px] font-semibold text-white transition-colors hover:bg-brand"
                >
                  Get Started
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-abgold text-brand-deep">
                    <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover/cta:rotate-0" />
                  </span>
                </a>
                <p className="text-[12px] text-slate-400">*T&amp;C apply.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
