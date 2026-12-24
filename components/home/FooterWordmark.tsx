"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORD = "ABCapital";
/**
 * One continuous gradient across the whole word, deep and rich, no green: A&A navy into the site's deep
 * teal, ending in teal. Each letter carries the same gradient, sized to the whole word and shifted
 * to its own place in it, so the colour runs smoothly through the letters while each one still drops
 * from its own mask.
 */
/** How far (in em) each letter's box reaches past its glyph on the left and right. */
const PAD = 0.08;
const GRADIENT = "linear-gradient(100deg,#041d2d 0%,#05344a 22%,#01585a 48%,#01707a 72%,#0a8a86 100%)";

/**
 * The closing wordmark, after rejouice.com: "ABCapital" set bold, edge to edge across the footer.
 * Each time the footer scrolls into view the letters drop into place one after another, each from
 * behind its own mask; scrolling back up resets them, so it plays again on the next visit.
 */
export function FooterWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    const w = word.current;
    if (!el || !w) return;

    const letters = Array.from(w.querySelectorAll<HTMLElement>("[data-l]"));
    // Fit the word to the full width of its box, then lay the one gradient across all the letters
    const fit = () => {
      w.style.fontSize = "100px";
      const k = el.clientWidth / w.getBoundingClientRect().width;
      w.style.fontSize = `${Math.floor(100 * k * 100) / 100}px`;
      const box = w.getBoundingClientRect();
      const pad = parseFloat(w.style.fontSize) * PAD;
      letters.forEach((l) => {
        // The letter only slides up and down, so its left edge is steady. Its box reaches PAD beyond the
        // glyph on each side, so the gradient is that much wider than the word and shifted to match.
        const left = l.getBoundingClientRect().left - box.left;
        l.style.backgroundSize = `${box.width + 2 * pad}px 100%`;
        l.style.backgroundPosition = `${-(left + pad)}px 0`;
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => ro.disconnect();

    gsap.set(letters, { yPercent: -110 });
    const tl = gsap.timeline({ paused: true }).to(letters, { yPercent: 0, duration: 1.15, ease: "expo.out", stagger: 0.07 });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      onEnter: () => tl.restart(),
      onLeaveBack: () => tl.pause(0),
    });
    return () => {
      ro.disconnect();
      st.kill();
      tl.kill();
    };
  }, []);

  return (
    <div ref={box} data-static aria-hidden className="-mb-[0.1em] mt-16 select-none overflow-hidden md:mt-24">
      <span ref={word} className="inline-flex whitespace-nowrap font-bold leading-[0.84] tracking-[-0.06em]" style={{ fontSize: 100 }}>
        {WORD.split("").map((ch, i) => (
          // Each letter sits behind its own mask; the bottom padding leaves room for the p descender
          <span key={i} className="inline-block overflow-hidden pb-[0.24em] pr-[0.02em]">
            {/* The gradient is clipped to the text but only painted inside the letter's own box, and the glyphs
                reach past that tight box (leading 0.84, the p's descender, the bowls' overshoot). Padding grows the
                box over the whole glyph and the equal negative margin keeps the letters exactly where they were. */}
            <span
              data-l
              className="-mx-[0.08em] -mt-[0.12em] -mb-[0.26em] inline-block bg-clip-text px-[0.08em] pt-[0.12em] pb-[0.26em] text-transparent will-change-transform [-webkit-background-clip:text]"
              style={{ backgroundImage: GRADIENT, backgroundRepeat: "no-repeat" }}
            >
              {ch}
            </span>
          </span>
        ))}
      </span>
    </div>
  );
}
