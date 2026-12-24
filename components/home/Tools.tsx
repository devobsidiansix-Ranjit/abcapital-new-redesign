"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./Button";
import { aed, cost, tools } from "./data";

gsap.registerPlugin(ScrollTrigger);

const INK = "#01686a";
const SOFT = "#dcf2ef";
const MINT = "#2bb7a8";
const PEACH = "#f2a98a";
const GOLD = "#e8b64c";
/** A stroke that draws itself in when its tile arrives (pathLength 100 keeps the dash maths the same for every shape). */
const line = (stroke = INK, strokeWidth = 2.4) => ({ stroke, strokeWidth, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none", pathLength: 100, "data-draw": "" });
const mv = "transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] [transform-box:fill-box]";

/** One symbol per small tool, in the site's teal, set in the corner of its light card. Part of each one moves while its tile is hovered. */
function ToolSymbol({ icon }: { icon: string }) {
  const W = INK;
  const S = SOFT;
  const A = MINT;
  const P = PEACH;
  /** Slightly thinner strokes, as the symbol is drawn at about one and a half times its 64-unit size. */
  const L = (stroke = W, w = 2.4) => line(stroke, w * 0.8);
  /** Fills that hide the lines behind them, and marks drawn on a solid badge. */
  const cover = { style: { fill: "#fff" } };
  const onTile = { style: { stroke: "#fff" } };
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="size-[88px] overflow-visible">
      {icon === "split" && (
        <>
          <circle data-fill cx="32" cy="55" r="5" fill={S} />
          <path {...L()} d="M32 50 V36" />
          <g className={`${mv} group-hover:-translate-x-[3px] group-hover:-translate-y-[3px]`}>
            <path {...L()} d="M32 36 C32 26 22 24 16 13" />
            <path {...L(A, 2.8)} d="M15.2 20 L16 13 L22.3 16.1" />
          </g>
          <g className={`${mv} group-hover:translate-x-[3px] group-hover:-translate-y-[3px]`}>
            <path {...L()} d="M32 36 C32 26 42 24 48 13" />
            <path {...L(P, 2.8)} d="M48.8 20 L48 13 L41.7 16.1" />
          </g>
        </>
      )}
      {icon === "licence" && (
        <>
          <path data-fill d="M12 8 H36 L46 18 V56 H12 Z" fill={S} />
          <path {...L()} d="M12 8 H36 L46 18 V56 H12 Z" />
          <path {...L()} d="M36 8 V18 H46" />
          <path {...L()} d="M19 27 H38 M19 34 H34 M19 41 H27" />
          <g className={`${mv} group-hover:-translate-x-[5px] group-hover:-translate-y-[5px]`}>
            <circle data-fill cx="45" cy="45" r="9" {...cover} />
            <circle {...L(A, 2.8)} cx="45" cy="45" r="9" />
            <path {...L(A, 3.4)} d="M51.5 51.5 L57.5 57.5" />
          </g>
        </>
      )}
      {icon === "bank" && (
        <>
          <rect data-fill x="11" y="27" width="34" height="23" rx="2" fill={S} />
          <path {...L()} d="M7 25 L28 12 L49 25 Z" />
          <path {...L()} d="M15 30 V46 M23 30 V46 M33 30 V46 M41 30 V46" />
          <path {...L()} d="M8 51 H48" />
          <g className={`${mv} origin-center group-hover:scale-[1.18]`}>
            <circle data-fill cx="49" cy="47" r="10" fill={A} />
            <path {...L("#fff", 2.8)} {...onTile} d="M44.5 47 L48 50.5 L54 44" />
          </g>
        </>
      )}
      {icon === "visa" && (
        <>
          <rect data-fill x="13" y="6" width="34" height="50" rx="5" fill={S} />
          <rect {...L()} x="13" y="6" width="34" height="50" rx="5" />
          <circle {...L()} cx="30" cy="26" r="9" />
          <path {...L()} d="M21 26 H39 M30 17 C26 22 26 30 30 35 C34 30 34 22 30 17" />
          <path {...L()} d="M21 45 H39" />
          <g className={`${mv} origin-center group-hover:rotate-[24deg] group-hover:scale-[1.2]`}>
            <path data-fill d="M50 38.5 l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2-4.6-4.4 6.3-.9z" fill={GOLD} />
          </g>
        </>
      )}
      {icon === "deadline" && (
        <>
          <rect data-fill x="6" y="12" width="40" height="38" rx="5" fill={S} />
          <rect {...L()} x="6" y="12" width="40" height="38" rx="5" />
          <path {...L()} d="M6 22 H46 M16 7 V16 M36 7 V16" />
          <path {...L()} d="M13 30 H19 M23 30 H29 M13 39 H19" />
          <circle data-fill cx="46" cy="46" r="13" {...cover} />
          <circle {...L(P, 2.8)} cx="46" cy="46" r="13" />
          <path {...L(W, 2.6)} d="M46 46 L51 49" />
          <g className="transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-[330deg]" style={{ transformOrigin: "46px 46px" }}>
            <path {...L(W, 2.6)} d="M46 46 V37.5" />
          </g>
        </>
      )}
      {icon === "invoice" && (
        <>
          <path data-fill d="M12 6 H44 V56 L39 52 L34 56 L28 52 L22 56 L17 52 L12 56 Z" fill={S} />
          <path {...L()} d="M12 6 H44 V56 L39 52 L34 56 L28 52 L22 56 L17 52 L12 56 Z" />
          <path {...L()} d="M19 16 H37 M19 23 H33 M19 30 H37" />
          <path {...L(A, 4)} d="M19 40 H32" />
          <g className={`${mv} group-hover:translate-x-[5px] group-hover:-translate-y-[4px]`}>
            <circle data-fill cx="49" cy="45" r="10" fill={W} />
            <path {...L("#fff", 2.6)} {...onTile} d="M44.5 45 H53 M49.5 41 L53.5 45 L49.5 49" />
          </g>
        </>
      )}
    </svg>
  );
}

/**
 * The cost calculator's symbol. Its display shows the example quote the way the real calculator does,
 * authority fee and our fee on separate lines, and each figure counts up as the tile arrives. Keys tap on hover.
 */
function Calculator() {
  const keys = Array.from({ length: 16 }, (_, k) => ({ x: 20 + (k % 4) * 40, y: 132 + Math.floor(k / 4) * 36, op: k % 4 === 3, eq: k === 15 }));
  const row = (y: number, label: string, n: number) => (
    <>
      <text x="30" y={y} fill="rgba(255,255,255,0.72)" fontSize="10">
        {label}
      </text>
      <text data-count={n} x="160" y={y} textAnchor="end" fill="rgba(255,255,255,0.92)" fontSize="10">
        {aed(n)}
      </text>
    </>
  );
  return (
    <svg viewBox="0 0 190 282" aria-hidden className="w-[160px] overflow-visible sm:w-[176px] lg:w-[196px]">
      <rect data-fill x="3" y="3" width="184" height="276" rx="26" fill="rgba(255,255,255,0.08)" />
      <rect {...line("rgba(255,255,255,0.45)", 2)} x="3" y="3" width="184" height="276" rx="26" />
      <rect data-fill x="18" y="18" width="154" height="100" rx="13" fill="rgba(255,255,255,0.14)" />
      <text x="30" y="37" fill="rgba(255,255,255,0.6)" fontSize="9.5" letterSpacing="0.05em">
        IFZA · 1 VISA · 1 YEAR
      </text>
      {row(57, "Authority fee", cost.authority)}
      {row(73, "Our fee", cost.ours)}
      <path {...line("rgba(255,255,255,0.3)", 1)} d="M30 83 H160" />
      <text x="30" y="104" fill="rgba(255,255,255,0.72)" fontSize="10">
        Total
      </text>
      <text data-count={cost.total} x="160" y="106" textAnchor="end" fill="#fff" fontSize="17" fontWeight="600" letterSpacing="-0.02em">
        {aed(cost.total)}
      </text>
      {keys.map((k, i) => (
        <g key={i} data-key>
          <rect
            x={k.x}
            y={k.y}
            width="30"
            height="28"
            rx="8"
            fill={k.eq ? PEACH : k.op ? MINT : "rgba(255,255,255,0.16)"}
            className="origin-center [transform-box:fill-box] group-hover:animate-[tk-press_1.6s_ease-in-out_infinite]"
            style={{ animationDelay: `${[0, 5, 10, 15, 3, 8, 13, 1, 6, 11, 2, 12, 7, 4, 9, 14][i] * 0.1}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

/** The tax calculator's symbol: a per cent sign beside the 0% and 9% bands. */
function TaxRates() {
  return (
    <svg viewBox="0 0 150 112" aria-hidden className="w-[104px] overflow-visible sm:w-[150px]">
      <circle {...line("#fff", 3)} cx="20" cy="30" r="10" />
      <circle {...line("#fff", 3)} cx="56" cy="78" r="10" />
      <path {...line(MINT, 3.4)} d="M60 18 L16 90" />
      <path {...line("rgba(255,255,255,0.5)", 2)} d="M80 96 H146" />
      <rect data-bar x="88" y="88" width="20" height="8" rx="3" fill="rgba(255,255,255,0.55)" />
      <g className={`${mv} origin-bottom group-hover:scale-y-[1.12]`}>
        <rect data-bar x="118" y="34" width="20" height="62" rx="3" fill={MINT} />
      </g>
      <text x="98" y="111" textAnchor="middle" fill="rgba(255,255,255,0.88)" fontSize="12.5">0%</text>
      <text x="128" y="111" textAnchor="middle" fill="rgba(255,255,255,0.88)" fontSize="12.5">9%</text>
    </svg>
  );
}

/** The small tiles: a light white-to-mint card, so only the two calculators carry strong colour. */
const LIGHT = "linear-gradient(150deg,#ffffff 0%,#f4fbf9 45%,#e4f4f0 100%)";

/** A tool tile: lifts on hover; navy-to-blue, blue-to-green, or the small tiles' light card. */
function Tile({ href, base, className, style, children }: { href: string; base: "dark" | "brand" | "fill"; className: string; style?: CSSProperties; children: ReactNode }) {
  const bg =
    base === "dark"
      ? "bg-[linear-gradient(135deg,#041d2d_0%,#0a3a63_55%,#0057a5_100%)] text-white"
      : base === "brand"
        ? "bg-[linear-gradient(120deg,#0057a5_0%,#0a407a_45%,#0b5c46_100%)] text-white"
        : "text-char";
  return (
    <Link
      href={href}
      data-tile
      style={style}
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[24px] shadow-[0_0_0_1px_rgba(1,104,106,0.09)] transition-[translate,background-color,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:shadow-[0_0_0_1px_rgba(1,104,106,0.12),0_30px_60px_-34px_rgba(1,72,74,0.45)] ${bg} ${className}`}
    >
      {base !== "fill" && <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(110%_80%_at_100%_0%,rgba(255,255,255,0.14),transparent_60%)]" />}
      {children}
    </Link>
  );
}

const Dot = () => (
  <span
    aria-hidden
    className="grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 group-hover:bg-white group-hover:text-[#01585a]"
  >
    <ArrowUpRight size={18} />
  </span>
);

/**
 * Bento of the free tools, each with its own symbol instead of a photo: the two calculators on strong
 * colour, the six small tools on light cards. The tiles rise into place with the scroll as they enter
 * the viewport; then each symbol draws itself in (the calculator's
 * keys pop up and its fee lines count to the example quote, the tax bands rise). Pointing at a tile
 * lifts it and sets its symbol moving. Scrolling back above rewinds it all.
 */
export function Tools() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]", el);
      // Each tile rises into place with the scroll, from the moment its top enters the viewport; tiles
      // further right start a little lower, so each row arrives as a wave. Tied to the scroll, it can't be missed.
      // The trigger is the tile's list item, which doesn't move, so the measured position is the real one.
      tiles.forEach((t) => {
        const col = gsap.utils.clamp(0, 3, Math.round((t.getBoundingClientRect().left - el.getBoundingClientRect().left) / Math.max(1, el.offsetWidth / 4)));
        gsap.fromTo(
          t,
          { y: 110 + col * 45, scale: 0.94, autoAlpha: 0.15 },
          { y: 0, scale: 1, autoAlpha: 1, ease: "power2.out", scrollTrigger: { trigger: t.parentElement ?? t, start: "top bottom", end: "top 62%", scrub: 0.7 } },
        );
      });
      tiles.forEach((t) => {
        const strokes = t.querySelectorAll<SVGElement>("[data-draw]");
        gsap.set(strokes, { strokeDasharray: 100, strokeDashoffset: 100 });
        const tl = gsap
          .timeline({ paused: true })
          .fromTo(t.querySelectorAll("[data-fill]"), { scale: 0.4, autoAlpha: 0, transformOrigin: "50% 50%" }, { scale: 1, autoAlpha: 1, duration: 0.9, ease: "back.out(1.7)", stagger: 0.06 }, 0.15)
          .to(strokes, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: 0.06 }, 0.2);
        const keys = t.querySelectorAll("[data-key]");
        if (keys.length) tl.fromTo(keys, { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(2.4)", stagger: { each: 0.03, from: "start" } }, 0.4);
        const bars = t.querySelectorAll("[data-bar]");
        if (bars.length) tl.fromTo(bars, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.9, ease: "expo.out", stagger: 0.15 }, 0.5);
        t.querySelectorAll<SVGTextElement>("[data-count]").forEach((n, k) => {
          const to = Number(n.dataset.count);
          const o = { v: 0 };
          tl.fromTo(o, { v: 0 }, { v: to, duration: 1.6, ease: "expo.out", onUpdate: () => void (n.textContent = aed(Math.round(o.v / 10) * 10)) }, 0.5 + k * 0.12);
        });
        ScrollTrigger.create({ trigger: t.parentElement ?? t, start: "top 72%", onEnter: () => tl.timeScale(1).play(), onLeaveBack: () => tl.timeScale(2).reverse() });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="sec" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Smart tools</p>
          <h2 id="tools-title" className="t-h2 max-w-[22ch] text-balance lg:col-span-9">
            Work it out <span className="abh-grad-text">yourself.</span>
          </h2>
          <p className="t-body text-ash lg:col-span-6 lg:col-start-4">Free tools that give you a straight answer before you speak to anyone.</p>
        </div>

        <ul data-bento data-static className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li className="sm:col-span-2 lg:row-span-2">
            <Tile href={tools.big.href} base="dark" className="min-h-[340px] p-8 lg:min-h-[440px] lg:p-10">
              <span className="inline-flex self-start rounded-full bg-white/12 px-3 py-1.5 text-[13px] text-white/80 backdrop-blur">Calculator</span>
              <span className="mt-5 block max-w-[12ch] text-[clamp(32px,3.6vw,52px)] leading-[1.02] tracking-[-0.035em]">{tools.big.title}</span>
              <span className="mt-5 block max-w-[40ch] text-[17px] leading-[1.5] text-white/75 lg:max-w-[28ch]">{tools.big.text}</span>
              <span className="mt-8 self-end lg:absolute lg:right-10 lg:bottom-10 lg:mt-0">
                <Calculator />
              </span>
              <span aria-hidden className="mt-auto inline-flex pt-8">
                <Button
                  as="span"
                  variant="light"
                  group
                  icon={
                    <span className="hbtn-dot">
                      <ArrowUpRight strokeWidth={2.2} />
                      <ArrowUpRight strokeWidth={2.2} />
                    </span>
                  }
                >
                  Open the calculator
                </Button>
              </span>
            </Tile>
          </li>
          <li className="sm:col-span-2">
            <Tile href={tools.tax.href} base="brand" className="min-h-[210px] p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-[13px] text-white/85 backdrop-blur">Calculator</span>
                  <span className="mt-4 block text-[clamp(24px,2.2vw,32px)] leading-[1.1] tracking-[-0.03em]">{tools.tax.title}</span>
                  <span className="mt-2 block text-[16px] text-white/80">{tools.tax.text}</span>
                </div>
                <TaxRates />
              </div>
              <span className="mt-auto pt-6">
                <Dot />
              </span>
            </Tile>
          </li>
          <li className="min-w-0 sm:contents">
            <ul
              aria-label="More free tools"
              data-lenis-prevent-touch
              className="-mx-(--gx) flex snap-x snap-mandatory scroll-px-(--gx) gap-3 overflow-x-auto px-(--gx) pb-1 [scrollbar-width:none] sm:contents [&::-webkit-scrollbar]:hidden"
            >
              {tools.small.map((t) => {
                return (
                  <li key={t.title} className="w-[80vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none">
                    <Tile href={t.href} base="fill" style={{ backgroundImage: LIGHT }} className="min-h-[300px] p-6">
                      <span aria-hidden className="pointer-events-none absolute right-4 bottom-4 -z-10">
                        <ToolSymbol icon={t.icon} />
                      </span>
                      <span className="inline-flex self-start rounded-full bg-[#01686a]/[0.08] px-3 py-1 text-[13px] text-[#01686a]">{t.kind}</span>
                      <span className="mt-4 block text-[20px] leading-[1.2] tracking-[-0.02em]">{t.title}</span>
                      <span className="mt-2 block text-[15px] leading-[1.45] text-ash">{t.text}</span>
                      <span className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full bg-[#01686a] py-2 pr-3 pl-4 text-[14px] font-medium text-white transition-colors duration-300 group-hover:bg-[#01585a]">
                        {t.cta}
                        <ArrowUpRight size={16} className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45" />
                      </span>
                    </Tile>
                  </li>
                );
              })}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
}
