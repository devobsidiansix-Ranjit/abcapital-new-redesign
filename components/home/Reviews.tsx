"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reviews } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

const initials = (n: string) =>
  n
    .replace(/[^a-zA-Z ]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "G";

/**
 * Desktop: where each card lands once the section is reached (left % and top px of the board, and
 * its final tilt), and how it lies in the starting pile (tilt, and a small offset from the centre).
 * mr is the tilt in the phone column.
 */
const SPOTS = [
  { l: "0%", t: 46, r: -4, pr: -14, px: -30, py: 10, mr: 2 },
  { l: "34.5%", t: 0, r: 2, pr: 9, px: 20, py: -16, mr: -3 },
  { l: "69%", t: 58, r: 5, pr: -6, px: 36, py: 6, mr: 3 },
  { l: "3%", t: 366, r: 3, pr: 17, px: -16, py: 24, mr: -2 },
  { l: "35.5%", t: 318, r: -2, pr: -19, px: 8, py: -6, mr: 3 },
  { l: "67%", t: 382, r: -5, pr: 4, px: -4, py: 18, mr: -3 },
];
const TINTS = ["#e4f4f0", "#eaf1f7", "#fbf0e9"];

/**
 * Reviews, after cuberto.com's "Trusted by our clients". Until you reach the section the Google
 * reviews lie in one loose pile in the middle, stacked and tilted every which way; scrolling into
 * it deals them out, each sliding and turning to its own place on the board (and back into the
 * pile on the way up). Pointing at a card lifts it to the top and straightens it; on touch, a tap.
 *
 * The scroll moves the card itself; the hover turns only its face, so the two never fight.
 */
export function Reviews() {
  const root = useRef<HTMLElement>(null);
  const items = reviews.slice(0, SPOTS.length);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const pile = el.querySelector<HTMLElement>("[data-pile]")!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-rv]"));
    const faces = cards.map((c) => c.querySelector<HTMLElement>("[data-face]")!);
    const desk = () => matchMedia("(min-width: 768px)").matches;
    const tilt = (i: number) => (desk() ? SPOTS[i].r : SPOTS[i].mr);
    let z = cards.length + 1;

    // Lift on hover / tap: the face straightens (cancels the card's tilt) and grows a little
    const lift = (i: number) => {
      cards[i].style.zIndex = String(++z);
      gsap.to(faces[i], { rotate: -tilt(i), scale: 1.05, duration: 0.6, ease: "expo.out", overwrite: "auto" });
    };
    const drop = (i: number) => gsap.to(faces[i], { rotate: 0, scale: 1, duration: 0.9, ease: "elastic.out(1, 0.55)", overwrite: "auto" });
    const offs = cards.map((c, i) => {
      const enter = (e: PointerEvent) => e.pointerType === "mouse" && lift(i);
      const leave = (e: PointerEvent) => e.pointerType === "mouse" && drop(i);
      const tap = (e: PointerEvent) => {
        if (e.pointerType === "mouse") return;
        lift(i);
        setTimeout(() => drop(i), 1400);
      };
      c.addEventListener("pointerenter", enter);
      c.addEventListener("pointerleave", leave);
      c.addEventListener("pointerup", tap);
      return () => {
        c.removeEventListener("pointerenter", enter);
        c.removeEventListener("pointerleave", leave);
        c.removeEventListener("pointerup", tap);
      };
    });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      // From the pile (every card moved to the board's centre, tilted its own way) to its own spot
      const toCentre = (c: HTMLElement, axis: "x" | "y") =>
        axis === "x" ? pile.offsetWidth / 2 - (c.offsetLeft + c.offsetWidth / 2) : Math.min(240, pile.offsetHeight * 0.36) - (c.offsetTop + c.offsetHeight / 2);
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: pile, start: "top 62%", end: "top 6%", scrub: 1, invalidateOnRefresh: true },
      });
      cards.forEach((c, i) => {
        const s = SPOTS[i];
        tl.fromTo(
          c,
          { x: () => toCentre(c, "x") + s.px, y: () => toCentre(c, "y") + s.py, rotate: s.pr },
          { x: 0, y: 0, rotate: s.r, duration: 1 },
          i * 0.08,
        );
      });
      gsap.fromTo(el.querySelector("[data-quote]"), { scale: 0.6, opacity: 0, rotate: -12 }, { scale: 1, opacity: 1, rotate: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: 0.6 } });
    });
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      // Phones: a readable column; each card drops in spinning and lands slightly tilted on the one above
      cards.forEach((c, i) => {
        const side = i % 2 ? 1 : -1;
        gsap.fromTo(
          c,
          { y: 140, x: side * 30, rotate: tilt(i) + side * 18, autoAlpha: 0 },
          { y: 0, x: 0, rotate: tilt(i), autoAlpha: 1, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 98%", end: "top 62%", scrub: 0.7 } },
        );
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      cards.forEach((c, i) => gsap.set(c, { rotate: tilt(i) }));
    });

    return () => {
      offs.forEach((o) => o());
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} className="sec relative overflow-x-clip" aria-labelledby="reviews-title">
      <div className="wrap text-center">
        <p className="t-eyebrow text-ash">Reviews</p>
        <h2 id="reviews-title" className="t-h2 mx-auto mt-4 max-w-[18ch]">
          What founders say <span className="abh-grad-text">after the licence.</span>
        </h2>
        <span data-quote aria-hidden className="abh-grad-text mt-2 hidden select-none text-[140px] leading-[0.6] md:block">
          ”
        </span>
      </div>

      <div className="wrap">
        <ul data-pile data-static className="relative mx-auto mt-10 flex max-w-[1040px] flex-col md:mt-6 md:block md:h-[680px]">
          {items.map((r, i) => {
            const s = SPOTS[i];
            return (
              <li
                key={r.name + i}
                data-rv
                className="relative mx-auto w-[94%] max-w-[420px] cursor-default select-none will-change-transform [&:not(:first-child)]:-mt-4 md:absolute md:left-[var(--l)] md:top-[var(--t)] md:mx-0 md:mt-0! md:w-[31%] md:max-w-none"
                style={{ "--l": s.l, "--t": `${s.t}px`, zIndex: i + 1 } as CSSProperties}
              >
                <div
                  data-face
                  className="rounded-[6px] p-7 shadow-[0_30px_60px_-30px_rgba(1,72,74,0.35),0_0_0_1px_rgba(1,104,106,0.06)] md:p-9"
                  style={{ background: TINTS[i % TINTS.length] }}
                >
                  <span aria-hidden className="block text-[54px] leading-[0.6] text-[#01686a]/30">“</span>
                  <p className="mt-3 line-clamp-6 text-[16px] leading-[1.5] md:text-[17px]">{r.text}</p>
                  <span aria-hidden className="mt-6 block h-px w-10 bg-char/20" />
                  <p className="mt-4 flex items-center gap-3 text-[14px] text-ash">
                    <span aria-hidden className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#01686a] to-[#46c7b6] text-[13px] font-medium text-white">
                      {initials(r.name)}
                    </span>
                    <span>
                      <span className="block font-medium text-char">{r.name.replace(/\s*-$/, "")}</span>
                      <span aria-label="5 out of 5 stars on Google" className="text-[#0f9c94]">★★★★★</span> Google review
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
