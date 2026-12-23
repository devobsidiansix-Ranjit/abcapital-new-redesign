"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHATSAPP_LINK } from "@/content/site";
import { Button } from "./Button";
import type { Liquid } from "./hero-liquid";
import { aed, comparison, cost, proof } from "./data";

gsap.registerPlugin(ScrollTrigger);

const IMG = "/assets/images/bg-img.jpg";
const LINE1 = "Set up in the UAE.";
/** Second line cycles. Claims come from the live home page (/original). */
const ROTATE = ["Every fee published.", "Licence in 3 days.", "94% bank approvals."];
const GRAD = ["#01585a", "#0b8f8a", "#2bb7a8", "#46c7b6"];

const figures = [proof.lead, ...proof.more.filter((f) => f.label !== "nationalities served")]
  .slice(0, 3)
  .map((f) => ({ label: f.label, value: typeof f.value === "number" ? f.value.toLocaleString("en-US") + ("suffix" in f ? f.suffix : "") : f.value }));

const notes = [
  { label: "Free zone licence", value: comparison.find((r) => r.label === "Timeline")?.values[1] ?? "3 to 7 days", note: "Typical timeline to the issued licence", pos: "left-[4%] top-[12%]" },
  { label: "IFZA licence, 1 visa, 1 year", value: aed(cost.total), note: `${aed(cost.authority)} authority fee + ${aed(cost.ours)} our fee`, pos: "right-0 top-[42%]" },
  { label: "Tax agency", value: "FTA approved", note: "TAN 30008239", pos: "left-[12%] top-[72%]" },
];

/** Colour for character i of n along the teal gradient. */
function gradAt(i: number, n: number) {
  const t = n <= 1 ? 0 : i / (n - 1);
  const seg = Math.min(GRAD.length - 2, Math.floor(t * (GRAD.length - 1)));
  const k = t * (GRAD.length - 1) - seg;
  const a = GRAD[seg].match(/\w\w/g)!.map((h) => parseInt(h, 16));
  const b = GRAD[seg + 1].match(/\w\w/g)!.map((h) => parseInt(h, 16));
  return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(",")})`;
}

/** Letters grouped by word, so lines wrap between words and never inside one. */
const chars = (text: string, attr: string, grad = false) => {
  const all = Array.from(text);
  let n = 0;
  return text.split(" ").map((word, wi, words) => (
    <span key={wi} className="inline-block whitespace-nowrap">
      {Array.from(word + (wi < words.length - 1 ? " " : "")).map((ch) => {
        const i = n++;
        return (
          <span key={i} {...{ [attr]: "" }} className="inline-block will-change-transform" style={grad ? { color: gradAt(i, all.length) } : undefined}>
            {ch === " " ? " " : ch}
          </span>
        );
      })}
    </span>
  ));
};

/**
 * Home hero, white theme. The skyline is a Three.js liquid surface (flows slowly, ripples
 * under the mouse, waves on scroll) behind a white veil with drifting teal light. The
 * headline arrives letter by letter, the second line cycles, and on scroll the letters
 * scatter upwards at different speeds while the photo sinks and grows.
 * The older particle hero is kept in ./hero-3d/HeroParticles.tsx.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = root.current;
    const host = stage.current;
    if (!el || !host) return;
    const q = gsap.utils.selector(el);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let liquid: Liquid | null = null;
    let cancelled = false;
    let progress = 0;

    if (document.createElement("canvas").getContext("webgl2")) {
      const mobile = window.innerWidth < 1024;
      import("./hero-liquid")
        .then(({ mountLiquid }) => mountLiquid(host, IMG, { reduced, focus: mobile ? [0.47, 0.3] : [0.5, 0.22], onReady: () => setLive(true) }))
        .then((l) => {
          if (cancelled) return l.dispose();
          liquid = l;
          l.setScroll(progress);
        })
        .catch(() => {});
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let breath: gsap.core.Tween | undefined;
      const rot = q("[data-rot]");
      const rotChars = rot.map((r) => r.querySelectorAll("[data-rc]"));

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo(q("[data-img]"), { scale: 1.22, opacity: 0, filter: "blur(14px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 2.2, ease: "power3.out" }, 0)
        .fromTo(q("[data-eyebrow]"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.3)
        .fromTo(q("[data-ch]"), { yPercent: 115, rotateX: -80, opacity: 0 }, { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.3, stagger: 0.028 }, 0.4)
        .fromTo(rotChars[0], { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.022 }, 0.7)
        .fromTo(q("[data-copy]"), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12 }, 1)
        .fromTo(q("[data-fig]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, 1.2)
        .fromTo(q("[data-note]"), { y: 60, opacity: 0, rotate: (i) => [-6, 5, -4][i] ?? 0, scale: 0.9 }, { y: 0, opacity: 1, rotate: 0, scale: 1, duration: 1.4, stagger: 0.15 }, 1)
        .fromTo(q("[data-cue]"), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.6)
        .add(() => {
          breath = gsap.to(q("[data-img]"), { scale: 1.05, duration: 16, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });

      // Cycle the second line: letters leave upwards, the next phrase rises from below
      const cycle = gsap.timeline({ repeat: -1, delay: 3.2 });
      rot.forEach((_, i) => {
        const next = (i + 1) % rot.length;
        cycle
          .to(rotChars[i], { yPercent: -115, opacity: 0, duration: 0.55, stagger: 0.014, ease: "power3.in" }, "+=2.4")
          .set(rot[i], { visibility: "hidden" })
          .set(rot[next], { visibility: "visible" })
          .fromTo(rotChars[next], { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.02, ease: "expo.out", immediateRender: false });
      });

      const scroll = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
          onUpdate: (s) => {
            progress = s.progress;
            liquid?.setScroll(progress);
          },
        },
      });
      scroll
        .fromTo(q("[data-bg]"), { yPercent: 0, scale: 1 }, { yPercent: 16, scale: 1.14 }, 0)
        .fromTo(q("[data-content]"), { yPercent: 0 }, { yPercent: -18 }, 0)
        .fromTo(q("[data-cue-wrap]"), { opacity: 1 }, { opacity: 0, duration: 0.15 }, 0)
        .fromTo(q("[data-blob]"), { yPercent: 0 }, { yPercent: (i) => (i % 2 ? -60 : 40) }, 0);
      // letters scatter upwards at their own speeds
      q("[data-ch]").forEach((c, i) => scroll.fromTo(c, { y: 0, opacity: 1 }, { y: -(60 + ((i * 37) % 7) * 34), rotate: ((i * 53) % 9) - 4, opacity: 0.2, duration: 0.6 }, 0.4));
      q("[data-chip]").forEach((c, i) => scroll.fromTo(c, { y: 0 }, { y: -(110 + i * 80) }, 0));

      return () => {
        breath?.kill();
        cycle.kill();
        intro.kill();
        scroll.scrollTrigger?.kill();
        scroll.kill();
      };
    });

    return () => {
      cancelled = true;
      mm.revert();
      liquid?.dispose();
    };
  }, []);

  return (
    <section ref={root} className="abh-hero relative isolate min-h-[100svh] overflow-hidden bg-white text-char" aria-labelledby="hero-title">
      {/* Photo: parallax on the wrapper; the liquid canvas sits over the fallback image */}
      <div data-bg aria-hidden className="absolute inset-y-0 left-0 -z-20 w-full will-change-transform lg:w-[125%]">
        <div data-img data-reveal className="absolute inset-0">
          <img
            src={IMG}
            alt=""
            width={2400}
            height={1600}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[47%_30%] lg:object-[50%_22%]"
          />
          <div ref={stage} className={`absolute inset-0 transition-opacity duration-1000 ${live ? "opacity-100" : "opacity-0"}`} />
        </div>
      </div>
      {/* White veil */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#fff_0%,rgba(255,255,255,0.94)_40%,rgba(255,255,255,0.8)_70%,rgba(255,255,255,0.55)_100%)] lg:bg-[linear-gradient(90deg,#fff_0%,rgba(255,255,255,0.96)_34%,rgba(255,255,255,0.62)_54%,rgba(255,255,255,0.04)_100%)]"
      />
      {/* Drifting teal light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span data-blob className="abh-blob left-[-12%] top-[-18%] h-[70vh] w-[70vh]" style={{ ["--c" as string]: "rgb(70 199 182 / 0.28)" }} />
        <span data-blob className="abh-blob bottom-[-25%] left-[25%] h-[60vh] w-[60vh]" style={{ ["--c" as string]: "rgb(1 104 106 / 0.14)", animationDelay: "-7s" }} />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-white to-transparent" />

      <div className="wrap relative flex min-h-[100svh] flex-col justify-center pb-12 pt-24 md:pb-16 lg:pt-28">
        <div data-content className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p
              data-eyebrow
              data-reveal
              className="inline-flex items-center gap-2.5 rounded-full border border-white bg-white/70 py-1.5 pl-3 pr-4 text-[12px] font-medium uppercase tracking-[0.1em] text-ash shadow-[0_8px_24px_-12px_rgba(1,104,106,0.4)] backdrop-blur-sm"
            >
              <span aria-hidden className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-copper/70 motion-reduce:animate-none" />
                <span className="relative size-1.5 rounded-full bg-copper" />
              </span>
              Clients from 50+ nationalities
            </p>

            <h1 id="hero-title" className="mt-[min(24px,3vh)] text-[clamp(36px,min(5.2vw,9vh),80px)] font-medium leading-[1.02] tracking-[-0.04em] [perspective:600px]">
              <span className="sr-only">
                {LINE1} {ROTATE[0]}
              </span>
              <span aria-hidden className="-my-[0.1em] block overflow-hidden py-[0.1em]">
                {chars(LINE1, "data-ch")}
              </span>
              <span aria-hidden data-rotwrap className="-my-[0.1em] grid overflow-hidden py-[0.1em] lg:whitespace-nowrap">
                {ROTATE.map((t, i) => (
                  <span key={t} data-rot className="col-start-1 row-start-1" style={i ? { visibility: "hidden" } : undefined}>
                    {chars(t, "data-rc", true)}
                  </span>
                ))}
              </span>
            </h1>

            <p data-copy data-reveal className="mt-[min(24px,3vh)] max-w-[42ch] text-[16px] leading-[1.55] text-ash md:text-[18px]">
              596 services priced in AED, with a price match guarantee. Each quote shows the authority fee and our fee on separate lines.
            </p>

            <div data-copy data-reveal className="mt-[min(32px,4vh)] flex flex-col gap-3 sm:flex-row">
              <Button href="#contact" variant="primary" icon={<span aria-hidden>→</span>}>
                Price my setup
              </Button>
              <Button href={WHATSAPP_LINK} external variant="ghost" className="text-char">
                Ask on WhatsApp
              </Button>
            </div>

            <dl className="mt-[min(40px,5vh)] grid max-w-[520px] grid-cols-3 border-t border-char/15 pt-4">
              {figures.map((f) => (
                <div key={f.label} data-fig data-reveal className="pr-4">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="tnum text-[clamp(20px,2vw,26px)] font-medium leading-none tracking-[-0.02em]">{f.value}</dd>
                  <dd className="mt-2 text-[13px] leading-[1.35] text-char/70 lg:text-ash">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="relative hidden min-h-[min(520px,62vh)] lg:col-span-5 lg:block" aria-label="Highlights">
            {notes.map((n, i) => (
              <li key={n.label} data-chip className={`absolute ${n.pos}`}>
                <div data-note data-reveal>
                  <div
                    className="abh-float relative w-[250px] rounded-[20px] border border-white/90 bg-white/75 py-4 pl-5 pr-4 shadow-[0_24px_60px_-24px_rgba(1,72,74,0.45)] backdrop-blur-md"
                    style={{ animationDelay: `${i * -1.7}s` }}
                  >
                    <span aria-hidden className="absolute left-0 top-4 h-7 w-[3px] rounded-r bg-gradient-to-b from-[#01686a] to-[#46c7b6]" />
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-ash">{n.label}</p>
                    <p className="tnum mt-1.5 text-[22px] font-medium leading-none tracking-[-0.02em]">{n.value}</p>
                    <p className="mt-2 text-[13px] leading-[1.4] text-ash">{n.note}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-cue-wrap aria-hidden className="pointer-events-none absolute bottom-8 left-[var(--gx)] hidden [@media(min-width:768px)_and_(min-height:820px)]:block">
          <div data-cue data-reveal className="flex items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-ash">
            <span className="relative block h-10 w-px overflow-hidden bg-silver">
              <span className="abh-cue absolute inset-x-0 top-0 h-1/2 bg-copper" />
            </span>
            Scroll
          </div>
        </div>
      </div>
    </section>
  );
}
