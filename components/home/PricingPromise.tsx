"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { promises } from "./data";

gsap.registerPlugin(ScrollTrigger);

const up = "/wp-content/uploads";
/** Photos behind each promise, revealed under the pointer. */
const images = [
  `${up}/2026/01/WhatsApp-Image-2026-01-23-at-17.28.22.jpeg`,
  "/assets/images/card-bg-img.jpg",
  `${up}/2026/10/Golden-Hour-Workday-Over-Dubai.webp`,
];

/** Local pointer position inside a card. */
function at(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
}

/**
 * Fair pricing promise. On scroll the three cards are dealt up
 * out of depth, flipping flat in a staggered 3D wave while a sheen runs across them. Hovering opens
 * the card's photo in a circle from the point the pointer entered and tilts the card toward it; the
 * circle closes toward the exit point. On touch screens the photo opens while the card is centred.
 */
export function PricingPromise() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: el, start: "top 88%", end: "top 12%", scrub: 1 },
      });
      tl.fromTo(
          cards,
          {
            rotateX: -68, rotateY: (i) => (i - 1) * -22, z: -520, yPercent: 55, xPercent: (i) => (1 - i) * 40,
            opacity: 0, transformOrigin: "50% 100%",
          },
          { rotateX: 0, rotateY: 0, z: 0, yPercent: 0, xPercent: 0, opacity: 1, stagger: 0.12, duration: 1 },
          0.1,
        )
        .fromTo(el.querySelectorAll("[data-num]"), { yPercent: 110 }, { yPercent: 0, stagger: 0.12, duration: 0.6 }, 0.45)
        .fromTo(el.querySelectorAll("[data-sheen]"), { xPercent: -120 }, { xPercent: 120, stagger: 0.12, duration: 0.9, ease: "none" }, 0.5);

      // Leaving: the cards drift apart a little at different speeds
      gsap.fromTo(cards, { y: 0 }, {
        y: (i) => [-30, -70, -110][i], ease: "none",
        scrollTrigger: { trigger: el, start: "center center", end: "bottom top", scrub: true },
      });
    });
    mm.add("(max-width: 767px), (hover: none)", () => {
      gsap.utils.toArray<HTMLElement>("[data-card]", el).forEach((card) => {
        ScrollTrigger.create({
          trigger: card, start: "top 62%", end: "bottom 38%",
          onToggle: (s) => reveal(card, s.isActive, card.offsetWidth / 2, card.offsetHeight / 2),
        });
      });
    });
    return () => mm.revert();
  }, []);

  function reveal(card: HTMLElement, open: boolean, x: number, y: number) {
    const media = card.querySelector<HTMLElement>("[data-media]");
    const img = card.querySelector<HTMLElement>("[data-media] img");
    if (!media || !img) return;
    card.dataset.on = String(open);
    gsap.killTweensOf(media);
    const r = Math.hypot(Math.max(x, card.offsetWidth - x), Math.max(y, card.offsetHeight - y)) + 20;
    gsap.fromTo(
      media,
      { clipPath: `circle(${open ? 0 : r}px at ${x}px ${y}px)` },
      { clipPath: `circle(${open ? r : 0}px at ${x}px ${y}px)`, duration: open ? 0.9 : 0.6, ease: open ? "expo.out" : "power3.inOut" },
    );
    gsap.to(img, { scale: open ? 1 : 1.25, duration: 1.4, ease: "expo.out" });
  }

  const enter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const p = at(e);
    reveal(e.currentTarget, true, p.x, p.y);
  };
  const leave = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const p = at(e);
    reveal(e.currentTarget, false, p.x, p.y);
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
          <h2 id="promise-title" className="t-h2 max-w-[14ch] lg:col-span-9">
            Fair and <span className="abh-grad-text">transparent</span> pricing.
          </h2>
        </div>

        <ul data-static className="relative mt-12 grid gap-5 [perspective:1400px] md:grid-cols-3">
          {promises.map((p, i) => (
            <li key={p.title} data-card data-on="false" onPointerEnter={enter} onPointerLeave={leave} onPointerMove={move} className="promise group [transform-style:preserve-3d]">
              <div data-tilt className="abh-card relative flex min-h-[300px] flex-col overflow-hidden p-8 shadow-[0_30px_80px_-40px_rgba(1,72,74,0.45)] [transform-style:preserve-3d] lg:min-h-[340px] lg:p-10">
                {/* Photo, opened in a circle from the pointer */}
                <div data-media aria-hidden className="absolute inset-0 [clip-path:circle(0px_at_50%_50%)]">
                  <img src={asset(images[i])} alt="" loading="lazy" className="absolute -inset-6 size-[calc(100%+48px)] max-w-none scale-125 object-cover" />
                  <span className="absolute inset-0 bg-[linear-gradient(160deg,rgba(1,88,90,0.55)_0%,rgba(1,40,42,0.88)_100%)]" />
                </div>
                <span data-sheen aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/4 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.65),transparent)] opacity-70 mix-blend-soft-light" />

                <span className="relative flex items-start justify-between">
                  <span className="block overflow-hidden text-[64px] leading-none font-medium tracking-[-0.05em] lg:text-[88px]">
                    <span data-num className="promise-num inline-block">0{i + 1}</span>
                  </span>
                  <span aria-hidden className="promise-tag mt-2 rounded-full px-3 py-1 text-[12px] tracking-[0.08em] uppercase">Promise</span>
                </span>
                <h3 className="promise-title t-h3 relative mt-auto pt-10">{p.title}</h3>
                <p className="promise-text relative mt-3 text-[17px] leading-[1.5]">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
