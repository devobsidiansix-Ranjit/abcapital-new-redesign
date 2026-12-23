"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORD = "ABCapital";
// Deep teal to bright teal, letter by letter
const FROM = [1, 88, 90];
const TO = [25, 179, 164];
const tint = (i: number) => {
  const t = i / (WORD.length - 1);
  return `rgb(${FROM.map((a, k) => Math.round(a + (TO[k] - a) * t)).join(" ")})`;
};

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

    // Fit the word to the full width of its box
    const fit = () => {
      w.style.fontSize = "100px";
      const k = el.clientWidth / w.getBoundingClientRect().width;
      w.style.fontSize = `${Math.floor(100 * k * 100) / 100}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);

    const letters = Array.from(w.querySelectorAll<HTMLElement>("[data-l]"));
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
            <span data-l className="inline-block will-change-transform" style={{ color: tint(i) }}>
              {ch}
            </span>
          </span>
        ))}
      </span>
    </div>
  );
}
