"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Minus, Plus } from "lucide-react";
import { Button } from "./Button";
import { estimator } from "./data";

type Route = (typeof estimator.routes)[number]["key"];
type Line = { key: string; label: string; min: number; max: number; tone: string };

const fmt = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
const TONES = ["#46c7b6", "#9ee0d4", "rgb(247 178 140)", "rgb(181 206 219)", "rgb(248 187 203)", "#e9f1f0"];

/** A figure that counts to its new value instead of jumping. */
function Count({ value, className = "" }: { value: number; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  useEffect(() => {
    const o = { v: shown.current };
    const t = gsap.to(o, {
      v: value,
      duration: 0.9,
      ease: "expo.out",
      onUpdate: () => {
        shown.current = o.v;
        if (el.current) el.current.textContent = fmt(o.v);
      },
    });
    return () => {
      t.kill();
    };
  }, [value]);
  return (
    <span ref={el} className={`tnum ${className}`}>
      {fmt(value)}
    </span>
  );
}

/** Pill switch whose highlight slides to the chosen option. */
function Segmented({ value, onChange }: { value: Route; onChange: (r: Route) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const place = () => {
      const b = box.current?.querySelector<HTMLElement>(`[data-k="${value}"]`);
      if (b && bar.current) gsap.to(bar.current, { x: b.offsetLeft, width: b.offsetWidth, duration: 0.6, ease: "expo.out" });
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [value]);
  return (
    <div ref={box} role="radiogroup" aria-label="Where to set up" className="relative inline-flex rounded-full bg-white/70 p-1.5 shadow-[0_0_0_1px_rgba(1,104,106,0.12)] backdrop-blur">
      <span ref={bar} aria-hidden className="absolute bottom-1.5 left-0 top-1.5 rounded-full bg-[linear-gradient(115deg,#01585a,#0f8f8a_55%,#19b3a4)] shadow-[0_10px_24px_-10px_rgba(1,104,106,0.7)]" />
      {estimator.routes.map((r) => (
        <button
          key={r.key}
          data-k={r.key}
          type="button"
          role="radio"
          aria-checked={value === r.key}
          onClick={() => onChange(r.key)}
          className={`relative z-[1] min-h-11 rounded-full px-6 text-[15px] font-medium transition-colors duration-300 md:px-8 ${value === r.key ? "text-white" : "text-char/70 hover:text-char"}`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Setup cost estimator. Choose free zone or mainland, a package, the number of visas and the
 * extras; the receipt on the right rebuilds itself line by line, the figures count to their new
 * values and the bar shows where the money goes. Every figure is a published price or range.
 */
export function Calculator() {
  const [route, setRoute] = useState<Route>("freezone");
  const [pkg, setPkg] = useState(1);
  const [visas, setVisas] = useState(1);
  const [addons, setAddons] = useState<Record<string, boolean>>({ bank: true });
  const list = useRef<HTMLUListElement>(null);

  const packs = estimator.packages[route];
  const p = packs[Math.min(pkg, packs.length - 1)];

  const lines = useMemo<Line[]>(() => {
    const out: Line[] = [{ key: "pkg", label: `${p.name} package${p.visas ? `, ${p.visas} visa` : ""}`, min: p.price, max: p.price, tone: TONES[0] }];
    const extra = Math.max(0, visas - p.visas);
    if (extra) out.push({ key: "visa", label: `${extra} more visa${extra > 1 ? "s" : ""}`, min: extra * estimator.visa[0], max: extra * estimator.visa[1], tone: TONES[1] });
    if (route === "mainland") out.push({ key: "office", label: "Office lease, Ejari (required)", min: estimator.office[0], max: estimator.office[1], tone: TONES[2] });
    estimator.addons.forEach((a, i) => addons[a.key] && out.push({ key: a.key, label: a.label, min: a.range[0], max: a.range[1], tone: TONES[3 + (i % 3)] }));
    return out;
  }, [p, visas, route, addons]);

  const min = lines.reduce((s, l) => s + l.min, 0);
  const max = lines.reduce((s, l) => s + l.max, 0);

  // New receipt lines slide open; the bar segments grow to their share
  const seen = useRef(new Set<string>());
  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    el.querySelectorAll<HTMLElement>("[data-line]").forEach((li) => {
      const k = li.dataset.line!;
      if (!seen.current.has(k)) gsap.fromTo(li, { height: 0, opacity: 0, y: 12 }, { height: "auto", opacity: 1, y: 0, duration: 0.6, ease: "expo.out" });
    });
    seen.current = new Set(lines.map((l) => l.key));
  }, [lines]);

  const pickRoute = (r: Route) => {
    setRoute(r);
    setPkg(r === "freezone" ? 1 : 0);
    setVisas((v) => Math.max(v, 0));
  };

  return (
    <section id="calculator" className="sec scroll-mt-24" aria-labelledby="calc-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Cost calculator</p>
          <div className="lg:col-span-9">
            <h2 id="calc-title" className="t-h2 max-w-[22ch] text-balance">
              Price your setup <span className="abh-grad-text">in 60 seconds.</span>
            </h2>
            <p className="t-body mt-5 max-w-[52ch] text-ash">Pick where, the package, your visas and the extras. The estimate updates as you go.</p>
          </div>
        </div>

        <div data-static className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Controls */}
          <div className="grid content-start gap-9 rounded-[28px] bg-white/60 p-6 shadow-[0_0_0_1px_rgba(1,104,106,0.08),0_40px_80px_-50px_rgba(1,72,74,0.35)] backdrop-blur md:p-10 lg:col-span-7">
            <div>
              <p className="text-[14px] text-ash">1. Where</p>
              <div className="mt-3">
                <Segmented value={route} onChange={pickRoute} />
              </div>
            </div>

            <div>
              <p className="text-[14px] text-ash">2. Package</p>
              <div role="radiogroup" aria-label="Package" className="mt-3 grid gap-3 sm:grid-cols-3">
                {packs.map((k, i) => {
                  const on = p.name === k.name;
                  return (
                    <button
                      key={k.name}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setPkg(i)}
                      className={`group relative overflow-hidden rounded-[18px] p-5 text-left transition-[box-shadow,background-color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] ${
                        on ? "bg-[linear-gradient(140deg,#041d2d_0%,#0b4a3c_55%,#0b5c46_100%)] text-white shadow-[0_24px_50px_-24px_rgba(4,45,36,0.8)]" : "bg-white text-char shadow-[0_0_0_1px_rgba(1,104,106,0.12)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(1,104,106,0.3)]"
                      }`}
                    >
                      <span className={`absolute right-4 top-4 grid size-6 place-items-center rounded-full transition-all duration-500 ${on ? "scale-100 bg-[#46c7b6] text-[#012f31]" : "scale-75 bg-silver/60 text-transparent"}`}>
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span className="block pr-8 text-[16px] font-medium leading-tight">{k.name}</span>
                      <span className={`mt-4 block text-[22px] tracking-[-0.02em] ${on ? "text-white" : "text-char"}`}>{fmt(k.price)}</span>
                      <span className={`mt-1 block text-[13px] ${on ? "text-white/65" : "text-ash"}`}>{k.visas ? `${k.visas} visa included` : "No visa included"}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-[14px] text-ash">3. Visas</p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white p-1.5 shadow-[0_0_0_1px_rgba(1,104,106,0.12)]">
                  <button type="button" aria-label="One visa fewer" disabled={visas === 0} onClick={() => setVisas((v) => Math.max(0, v - 1))} className="grid size-11 place-items-center rounded-full bg-fog transition-colors hover:bg-[#dcefeb] disabled:opacity-40">
                    <Minus size={18} />
                  </button>
                  <span className="relative grid h-11 w-14 place-items-center overflow-hidden text-[26px] tabular-nums tracking-[-0.02em]" aria-live="polite">
                    <span key={visas} className="animate-[calc-roll_500ms_cubic-bezier(.16,1,.3,1)]">
                      {visas}
                    </span>
                  </span>
                  <button type="button" aria-label="One visa more" disabled={visas >= 6} onClick={() => setVisas((v) => Math.min(6, v + 1))} className="grid size-11 place-items-center rounded-full bg-[#012f31] text-white transition-colors hover:bg-[#01585a] disabled:opacity-40">
                    <Plus size={18} />
                  </button>
                </div>
              </div>
              <p className="max-w-[30ch] text-[14px] leading-[1.5] text-ash">
                Each visa beyond the package is {fmt(estimator.visa[0])} to {estimator.visa[1].toLocaleString("en-US")}.
              </p>
            </div>

            <div>
              <p className="text-[14px] text-ash">4. Extras</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {estimator.addons.map((a) => {
                  const on = !!addons[a.key];
                  return (
                    <button
                      key={a.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setAddons((s) => ({ ...s, [a.key]: !s[a.key] }))}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[15px] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                        on ? "bg-[linear-gradient(120deg,#041d2d_0%,#0b4a3c_60%,#0b5c46_100%)] text-white" : "bg-white text-char shadow-[0_0_0_1px_rgba(1,104,106,0.14)] hover:shadow-[0_0_0_1px_rgba(1,104,106,0.35)]"
                      }`}
                    >
                      <span className={`grid size-5 place-items-center rounded-full transition-all duration-500 ${on ? "bg-[#46c7b6] text-[#012f31]" : "bg-fog text-char/50"}`}>
                        {on ? <Check size={12} strokeWidth={3} /> : <Plus size={12} strokeWidth={2.5} />}
                      </span>
                      {a.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Receipt */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#041d2d_0%,#08362f_40%,#0b5c46_72%,#168a4c_100%)] p-6 text-white shadow-[0_50px_90px_-40px_rgba(4,45,36,0.85)] md:p-10 lg:sticky lg:top-28">
              {/* fine line arcs instead of glows (no smoke) */}
              <svg aria-hidden className="pointer-events-none absolute -right-px -top-px size-64 text-white/15" viewBox="0 0 256 256" fill="none" stroke="currentColor">
                <circle cx="256" cy="0" r="80" />
                <circle cx="256" cy="0" r="140" />
                <circle cx="256" cy="0" r="200" strokeDasharray="4 8" />
              </svg>
              <p className="relative text-[14px] text-white/60">Estimated first year</p>
              <p className="relative mt-3 text-[clamp(30px,3.4vw,48px)] leading-[1.05] tracking-[-0.035em]">
                <Count value={min} />
                {max > min && (
                  <span className="block text-[0.55em] text-white/60">
                    to <Count value={max} />
                  </span>
                )}
              </p>

              {/* Where the money goes */}
              <div aria-hidden className="relative mt-7 flex h-2.5 gap-1 overflow-hidden rounded-full">
                {lines.map((l) => (
                  <span key={l.key} className="h-full rounded-full transition-[flex-grow] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ flexGrow: (l.min + l.max) / 2, flexBasis: 0, background: l.tone }} />
                ))}
              </div>

              <ul ref={list} className="relative mt-7 border-t border-white/15">
                {lines.map((l) => (
                  <li key={l.key} data-line={l.key} className="overflow-hidden">
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/15 py-3.5 text-[15px]">
                      <span className="flex items-center gap-2.5 text-white/80">
                        <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: l.tone }} />
                        {l.label}
                      </span>
                      <span className="tnum shrink-0 text-right">
                        <Count value={l.min} />
                        {l.max > l.min && <span className="text-white/55"> to {l.max.toLocaleString("en-US")}</span>}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="relative mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <Button href="#contact" variant="light" className="justify-between">
                  Get this quote in writing
                </Button>
              </div>
              <p className="relative mt-6 text-[13px] leading-[1.5] text-white/55">{estimator.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
