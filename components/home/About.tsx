"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { asset } from "@/lib/asset";
import { logos } from "@/content/site";
import { Button } from "./Button";
import { founder } from "./data";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { k: "Founder", v: "Bharat Bajaj" },
  { k: "Tax agency", v: "FTA approved, TAN 30008239" },
  { k: "Licence", v: "No. 1543, SRTIP Sharjah" },
];
const STRIP = ["Licensing", "Banking", "Accounting", "VAT", "Corporate tax", "PRO", "Compliance"];
const SEAL = "FOUNDER · AB CAPITAL SERVICES · FOUNDER · AB CAPITAL SERVICES · ";

/** Words in their own masks, so each can rise out of it. */
const masked = (text: string, attr: string) =>
  text.split(" ").map((w, i) => (
    <Fragment key={i}>
      <span className="inline-block overflow-hidden pb-[0.08em] align-top">
        <span {...{ [attr]: "" }} className="inline-block will-change-transform">
          {w}
        </span>
      </span>{" "}
    </Fragment>
  ));

/**
 * About, led by the founder, built as a scroll-driven editorial spread. Every part is tied to the scroll
 * (scrubbed), so it moves exactly as fast as the reader and is fully shown by the time it is in view:
 * - the heading's words rise out of their masks while the FTA mark opens inline;
 * - the portrait card opens from a mask while the photo settles from a zoom anchored at the top edge
 *   (the head is never cropped), and the whole card drifts slower than the page (parallax);
 *   a seal turns, the 20-year badge counts up and the FTA badge slides in;
 * - the bio lights up word by word, the fact rules draw;
 * - a strip of what we do runs sideways with the scroll at the foot of the section.
 * The card also tilts after the pointer. With reduced motion everything is simply shown.
 */
export function About() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);

  // 3D tilt after the pointer
  useEffect(() => {
    const c = card.current;
    if (!c || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rx = gsap.quickTo(c, "rotationX", { duration: 0.8, ease: "power3" });
    const ry = gsap.quickTo(c, "rotationY", { duration: 0.8, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 8);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    return () => {
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = (trigger: Element, start: string, end: string) => ({ trigger, start, end, scrub: 0.8 });

      // Heading: eyebrow rule draws, words rise, the FTA mark opens
      gsap.timeline({ scrollTrigger: st(q("[data-head]")[0], "top bottom", "bottom 80%") })
        .fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
        .fromTo(q("[data-eyebrow]"), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "power2.out" }, 0)
        .fromTo(q("[data-hw]"), { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, stagger: 0.06, ease: "power3.out" }, 0.05)
        .fromTo(q("[data-chip]"), { width: "1.3em" }, { width: "4.6em", ease: "power2.inOut" }, 0.35);

      // Portrait: mask opens, photo settles from a top-anchored zoom, name rises, badges arrive
      const frame = q("[data-frame]")[0];
      gsap.timeline({ scrollTrigger: st(frame, "top bottom", "top 40%") })
        .fromTo(frame, { clipPath: "inset(14% 12% 14% 12% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "power2.out" }, 0)
        .fromTo(q("[data-pimg]"), { scale: 1.22 }, { scale: 1, ease: "power2.out" }, 0)
        .fromTo(q("[data-name] > span"), { yPercent: 110 }, { yPercent: 0, stagger: 0.08, ease: "power3.out" }, 0.45)
        .fromTo(q("[data-role]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1 }, 0.6)
        .fromTo(q("[data-pill]"), { y: -16, autoAlpha: 0 }, { y: 0, autoAlpha: 1 }, 0.4)
        .fromTo(q("[data-seal]"), { scale: 0.4, rotate: -90, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, ease: "back.out(1.6)" }, 0.35)
        .fromTo(q("[data-badge]"), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power3.out" }, 0.5)
        .fromTo(q("[data-fta]"), { x: -60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power3.out" }, 0.62)
        .fromTo(q("[data-years]"), { textContent: 0 }, { textContent: 20, snap: { textContent: 1 }, ease: "power1.out" }, 0.5);
      // The whole card drifts slower than the page; the photo never moves inside its frame
      gsap.fromTo(q("[data-drift]"), { y: 60 }, { y: -60, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(q("[data-seal-ring]"), { rotate: 360, duration: 18, ease: "none", repeat: -1 });

      // Copy: quote mark, bio word by word, rules draw
      const copy = q("[data-copy]")[0];
      gsap.fromTo(q("[data-quote]"), { scale: 0.3, rotate: -20, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, ease: "back.out(1.7)", scrollTrigger: st(copy, "top bottom", "top 80%") });
      const bio = q("[data-bio]")[0];
      gsap.fromTo(q("[data-bw]"), { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: st(bio, "top 95%", "bottom 85%") });
      gsap.timeline({ scrollTrigger: st(q("[data-facts]")[0], "top bottom", "bottom 92%") })
        .fromTo(q("[data-frule]"), { scaleX: 0 }, { scaleX: 1, stagger: 0.12, ease: "none" }, 0)
        .fromTo(q("[data-fact]"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12, ease: "power3.out" }, 0.1)
        .fromTo(q("[data-cta]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "power3.out" }, 0.35);

      // Strip: runs sideways with the scroll, the two rows in opposite directions
      gsap.fromTo(q("[data-strip='a']"), { xPercent: 0 }, { xPercent: -22, ease: "none", scrollTrigger: { trigger: q("[data-strips]")[0], start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(q("[data-strip='b']"), { xPercent: -22 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: q("[data-strips]")[0], start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  const strip = (dir: "a" | "b") => (
    <div data-strip={dir} className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform md:gap-12">
      {[...STRIP, ...STRIP, ...STRIP].map((w, i) => (
        <span key={i} className="flex items-center gap-8 md:gap-12">
          <span className={(i + (dir === "b" ? 1 : 0)) % 2 ? "text-transparent [-webkit-text-stroke:1.5px_rgba(27,27,28,0.35)]" : "text-char"}>{w}</span>
          <span aria-hidden className="size-3 rotate-45 rounded-[3px] bg-gradient-to-br from-[#01686a] to-[#46c7b6] md:size-4" />
        </span>
      ))}
    </div>
  );

  return (
    <section ref={root} className="sec relative overflow-x-clip" aria-labelledby="about-title">
      <div data-static className="wrap">
        {/* Heading */}
        <div data-head className="grid gap-6 lg:grid-cols-12">
          <div className="flex items-center gap-4 lg:col-span-3 lg:items-start lg:pt-5">
            <p data-eyebrow className="t-eyebrow text-ash">About</p>
            <span data-rule aria-hidden className="h-px w-16 origin-left bg-char/25 lg:mt-2 lg:w-24" />
          </div>
          <h2 id="about-title" className="text-[clamp(32px,4.4vw,64px)] leading-[1.1] tracking-[-0.035em] lg:col-span-9">
            {masked("One team for licensing, banking, tax and compliance, led by an", "data-hw")}
            <span
              data-chip
              className="relative inline-block h-[0.9em] w-[4.6em] overflow-hidden rounded-full border border-silver bg-white align-[-0.08em] shadow-[0_8px_24px_-12px_rgba(1,72,74,0.35)]"
              role="img"
              aria-label={logos.fta.alt}
            >
              <img src={asset(logos.fta.src)} alt="" width={logos.fta.width} height={logos.fta.height} className="absolute left-[0.3em] top-1/2 h-[0.62em] w-auto max-w-none -translate-y-1/2" />
            </span>{" "}
            {masked("FTA-approved tax agent.", "data-hw")}
          </h2>
        </div>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-6">
          {/* Founder portrait */}
          <div className="[perspective:1200px] lg:col-span-5">
            <div data-drift className="will-change-transform">
              <div ref={card} className="relative mx-auto max-w-[520px] will-change-transform [transform-style:preserve-3d]">
                <div data-frame className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#16191c] shadow-[0_60px_100px_-50px_rgba(1,47,49,0.7)]">
                  {/* Anchored at the top edge and zoomed from there, so the head is never cropped */}
                  <img
                    data-pimg
                    src={asset(founder.image)}
                    alt={`${founder.name}, ${founder.role}`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full origin-top object-cover object-[50%_0%] will-change-transform"
                  />
                  <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#0d1012]/90 via-[#0d1012]/45 to-transparent" />
                  <span data-pill className="pointer-events-none absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[13px] font-semibold text-char backdrop-blur">
                    Founder
                  </span>
                  <div className="pointer-events-none absolute inset-x-6 bottom-6 text-white md:inset-x-8 md:bottom-8">
                    <span data-name className="block text-[clamp(30px,3vw,44px)] font-semibold leading-[1.05] tracking-[-0.03em]">
                      {founder.name.split(" ").map((w) => (
                        <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-top last:mr-0">
                          <span className="inline-block">{w}</span>
                        </span>
                      ))}
                    </span>
                    <span data-role className="mt-1 block text-[15px] text-white/80">{founder.role}</span>
                  </div>
                </div>

                {/* Turning seal on the top-right corner */}
                <div data-seal aria-hidden className="absolute -right-4 -top-6 grid size-[104px] place-items-center rounded-full bg-white shadow-[0_24px_50px_-20px_rgba(1,72,74,0.45)] [transform:translateZ(70px)] md:-right-8 md:size-[118px]">
                  <svg data-seal-ring viewBox="0 0 120 120" className="absolute inset-0 size-full">
                    <defs>
                      <path id="about-seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                    </defs>
                    <text className="fill-[#01585a] text-[9.5px] font-semibold tracking-[0.2em]">
                      <textPath href="#about-seal">{SEAL}</textPath>
                    </text>
                  </svg>
                  <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-[#01585a] to-[#19b3a4] text-white">
                    <ArrowUpRight strokeWidth={2.2} className="size-5" />
                  </span>
                </div>

                {/* 20 years, counting up */}
                <span data-badge aria-hidden className="absolute -right-3 top-[40%] hidden rounded-[18px] bg-white px-5 py-4 shadow-[0_24px_50px_-20px_rgba(1,72,74,0.5)] [transform:translateZ(60px)] sm:block lg:-right-10">
                  <span className="block text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#01585a]">
                    <span data-years>20</span> yrs
                  </span>
                  <span className="mt-1 block text-[12px] text-ash">finance and tax</span>
                </span>

                {/* FTA badge */}
                <span data-fta aria-hidden className="absolute -left-3 bottom-[24%] hidden items-center gap-3 rounded-[18px] bg-white py-3 pl-3 pr-5 shadow-[0_24px_50px_-20px_rgba(1,72,74,0.5)] [transform:translateZ(50px)] sm:flex lg:-left-10">
                  <span className="grid size-10 place-items-center rounded-full bg-[#e6f4f2] text-[#01686a]">
                    <ShieldCheck strokeWidth={2} className="size-5" />
                  </span>
                  <span>
                    <span className="block text-[14px] font-semibold leading-tight text-char">FTA approved</span>
                    <span className="block text-[12px] text-ash">TAN 30008239</span>
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div data-copy className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <span data-quote aria-hidden className="abh-grad-text block origin-left text-[120px] leading-[0.5]">“</span>
            <p data-bio className="mt-6 text-[clamp(20px,1.7vw,26px)] leading-[1.45] tracking-[-0.015em]">
              {founder.bio.split(" ").map((w, i) => (
                <Fragment key={i}>
                  <span data-bw>{w}</span>{" "}
                </Fragment>
              ))}
            </p>

            <dl data-facts className="mt-12 grid gap-y-2 sm:grid-cols-3 sm:gap-x-6">
              {facts.map((f) => (
                <div key={f.k} className="relative pt-5">
                  <span data-frule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-char/20" />
                  <div data-fact>
                    <dt className="text-[14px] text-ash">{f.k}</dt>
                    <dd className="mt-1 text-[17px] font-semibold">{f.v}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div data-cta className="mt-10">
              <Button
                href="/about-us/"
                variant="dark"
                size="sm"
                icon={
                  <span aria-hidden className="hbtn-dot">
                    <ArrowUpRight strokeWidth={2.2} />
                    <ArrowUpRight strokeWidth={2.2} />
                  </span>
                }
              >
                Meet the whole team
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* What we do, running sideways with the scroll */}
      <div data-strips aria-hidden className="mt-20 grid gap-3 text-[clamp(40px,6.4vw,96px)] font-semibold leading-[1.05] tracking-[-0.04em] md:mt-28">
        {strip("a")}
        {strip("b")}
      </div>
    </section>
  );
}
