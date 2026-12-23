"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger);

type Logo = { src: string; alt: string };

/**
 * Infinite logo rows. Each row runs on a GSAP loop whose speed follows the scroll:
 * scroll faster and the rows race and lean into the motion, then ease back.
 */
function Rows({ rows, label, tall = false }: { rows: { logos: Logo[]; dir: 1 | -1 }[]; label: string; tall?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tracks = Array.from(el.querySelectorAll<HTMLElement>("[data-track]"));
      const loops = tracks.map((t) => {
        const dir = Number(t.dataset.dir);
        return gsap.fromTo(t, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: 38, ease: "none", repeat: -1 });
      });
      const skew = gsap.quickTo(tracks, "skewX", { duration: 0.5, ease: "power3" });
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (s) => {
          const v = s.getVelocity();
          const boost = 1 + Math.min(4, Math.abs(v) / 400);
          loops.forEach((l) => gsap.to(l, { timeScale: boost * (v < 0 ? -1 : 1), duration: 0.2, overwrite: true }));
          skew(gsap.utils.clamp(-8, 8, v / -250));
        },
      });
      const settle = gsap.ticker.add(() => {
        loops.forEach((l) => {
          const ts = l.timeScale();
          l.timeScale(ts + ((ts < 0 ? -1 : 1) - ts) * 0.04);
        });
      });
      return () => {
        st.kill();
        gsap.ticker.remove(settle);
        loops.forEach((l) => l.kill());
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} data-marquee aria-label={label} className="-my-10 grid gap-5 overflow-hidden py-10 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      {rows.map((r, ri) => (
        <ul key={ri} data-track data-dir={r.dir} className="flex w-max gap-5 will-change-transform">
          {[...r.logos, ...r.logos].map((l, i) => (
            <li key={i} aria-hidden={i >= r.logos.length} className={`grid shrink-0 place-items-center rounded-full border border-white bg-white/80 px-6 shadow-[0_10px_30px_-18px_rgba(1,72,74,0.5)] backdrop-blur ${tall ? "h-24 w-[230px] md:h-28 md:w-[280px]" : "h-20 w-[200px] md:h-24 md:w-[240px]"}`}>
              <img src={asset(l.src)} alt={i < r.logos.length ? l.alt : ""} loading="lazy" className="max-h-[78%] max-w-[92%] scale-[1.08] object-contain [clip-path:inset(4.5%)] mix-blend-multiply grayscale transition-[filter] duration-500 hover:grayscale-0" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Clients and the authorities we work with, right under the hero. */
export function LogoMarquee({ clients, partners }: { clients: Logo[]; partners: Logo[] }) {
  return (
    <section className="relative py-14 md:py-20" aria-labelledby="trust-title">
      <div className="wrap mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 id="trust-title" className="t-h3 max-w-[18ch]">
          Trusted by hundreds of <span className="abh-grad-text">businesses</span>
        </h2>
        <p className="max-w-[44ch] text-[16px] leading-[1.5] text-ash">Clients we have formed, and the UAE authorities we file with every week.</p>
      </div>
      <Rows label="Clients and partner authorities" tall rows={[{ logos: clients, dir: 1 }, { logos: partners, dir: -1 }]} />
    </section>
  );
}

/** Associated UAE banks: one fast row. */
export function BankStrip({ banks }: { banks: Logo[] }) {
  return (
    <section className="relative py-12 md:py-14" aria-labelledby="banks-title">
      <div className="wrap mb-8 flex items-baseline justify-between gap-6">
        <h2 id="banks-title" className="t-eyebrow text-ash">Associated UAE banks</h2>
        <p className="tnum text-[15px] text-ash">94% account opening approval</p>
      </div>
      <Rows label="Associated UAE banks" rows={[{ logos: banks, dir: -1 }]} />
    </section>
  );
}
