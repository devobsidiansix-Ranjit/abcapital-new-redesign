"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BadgeCheck, CalendarClock, FileText, Landmark, ReceiptText, Split } from "lucide-react";
import { asset } from "@/lib/asset";
import { Button } from "./Button";
import { tools } from "./data";

gsap.registerPlugin(ScrollTrigger);

const ICONS = { split: Split, licence: FileText, bank: Landmark, visa: BadgeCheck, deadline: CalendarClock, invoice: ReceiptText } as const;
const R = "24px";

/** Which edge the pointer crossed, as the clip that hides the photo behind that edge. */
function edgeClip(e: RPointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  if (Math.abs(x) > Math.abs(y)) return x < 0 ? `inset(0% 100% 0% 0% round ${R})` : `inset(0% 0% 0% 100% round ${R})`;
  return y < 0 ? `inset(0% 0% 100% 0% round ${R})` : `inset(100% 0% 0% 0% round ${R})`;
}

/**
 * A tool tile. Pointing at it floods it with the tool's photo from the edge you came in by, under
 * a teal veil; the photo settles from a slight zoom and drifts against the cursor. On the two big
 * tiles the photo already shows faintly at rest.
 */
function Tile({ href, image, base, className, crop, children }: { href: string; image: string; base: "dark" | "brand" | "light"; className: string; crop?: boolean; children: ReactNode }) {
  // crop: drop the top of a picture whose upper band carries a printed title
  const fit = crop ? "object-cover object-bottom" : "object-cover";
  const open = `inset(0% 0% 0% 0% round ${R})`;
  const enter = (e: RPointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const t = e.currentTarget;
    gsap.fromTo(t.querySelector("[data-photo]"), { clipPath: edgeClip(e) }, { clipPath: open, duration: 0.85, ease: "expo.out", overwrite: true });
    gsap.fromTo(t.querySelector("[data-photo] img"), { scale: 1.18 }, { scale: 1.06, duration: 1.2, ease: "expo.out", overwrite: "auto" });
  };
  const leave = (e: RPointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const t = e.currentTarget;
    gsap.to(t.querySelector("[data-photo]"), { clipPath: edgeClip(e), duration: 0.6, ease: "expo.out", overwrite: true });
    gsap.to(t.querySelector("[data-photo] img"), { x: 0, y: 0, duration: 0.8, ease: "power3" });
  };
  const move = (e: RPointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget.querySelector("[data-photo] img"), { x: ((e.clientX - r.left) / r.width - 0.5) * -28, y: ((e.clientY - r.top) / r.height - 0.5) * -28, duration: 0.9, ease: "power3" });
  };
  const bg = base === "dark" ? "bg-[#011f21] text-white" : base === "brand" ? "bg-[#01585a] text-white" : "bg-white/75 text-char backdrop-blur hover:text-white data-[on=true]:text-white";

  return (
    <Link
      href={href}
      data-tile
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerMove={move}
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[24px] shadow-[0_0_0_1px_rgba(1,104,106,0.09)] transition-colors duration-500 ${bg} ${className}`}
    >
      {/* Faint photo at rest on the big tiles */}
      {base !== "light" && (
        <span aria-hidden className="absolute inset-0 -z-20">
          <img src={asset(image)} alt="" loading="lazy" className={`w-full opacity-60 mix-blend-luminosity ${fit} ${crop ? "absolute bottom-0 h-[150%]" : "h-full"}`} />
          <span className={`absolute inset-0 ${base === "dark" ? "bg-[linear-gradient(115deg,#011f21_28%,rgba(1,31,33,0.72)_60%,rgba(1,31,33,0.4))]" : "bg-[linear-gradient(115deg,#01585a_30%,rgba(1,88,90,0.7)_65%,rgba(1,88,90,0.45))]"}`} />
        </span>
      )}
      {/* Full photo on hover, from the edge you came in by */}
      <span data-photo aria-hidden className="absolute inset-0 -z-10 overflow-hidden" style={{ clipPath: `inset(100% 0% 0% 0% round ${R})` }}>
        <img src={asset(image)} alt="" loading="lazy" className={`absolute -inset-x-[20px] bottom-[-20px] w-[calc(100%+40px)] max-w-none ${fit} ${crop ? "h-[150%]" : "top-[-20px] h-[calc(100%+40px)]"}`} />
        <span className="absolute inset-0 bg-[linear-gradient(150deg,rgba(1,31,33,0.88)_0%,rgba(1,47,49,0.62)_55%,rgba(1,56,58,0.35)_100%)]" />
      </span>
      {children}
    </Link>
  );
}

const Dot = ({ light }: { light?: boolean }) => (
  <span
    aria-hidden
    className={`grid size-11 place-items-center rounded-full transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 group-data-[on=true]:rotate-45 ${
      light ? "text-char shadow-[0_0_0_1px_rgba(1,104,106,0.2)] group-hover:bg-white group-hover:text-[#01585a] group-hover:shadow-none group-data-[on=true]:bg-white group-data-[on=true]:text-[#01585a] group-data-[on=true]:shadow-none" : "bg-white/15 text-white group-hover:bg-white group-hover:text-[#01585a] group-data-[on=true]:bg-white group-data-[on=true]:text-[#01585a]"
    }`}
  >
    <ArrowUpRight size={18} />
  </span>
);

/** Bento of the free tools; each tile floods with its own photo on hover, or on touch screens while it is centred. */
export function Tools() {
  const root = useRef<HTMLElement>(null);

  // Touch screens have no hover: each tile floods with its photo while it sits in the middle of the screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(hover: none), (max-width: 767px)", () => {
      const open = `inset(0% 0% 0% 0% round ${R})`;
      gsap.utils.toArray<HTMLElement>("[data-tile]", el).forEach((tile) => {
        const photo = tile.querySelector("[data-photo]");
        const img = tile.querySelector("[data-photo] img");
        const show = (on: boolean, fromBelow: boolean) => {
          tile.dataset.on = String(on);
          const edge = fromBelow ? `inset(100% 0% 0% 0% round ${R})` : `inset(0% 0% 100% 0% round ${R})`;
          gsap.to(photo, { clipPath: on ? open : edge, duration: on ? 1 : 0.7, ease: "expo.out", overwrite: true, ...(on ? { startAt: { clipPath: edge } } : {}) });
          gsap.to(img, { scale: on ? 1.06 : 1.18, duration: 1.3, ease: "expo.out", overwrite: true });
        };
        ScrollTrigger.create({
          trigger: tile, start: "top 68%", end: "bottom 32%",
          onEnter: () => show(true, true),
          onEnterBack: () => show(true, false),
          onLeave: () => show(false, false),
          onLeaveBack: () => show(false, true),
        });
      });
      return () => gsap.utils.toArray<HTMLElement>("[data-tile]", el).forEach((t) => delete t.dataset.on);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="sec" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Smart tools</p>
          <h2 id="tools-title" className="t-h2 max-w-[14ch] lg:col-span-9">
            Work it out <span className="abh-grad-text">yourself.</span>
          </h2>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li className="sm:col-span-2 lg:row-span-2">
            <Tile href={tools.big.href} image={tools.big.image} base="dark" crop className="min-h-[340px] p-8 lg:min-h-[440px] lg:p-10">
              <span className="inline-flex self-start rounded-full bg-white/12 px-3 py-1.5 text-[13px] text-white/80 backdrop-blur">Calculator</span>
              <span className="mt-5 block max-w-[12ch] text-[clamp(32px,3.6vw,52px)] leading-[1.02] tracking-[-0.035em]">{tools.big.title}</span>
              <span className="mt-5 block max-w-[40ch] text-[17px] leading-[1.5] text-white/75">{tools.big.text}</span>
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
            <Tile href={tools.tax.href} image={tools.tax.image} base="brand" className="min-h-[210px] p-8">
              <span className="inline-flex self-start rounded-full bg-white/15 px-3 py-1.5 text-[13px] text-white/85 backdrop-blur">Calculator</span>
              <span className="mt-4 block text-[clamp(24px,2.2vw,32px)] leading-[1.1] tracking-[-0.03em]">{tools.tax.title}</span>
              <span className="mt-2 block text-[16px] text-white/80">{tools.tax.text}</span>
              <span className="mt-auto pt-6">
                <Dot />
              </span>
            </Tile>
          </li>
          {tools.small.map((t) => {
            const Icon = ICONS[t.icon as keyof typeof ICONS];
            return (
              <li key={t.title}>
                <Tile href={t.href} image={t.image} base="light" className="min-h-[200px] p-6">
                  <span aria-hidden className="grid size-11 place-items-center rounded-[14px] bg-[#e4f4f0] text-[#01585a] transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white group-data-[on=true]:bg-white/15 group-data-[on=true]:text-white">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="mt-5 block text-[20px] leading-[1.2] tracking-[-0.02em]">{t.title}</span>
                  <span className="mt-auto pt-6">
                    <Dot light />
                  </span>
                </Tile>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
