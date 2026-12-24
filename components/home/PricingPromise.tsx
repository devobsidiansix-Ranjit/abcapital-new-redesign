"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { promises } from "./data";

gsap.registerPlugin(ScrollTrigger);

/** Photo always behind each promise, and the solid colour it fades into under the text (navy, blue, green). */
const images = [
  "/assets/images/promises/transparent-pricing.jpg",
  "/assets/images/promises/no-hidden-charges.jpg",
  "/assets/images/promises/price-match.jpg",
];
const fades = [
  "bg-[linear-gradient(180deg,rgba(7,31,51,0.5)_0%,rgba(7,31,51,0.2)_24%,rgba(7,31,51,0.82)_52%,#071f33_70%,#071f33_100%)]",
  "bg-[linear-gradient(180deg,rgba(10,64,122,0.5)_0%,rgba(10,64,122,0.2)_24%,rgba(10,64,122,0.84)_52%,#0a407a_70%,#0a407a_100%)]",
  "bg-[linear-gradient(180deg,rgba(11,92,70,0.5)_0%,rgba(11,92,70,0.2)_24%,rgba(11,92,70,0.84)_52%,#0b5c46_70%,#0b5c46_100%)]",
];

/** Local pointer position inside a card. */
function at(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
}

/**
 * Fair pricing promise. As each card enters the viewport it rises smoothly into place: the card lifts
 * and settles, its number slides up, the copy follows and a sheen runs across. Cards side by side
 * arrive a beat apart. Scrolling back above sends them down again. Each photo drifts with the
 * scroll (parallax) inside its card, fading into a solid colour (navy, blue, green) under the text.
 * Hovering tilts the card toward the pointer and drifts the photo against it.
 */
export function PricingPromise() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
      cards.forEach((c) => {
        // Cards in the same row arrive one after another; on phones each card is its own row
        const col = cards.filter((o) => Math.abs(o.offsetTop - c.offsetTop) < 4 && o.offsetLeft < c.offsetLeft).length;
        const tile = c.querySelector<HTMLElement>("[data-tilt]")!;
        const tl = gsap
          .timeline({ paused: true, delay: col * 0.14, defaults: { ease: "expo.out" } })
          .fromTo(tile, { y: 90, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.4 }, 0)
          .fromTo(c.querySelector("[data-num]"), { yPercent: 110 }, { yPercent: 0, duration: 1.1 }, 0.25)
          .fromTo(c.querySelectorAll("[data-copy]"), { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08 }, 0.35)
          .fromTo(c.querySelector("[data-sheen]"), { xPercent: -120 }, { xPercent: 260, duration: 1.3, ease: "power2.inOut" }, 0.3);
        // The list item itself never moves, so it is a steady trigger
        ScrollTrigger.create({ trigger: c, start: "top 90%", onEnter: () => tl.timeScale(1).restart(true), onLeaveBack: () => tl.timeScale(1.6).reverse() });

        // Parallax: the photo layer is taller than the card and drifts with the scroll
        gsap.fromTo(c.querySelector("[data-par]"), { yPercent: -9 }, { yPercent: 9, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  const leave = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    gsap.to(e.currentTarget.querySelector("[data-media] img"), { x: 0, y: 0, duration: 0.9, ease: "power3.out" });
    gsap.to(e.currentTarget.querySelector("[data-tilt]"), { rotateX: 0, rotateY: 0, duration: 0.9, ease: "elastic.out(1, 0.6)" });
  };
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const p = at(e);
    const nx = p.x / p.w - 0.5, ny = p.y / p.h - 0.5;
    gsap.to(e.currentTarget.querySelector("[data-tilt]"), { rotateY: nx * 10, rotateX: -ny * 10, duration: 0.6, ease: "power3.out" });
    gsap.to(e.currentTarget.querySelector("[data-media] img"), { x: nx * -18, y: ny * -18, duration: 0.8, ease: "power3.out" });
  };

  return (
    <section ref={root} className="sec relative" aria-labelledby="promise-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Our promise</p>
          <h2 id="promise-title" className="t-h2 max-w-[22ch] text-balance lg:col-span-9">
            Fair and <span className="abh-grad-text">transparent</span> pricing.
          </h2>
        </div>

        <ul data-static className="relative mt-12 grid gap-5 [perspective:1400px] md:grid-cols-3">
          {promises.map((p, i) => (
            <li key={p.title} data-card onPointerLeave={leave} onPointerMove={move} className="group [transform-style:preserve-3d]">
              <div data-tilt className="relative flex min-h-[380px] flex-col overflow-hidden rounded-[24px] p-8 text-white shadow-[0_30px_80px_-40px_rgba(7,31,51,0.7)] [transform-style:preserve-3d] lg:min-h-[440px] lg:p-10">
                {/* Photo, always shown, fading into the card's colour under the text */}
                <div data-media aria-hidden className="absolute inset-0">
                  <div data-par className="absolute inset-x-0 -inset-y-[12%] will-change-transform">
                    <img src={asset(images[i])} alt="" loading="lazy" className="absolute -inset-[18px] size-[calc(100%+36px)] max-w-none object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  </div>
                  <span className={`absolute inset-0 ${fades[i]}`} />
                </div>
                <span data-sheen aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/4 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.65),transparent)] opacity-70 mix-blend-soft-light" />

                <span className="relative flex items-start justify-between">
                  <span className="block overflow-hidden text-[64px] leading-none font-medium tracking-[-0.05em] lg:text-[88px]">
                    <span data-num className="inline-block text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.35)]">0{i + 1}</span>
                  </span>
                  <span aria-hidden className="mt-2 rounded-full bg-white/18 px-3 py-1 text-[12px] tracking-[0.08em] text-white uppercase backdrop-blur">Promise</span>
                </span>
                <h3 data-copy className="t-h3 relative mt-auto pt-10 text-white">{p.title}</h3>
                <p data-copy className="relative mt-3 text-[17px] leading-[1.5] text-white/85">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
