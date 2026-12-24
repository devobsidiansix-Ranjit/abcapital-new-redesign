"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { asset } from "@/lib/asset";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./Button";
import { services } from "./data";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

// The card's own background runs straight from mist to deep navy, as cuberto runs #eee to #000:
// one solid colour per frame, never a layer faded over another, so the middle reads as a clean grey.
const PALE = [238, 240, 241];
const DEEP = [7, 31, 51];
const INK = [27, 27, 28];

/**
 * Services as a stack of cards, after cuberto.com. Each card waits as a short pale row with its
 * title and number; as it rises up the screen it deepens from mist to grey to deep navy and
 * opens (grid rows 0fr to 1fr), the service photo fading in behind the copy. Cards fold back when
 * you scroll up again.
 *
 * Each frame reads every card's position first, then writes, so there is one layout per frame.
 */
export function Services() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-svc]"));
    const parts = cards.map((c) => ({
      card: c,
      body: c.querySelector<HTMLElement>("[data-body]")!,
      inner: c.querySelector<HTMLElement>("[data-inner]")!,
      vis: c.querySelector<HTMLElement>("[data-vis]")!,
      img: c.querySelector<HTMLElement>("[data-img]")!,
      head: c.querySelector<HTMLElement>("[data-head]")!,
      num: c.querySelector<HTMLElement>("[data-num]")!,
      p: -1,
      target: 0,
    }));

    const write = (q: (typeof parts)[number]) => {
      const p = q.p;
      const bg = smooth(clamp01(p / 0.8)); // colour leads, like cuberto
      q.card.style.backgroundColor = `rgb(${mix(PALE[0], DEEP[0], bg)} ${mix(PALE[1], DEEP[1], bg)} ${mix(PALE[2], DEEP[2], bg)})`;
      q.body.style.gridTemplateRows = `${p}fr`; // linear, the same value as cuberto's
      q.vis.style.opacity = String(smooth(clamp01((p - 0.15) / 0.85)));
      q.img.style.transform = `scale(${1.1 - 0.1 * p})`;
      const c = smooth(clamp01((p - 0.5) / 0.5)); // copy arrives last
      q.inner.style.opacity = String(c);
      q.inner.style.transform = `translate3d(0, ${(1 - c) * 20}px, 0)`;
      // The heading turns white as the card darkens behind it, keyed to the colour itself, so it never
      // sits as grey on grey for long
      const h = smooth(clamp01((bg - 0.22) / 0.3));
      q.head.style.color = `rgb(${mix(INK[0], 255, h)} ${mix(INK[1], 255, h)} ${mix(INK[2], 255, h)})`;
      q.num.style.opacity = String(0.45 + 0.25 * p);
    };

    const tick = () => {
      const vh = innerHeight;
      // Read every card's live position first (as cuberto does: a card waits just under the one
      // above it and rises with it, so the cards open one after another, never all at once) ...
      for (const q of parts) {
        const top = q.card.getBoundingClientRect().top;
        // 0 with the card top at ~78 % of the screen, 1 once it reaches ~36 % (cuberto: 680 to 320 of 900)
        q.target = reduced ? 1 : clamp01((vh * 0.78 - top) / (vh * 0.42));
      }
      // ... then write. Lenis already smooths the scroll, so progress follows it directly: the card
      // grows slower than the page moves, so the card below always keeps rising and never stalls.
      for (const q of parts) {
        if (Math.abs(q.target - q.p) < 0.0005) continue;
        q.p = q.target;
        write(q);
      }
    };

    tick();
    // Added a tick later so it runs after the Lenis scroll update in the same frame
    const id = window.setTimeout(() => gsap.ticker.add(tick), 0);
    return () => {
      window.clearTimeout(id);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <section className="sec text-char" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Services</p>
          <h2 id="svc-title" className="t-h2 max-w-[22ch] text-balance lg:col-span-9">One team for every step after the licence.</h2>
        </div>

        <ol ref={list} data-static className="mx-auto mt-14 grid max-w-[1160px] gap-2.5 md:mt-20">
          {services.map((s, i) => (
            <li key={s.title} data-svc className="relative isolate overflow-hidden rounded-[22px] bg-[#e9f1f0] md:rounded-[28px]">
              {/* AA Consultancy style: the photo sits beside the copy, never behind it. On desktop it fills the
                  right half; on phones it is a strip at the foot, behind the button only. Its edge is faded with a
                  mask, not a colour, so it melts into whatever colour the card has reached as it opens (no hard
                  seam while the card is still grey). Heading and paragraph always stand on clean, solid ground. */}
              <div data-vis aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[46%] overflow-hidden opacity-0 will-change-[opacity] [mask-image:linear-gradient(180deg,transparent_0%,#000_55%)] md:inset-y-0 md:left-auto md:h-auto md:w-[50%] md:[mask-image:linear-gradient(90deg,transparent_0%,#000_45%)]">
                <img data-img src={asset(s.image)} alt="" loading="lazy" className="h-full w-full object-cover will-change-transform" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,51,0.55)_0%,rgba(10,64,122,0.4)_55%,rgba(10,64,122,0.15)_100%)] md:bg-[linear-gradient(90deg,rgba(7,31,51,0.55)_0%,rgba(10,64,122,0.4)_40%,rgba(10,64,122,0.08)_100%)]" />
              </div>

              <div className="relative px-6 py-6 md:px-12 md:py-9">
                <div data-head className="flex items-start justify-between gap-6 text-char">
                  <h3 className="text-[clamp(24px,3vw,44px)] font-medium leading-[1.08] tracking-[-0.03em]">{s.title}</h3>
                  <span data-num className="tnum pt-1 text-[15px] opacity-45 md:text-[22px]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div data-body className="grid" style={{ gridTemplateRows: "0fr" }}>
                  <div className="min-h-0 overflow-hidden">
                    <div data-inner className="pt-5 opacity-0 md:pt-7">
                      <p className="max-w-[44ch] text-[16px] leading-[1.55] text-white/85 md:max-w-[40ch] md:text-[19px]">{s.text}</p>
                      <div className="mt-7 pb-1 md:mt-9">
                        <Button href={s.href} variant="light" size="sm" icon={
                            <span aria-hidden className="hbtn-dot">
                              <ArrowUpRight strokeWidth={2.2} />
                              <ArrowUpRight strokeWidth={2.2} />
                            </span>
                          }>
                          Explore
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
