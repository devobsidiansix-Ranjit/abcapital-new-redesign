"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/components/SmoothScroll";

/** Split a plain-text element into masked word spans. Returns the inner spans. */
/** True when the first painted background behind `el` (solid colour, or a gradient's first colour) is dark. */
function surfaceIsDark(el: Element | null): boolean {
  for (let n: Element | null = el; n && n !== document.documentElement; n = n.parentElement) {
    const cs = getComputedStyle(n);
    let rgb = cs.backgroundColor.match(/[\d.]+/g);
    if (rgb && (rgb.length < 4 || parseFloat(rgb[3]) > 0.5)) {
      // solid enough colour
    } else if (cs.backgroundImage.includes("gradient")) {
      rgb = cs.backgroundImage.match(/rgba?\(([^)]+)\)/)?.[1].match(/[\d.]+/g) ?? null;
      if (rgb && rgb.length >= 4 && parseFloat(rgb[3]) <= 0.5) rgb = null;
    } else rgb = null;
    if (rgb) {
      const [r, g, b] = rgb.slice(0, 3).map(Number);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140;
    }
  }
  return false;
}

/** Infinity (lemniscate) path for the intro ribbon mark, drawn in one continuous stroke. */
const INFINITY = "M70 35 C58 16 32 10 22 22 C12 34 18 54 34 55 C48 56 60 44 70 35 C80 26 92 14 106 15 C122 16 128 36 118 48 C108 60 82 54 70 35 Z";

/**
 * A card image gets inner parallax when its direct parent clips it (overflow hidden/clip)
 * and the image fills that parent, so the drift never spills over the card's text.
 * Returns that clipping frame, or null.
 */
function cardFrame(img: HTMLImageElement): HTMLElement | null {
  if (img.closest("header, nav, .marquee, [data-noparallax]") || img.getAttribute("aria-hidden") === "true") return null;
  const frame = img.parentElement;
  if (!frame || frame.matches("section, main, body")) return null;
  const cs = getComputedStyle(frame);
  if (!/(hidden|clip)/.test(cs.overflow + cs.overflowX + cs.overflowY)) return null;
  if (getComputedStyle(img).objectFit === "contain") return null;
  const i = img.getBoundingClientRect();
  const f = frame.getBoundingClientRect();
  if (i.width < 120 || i.height < 100 || !f.width || !f.height) return null;
  return (i.width * i.height) / (f.width * f.height) >= 0.85 ? frame : null;
}

function splitWords(el: HTMLElement, restores: (() => void)[]): HTMLElement[] {
  if (el.children.length > 0 || !el.textContent?.trim() || el.dataset.split) return [];
  const text = el.textContent;
  el.dataset.split = "1";
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const words = text.split(/\s+/).filter(Boolean);
  const inner: HTMLElement[] = [];
  words.forEach((w, i) => {
    const mask = document.createElement("span");
    mask.setAttribute("aria-hidden", "true");
    mask.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em";
    const span = document.createElement("span");
    span.style.display = "inline-block";
    span.textContent = w;
    mask.appendChild(span);
    el.appendChild(mask);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    inner.push(span);
  });
  restores.push(() => {
    el.textContent = text;
    delete el.dataset.split;
    el.removeAttribute("aria-label");
  });
  return inner;
}

const visible = (el: Element) => (el as HTMLElement).offsetParent !== null;

/**
 * Page-wide motion layer for the home page:
 * curtain intro, three.js hero, split-text headings, staggered section reveals,
 * image reveals + parallax, counters, magnetic buttons, card tilt, cursor, progress bar.
 */
export default function HomeMotion() {
  const bar = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const loader = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const railNum = useRef<HTMLSpanElement>(null);
  const railText = useRef<HTMLSpanElement>(null);
  const railBar = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const pillText = useRef<HTMLSpanElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    return lenis.on("scroll", ScrollTrigger.update);
  }, [lenis]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();
    const restores: (() => void)[] = [];
    const html = document.documentElement;

    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (curtain.current) curtain.current.style.display = "none";
    });

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((sec) => {
        const track = sec.querySelector<HTMLElement>("[data-hscroll-track]");
        const barEl = sec.querySelector<HTMLElement>("[data-hscroll-bar]");
        if (!track) return;
        const viewport = sec.querySelector<HTMLElement>("[data-hscroll-viewport]") ?? sec;
        const header = () => document.querySelector<HTMLElement>("header")?.offsetHeight ?? 0;
        const dist = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: () => `top ${header()}px`,
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barEl) gsap.set(barEl, { scaleX: self.progress });
            },
          },
        });
        gsap.from(sec.querySelectorAll("[data-hs-card]"), {
          opacity: 0,
          y: 60,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: sec, start: "top 70%", once: true },
        });
      });
      return () => {};
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const fine = window.matchMedia("(pointer: fine)").matches;
      const main = document.getElementById("main");
      const hero = main?.querySelector<HTMLElement>(":scope > section") ?? null;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("#main > section, .ab-site > footer")).filter((s) => s !== hero);

      html.style.overflow = "hidden";

      /* ---------- Card images: inner parallax (image drifts inside its clipped card) ---------- */
      document.querySelectorAll<HTMLImageElement>("#main img").forEach((img) => {
        const frame = cardFrame(img);
        if (!frame) return;
        // scale 1.4 leaves 20% overscan on each side, so ±16% travel never shows an edge.
        // force3D + will-change keep each image on its own GPU layer: moving it while scrolling is
        // then a cheap composite instead of a repaint every frame.
        img.style.willChange = "transform";
        gsap.fromTo(
          img,
          { yPercent: -16, scale: 1.4, transformOrigin: "50% 50%", force3D: true },
          {
            yPercent: 16,
            scale: 1.4,
            force3D: true,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      /* ---------- Hero background parallax ---------- */
      if (hero) {
        hero.querySelector<HTMLElement>(".container-x")?.style.setProperty("position", "relative");
        hero.querySelector<HTMLElement>(".container-x")?.style.setProperty("z-index", "1");

        const bg = hero.querySelector<HTMLElement>("img[aria-hidden]");
        if (bg) {
          gsap.to(bg, { yPercent: 14, scale: 1.08, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        }
      }

      /* ---------- Hero intro (runs after the curtain) ---------- */
      const intro = gsap.timeline({ paused: true });
      if (hero) {
        const h1 = hero.querySelector<HTMLElement>("h1");
        const words = h1 ? splitWords(h1, restores) : [];
        const eyebrow = hero.querySelector("p");
        const bullets = hero.querySelectorAll("ul li");
        const btns = hero.querySelectorAll(".btn");
        const form = hero.querySelector("form")?.parentElement;

        if (words.length) gsap.set(words, { yPercent: 115 });
        gsap.set([eyebrow, ...Array.from(bullets), ...Array.from(btns)].filter(Boolean), { opacity: 0, y: 24 });
        if (form) gsap.set(form, { opacity: 0, y: 50, scale: 0.97 });

        intro
          .to(eyebrow, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" })
          .to(words, { yPercent: 0, duration: 1.05, ease: "expo.out", stagger: 0.055 }, "-=0.45")
          .to(bullets, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.09 }, "-=0.6")
          .to(btns, { opacity: 1, y: 0, duration: 0.7, ease: "back.out(1.6)", stagger: 0.1 }, "-=0.5")
          .to(form ?? {}, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }, "-=1.1");
      }

      /* ---------- Section reveals ---------- */
      sections.forEach((sec) => {
        // Headings
        sec.querySelectorAll<HTMLElement>("h2").forEach((h) => {
          if (!visible(h)) return;
          const w = splitWords(h, restores);
          if (w.length) {
            gsap.set(w, { yPercent: 115 });
            ScrollTrigger.create({
              trigger: h,
              start: "top 88%",
              once: true,
              onEnter: () => gsap.to(w, { yPercent: 0, duration: 0.95, ease: "expo.out", stagger: 0.045 }),
            });
          } else {
            gsap.set(h, { opacity: 0, y: 36 });
            ScrollTrigger.create({ trigger: h, start: "top 88%", once: true, onEnter: () => gsap.to(h, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }) });
          }
        });

        const custom = sec.hasAttribute("data-custom");
        // Grouped items: stagger as a batch
        const groupSel = ".grid > *, article, details, dl > div, [class*='card']";
        let groups = custom ? [] : Array.from(sec.querySelectorAll<HTMLElement>(groupSel)).filter((el) => visible(el) && !el.closest(".marquee, nav, form"));
        groups = groups.filter((el) => !groups.some((o) => o !== el && o.contains(el)));
        if (groups.length) {
          gsap.set(groups, { opacity: 0, y: 56 });
          ScrollTrigger.batch(groups, {
            start: "top 90%",
            once: true,
            interval: 0.1,
            batchMax: 6,
            onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.95, ease: "power3.out", stagger: 0.09, overwrite: "auto" }),
          });
        }

        // Loose paragraphs, lists and buttons outside the groups
        const loose = (custom ? [] : Array.from(sec.querySelectorAll<HTMLElement>("p, ol > li, ul > li, a.btn"))).filter(
          (el) => visible(el) && !el.closest(".marquee, nav, form, h1, h2, h3, h4") && !groups.some((g) => g.contains(el)),
        );
        if (loose.length) {
          gsap.set(loose, { opacity: 0, y: 30 });
          ScrollTrigger.batch(loose, {
            start: "top 92%",
            once: true,
            interval: 0.08,
            onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, overwrite: "auto" }),
          });
        }

        // Large images: clip reveal + gentle parallax (card images get their own inner parallax below)
        sec.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
          if (!visible(img) || img.closest(".marquee, header, nav, [aria-hidden='true'], [data-nofx]") || img.hasAttribute("data-nofx") || cardFrame(img)) return;
          const r = img.getBoundingClientRect();
          if (r.height < 160 || r.width < 200) return;
          gsap.fromTo(
            img,
            { clipPath: "inset(14% round 28px)", scale: 1.12 },
            { clipPath: "inset(0% round 0px)", scale: 1, duration: 1.3, ease: "expo.out", clearProps: "clipPath", scrollTrigger: { trigger: img, start: "top 88%", once: true } },
          );
          gsap.to(img, { yPercent: -5, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // Counters
        sec.querySelectorAll<HTMLElement>("dd").forEach((dd) => {
          const m = dd.textContent?.trim().match(/^(\D*)([\d][\d,.]*)(.*)$/);
          if (!m) return;
          const [, pre, num, post] = m;
          const target = parseFloat(num.replace(/,/g, ""));
          if (!isFinite(target)) return;
          const decimals = num.includes(".") ? num.split(".")[1].length : 0;
          const commas = num.includes(",");
          const state = { v: 0 };
          const fmt = (v: number) => (commas ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals));
          const original = dd.textContent!;
          dd.textContent = `${pre}${fmt(0)}${post}`;
          restores.push(() => {
            dd.textContent = original;
          });
          ScrollTrigger.create({
            trigger: dd,
            start: "top 90%",
            once: true,
            onEnter: () => gsap.to(state, { v: target, duration: 2, ease: "power2.out", onUpdate: () => { dd.textContent = `${pre}${fmt(state.v)}${post}`; } }),
          });
        });
      });


      /* ---------- Scroll-driven word band ---------- */
      document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((sec) => {
        sec.querySelectorAll<HTMLElement>("[data-marquee-row]").forEach((row, i) => {
          gsap.fromTo(
            row,
            { xPercent: i % 2 ? -33 : 0 },
            { xPercent: i % 2 ? 0 : -33, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.6 } },
          );
        });
      });

      /* ---------- Sticky stacked cards ---------- */
      document.querySelectorAll<HTMLElement>("[data-stack]").forEach((sec) => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", sec);
        cards.forEach((card, i) => {
          gsap.from(card, { y: 90, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 92%", once: true } });
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.94,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top 80%", end: "top 24%", scrub: true },
          });
        });
      });

      /* ---------- Progress bar ---------- */
      if (bar.current) {
        gsap.set(bar.current, { scaleX: 0, transformOrigin: "0 50%" });
        gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { trigger: html, start: "top top", end: "bottom bottom", scrub: 0.2 } });
      }

      /* ---------- Pointer effects (desktop only) ---------- */
      const cleanups: (() => void)[] = [];
      if (fine) {
        // Magnetic buttons
        document.querySelectorAll<HTMLElement>("#main .btn, .ab-site header .btn").forEach((b) => {
          b.style.transition = "background-color .15s, box-shadow .15s";
          const qx = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3.out" });
          const qy = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = b.getBoundingClientRect();
            qx((e.clientX - (r.left + r.width / 2)) * 0.28);
            qy((e.clientY - (r.top + r.height / 2)) * 0.4);
          };
          const leave = () => {
            qx(0);
            qy(0);
          };
          b.addEventListener("pointermove", move);
          b.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            b.removeEventListener("pointermove", move);
            b.removeEventListener("pointerleave", leave);
            b.style.transition = "";
            gsap.set(b, { clearProps: "x,y" });
          });
        });

        // Pointer spotlight
        document.querySelectorAll<HTMLElement>("[data-spot]").forEach((el) => {
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${e.clientX - r.left}px`);
            el.style.setProperty("--my", `${e.clientY - r.top}px`);
          };
          el.addEventListener("pointermove", move);
          cleanups.push(() => el.removeEventListener("pointermove", move));
        });

        // Card tilt
        document.querySelectorAll<HTMLElement>("#main [class*='card']").forEach((c) => {
          const rx = gsap.quickTo(c, "rotationX", { duration: 0.5, ease: "power3.out" });
          const ry = gsap.quickTo(c, "rotationY", { duration: 0.5, ease: "power3.out" });
          gsap.set(c, { transformPerspective: 900 });
          const move = (e: PointerEvent) => {
            const r = c.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 8);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          c.addEventListener("pointermove", move);
          c.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            c.removeEventListener("pointermove", move);
            c.removeEventListener("pointerleave", leave);
            gsap.set(c, { clearProps: "rotationX,rotationY,transformPerspective" });
          });
        });

        // Cursor: ONE element. A small colour dot that grows over links/buttons and
        // turns into a "Drag" bubble over draggable strips. Colour/blend come from CSS (.ab-cursor).
        const dot = cursor.current;
        if (dot) {
          dot.style.display = "grid";
          gsap.set(dot, { xPercent: -50, yPercent: -50 });
          const dx = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" });
          const dy = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" });
          const SIZE = { idle: 14, hot: 46, drag: 84 } as const;
          let state: keyof typeof SIZE = "idle";
          const setState = (next: keyof typeof SIZE) => {
            if (next === state) return;
            state = next;
            dot.dataset.state = next;
            gsap.to(dot, { width: SIZE[next], height: SIZE[next], duration: 0.4, ease: next === "idle" ? "power3.out" : "back.out(1.7)", overwrite: "auto" });
          };
          // Pick the dot style from the background under the pointer (cached per block)
          const themeCache = new WeakMap<Element, "light" | "dark">();
          let lastBlock: Element | null = null;
          const move = (e: PointerEvent) => {
            dx(e.clientX);
            dy(e.clientY);
            const target = e.target as HTMLElement | null;
            const block = target?.closest?.("section, header, footer, [role=tabpanel], .ab-site > *") ?? document.body;
            if (block !== lastBlock) {
              lastBlock = block;
              let theme = themeCache.get(block);
              if (!theme) {
                theme = surfaceIsDark(block) ? "dark" : "light";
                themeCache.set(block, theme);
              }
              dot.dataset.theme = theme;
            }
            if (target?.closest?.("[data-cursor=drag]")) setState("drag");
            else if (target?.closest?.("a, button, .btn, summary, input, select, textarea, label, [role=tab]")) setState("hot");
            else setState("idle");
          };
          const down = () => gsap.to(dot, { scale: 0.8, duration: 0.15, overwrite: "auto" });
          const up = () => gsap.to(dot, { scale: 1, duration: 0.35, ease: "back.out(2)", overwrite: "auto" });
          const leave = () => gsap.to(dot, { opacity: 0, duration: 0.2 });
          const enter = () => gsap.to(dot, { opacity: 1, duration: 0.2 });
          window.addEventListener("pointermove", move, { passive: true });
          window.addEventListener("pointerdown", down);
          window.addEventListener("pointerup", up);
          document.documentElement.addEventListener("pointerleave", leave);
          document.documentElement.addEventListener("pointerenter", enter);
          cleanups.push(() => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerdown", down);
            window.removeEventListener("pointerup", up);
            document.documentElement.removeEventListener("pointerleave", leave);
            document.documentElement.removeEventListener("pointerenter", enter);
            dot.style.display = "none";
          });
        }
      }

      /* ---------- Curtain intro ---------- */
      const reveal = () => {
        html.style.overflow = "";
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        intro.play();
        warmImages();
      };
      // Load + decode the below-the-fold images a few at a time while the browser is idle, so
      // scrolling never waits on a first-time fetch/decode (the cause of the mid-scroll hitches).
      let warmCancelled = false;
      const idle: (cb: () => void) => void =
        "requestIdleCallback" in window ? (cb) => window.requestIdleCallback(cb, { timeout: 1500 }) : (cb) => window.setTimeout(cb, 120);
      const warmImages = () => {
        const queue = Array.from(document.querySelectorAll<HTMLImageElement>("#main img, footer img")).filter((img) => !img.complete || img.loading === "lazy");
        const step = () => {
          if (warmCancelled) return;
          const batch = queue.splice(0, 3);
          if (!batch.length) return;
          Promise.all(
            batch.map((img) => {
              img.loading = "eager";
              return img.decode().catch(() => undefined);
            }),
          ).then(() => idle(step));
        };
        window.setTimeout(() => idle(step), 1200);
      };
      cleanups.push(() => {
        warmCancelled = true;
      });
      const c = curtain.current;
      if (c) {
        const q = (s: string) => c.querySelectorAll<SVGElement | HTMLElement>(s);
        // light streak loops around the ribbon while the logo is on screen
        const shine = gsap.to(q(".ab-ribbon-shine"), { strokeDashoffset: -1, duration: 1.3, ease: "none", repeat: -1 });
        const tl = gsap.timeline({
          delay: 0.15,
          onComplete: () => {
            shine.kill();
            c.style.display = "none";
          },
        });
        tl.to(q(".ab-ribbon-back"), { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" })
          .to(q(".ab-ribbon"), { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, "<0.08")
          .to(q(".ab-ribbon-shine"), { opacity: 0.9, duration: 0.3 }, "-=0.35")
          .to(q(".ab-logo-char"), { y: 0, yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.035 }, "-=0.55")
          .to(q(".ab-logo-tag"), { opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.35")
          .fromTo(loader.current, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut", transformOrigin: "0 50%" }, "<")
          .to(c.querySelector(".ab-curtain-word"), { y: -40, opacity: 0, scale: 0.96, duration: 0.5, ease: "power3.in" }, "+=0.15")
          .to(c, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.2")
          .add(reveal, "-=0.45");
      } else {
        reveal();
      }

      // Re-measure once media has loaded so triggers line up with the final layout
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      const t = window.setTimeout(() => ScrollTrigger.refresh(), 1800);

      return () => {
        window.clearTimeout(t);
        window.removeEventListener("load", onLoad);
        cleanups.forEach((f) => f());
        restores.splice(0).reverse().forEach((f) => f());
        html.style.overflow = "";
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  /* ---------- Always-visible section label (rail on desktop, pill on mobile) ---------- */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const main = document.getElementById("main");
    if (!main) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Name every section from the marker placed before it (or from its own data-section-label,
    // used by the footer sections); unmarked sections inherit the previous name.
    // Every marker counts as its own step, so a repeated name (e.g. a second "Book a call")
    // gets its own number instead of jumping back to the first one.
    const items: { el: HTMLElement; label: string; idx: number }[] = [];
    const names: string[] = [];
    let current = "";
    let currentIdx = -1;
    const footer = document.querySelector<HTMLElement>(".ab-site > footer");
    [...Array.from(main.children), ...(footer ? Array.from(footer.children) : [])].forEach((node) => {
      const el = node as HTMLElement;
      const own = el.getAttribute("data-section-label");
      if (own) {
        current = own;
        names.push(own);
        currentIdx = names.length - 1;
      }
      if (el.tagName === "SECTION" && current) items.push({ el, label: current, idx: currentIdx });
    });
    if (!items.length) return;

    const pad = (n: number) => String(n).padStart(2, "0");
    const total = pad(names.length);
    let shown = "";
    const texts = [railText.current, pillText.current].filter(Boolean) as HTMLElement[];

    const setLabel = (label: string, idx: number) => {
      const key = `${idx}:${label}`;
      if (key === shown) return;
      shown = key;
      const apply = () => {
        texts.forEach((t) => (t.textContent = label));
        if (railNum.current) railNum.current.textContent = `${pad(idx + 1)} / ${total}`;
      };
      if (reduce) return apply();
      gsap.killTweensOf(texts);
      gsap.to(texts, {
        yPercent: -110,
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          apply();
          gsap.fromTo(texts, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
        },
      });
    };

    const triggers = items.map(({ el, label, idx }) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setLabel(label, idx),
        onUpdate: (self) => {
          if (self.isActive && railBar.current) railBar.current.style.transform = `scaleY(${self.progress})`;
        },
      }),
    );

    // Initial state + fade the label UI in once the intro curtain is gone
    shown = "";
    setLabel(items[0].label, items[0].idx);
    const ui = [rail.current, pill.current].filter(Boolean);
    const t = window.setTimeout(() => gsap.to(ui, { opacity: 1, duration: 0.6 }), reduce ? 0 : 1800);

    return () => {
      window.clearTimeout(t);
      triggers.forEach((tr) => tr.kill());
      gsap.set(ui, { opacity: 0 });
    };
  }, []);

  return (
    <>
      <noscript>
        <style>{`.ab-curtain{display:none!important}`}</style>
      </noscript>
      <div ref={bar} aria-hidden="true" className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-brand via-[#6ff3e4] to-abgold" />
      <div ref={cursor} aria-hidden="true" data-state="idle" className="ab-cursor pointer-events-none fixed left-0 top-0 z-[95] hidden will-change-transform h-[14px] w-[14px] place-items-center overflow-hidden rounded-full">
        <span className="ab-cursor-label flex items-center gap-1 whitespace-nowrap font-display text-[11px] font-bold uppercase tracking-[0.2em] text-brand-deep">
          ‹ Drag ›
        </span>
      </div>
      <div ref={rail} aria-hidden="true" className="pointer-events-none fixed left-3 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-center gap-4 text-white opacity-0 mix-blend-difference lg:flex">
        <span ref={railNum} className="font-display text-[11px] tabular-nums tracking-widest">01 / --</span>
        <span className="relative block h-24 w-px bg-white/30">
          <span ref={railBar} className="absolute inset-x-0 top-0 block h-full origin-top bg-white" style={{ transform: "scaleY(0)" }} />
        </span>
        <span className="block overflow-hidden">
          <span ref={railText} className="block rotate-180 font-display text-[13px] font-semibold uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
            Home
          </span>
        </span>
      </div>
      <div ref={pill} aria-hidden="true" className="pointer-events-none fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 overflow-hidden rounded-full border border-white/70 px-4 py-1.5 text-white opacity-0 mix-blend-difference lg:hidden">
        <span ref={pillText} className="block font-display text-[11px] font-semibold uppercase tracking-[0.25em]">
          Home
        </span>
      </div>
      <div ref={curtain} aria-hidden="true" className="ab-curtain fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-brand-deep">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6ff3e4]/10 blur-[110px]" />
        <div className="ab-curtain-word relative flex flex-col items-center text-center">
          {/* Infinity ribbon mark */}
          <svg viewBox="0 0 140 70" className="h-[72px] w-[144px] overflow-visible md:h-[92px] md:w-[184px]" fill="none">
            <defs>
              <linearGradient id="ab-ribbon" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#6ff3e4" />
                <stop offset="0.5" stopColor="#ffffff" />
                <stop offset="1" stopColor="#2fc7b8" />
              </linearGradient>
            </defs>
            <g transform="rotate(-10 70 35)">
              {/* ribbon depth (back fold) */}
              <path className="ab-ribbon-back" d={INFINITY} pathLength={1} stroke="#0f8a83" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1" transform="translate(0 2.5)" />
              {/* ribbon face */}
              <path className="ab-ribbon" d={INFINITY} pathLength={1} stroke="url(#ab-ribbon)" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1" />
              {/* travelling light streak */}
              <path className="ab-ribbon-shine" d={INFINITY} pathLength={1} stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0.09 0.91" strokeDashoffset="0" opacity={0} />
            </g>
          </svg>

          {/* Wordmark */}
          <p className="mt-5 flex overflow-hidden font-[family-name:var(--font-display)] text-[34px] font-bold leading-none tracking-tight text-white md:text-[48px]">
            {"AB Capital".split("").map((ch, i) => (
              <span key={i} className="ab-logo-char inline-block" style={{ transform: "translateY(110%)" }}>
                {ch === " " ? " " : ch}
              </span>
            ))}
            <span className="ab-logo-char ml-1 inline-block self-start text-[12px] font-medium text-white/70 md:text-[14px]" style={{ transform: "translateY(110%)" }}>
              ®
            </span>
          </p>
          <p className="ab-logo-tag mt-3 text-[9px] font-semibold uppercase tracking-[0.42em] text-[#6ff3e4] opacity-0 md:text-[10.5px]">Personalize Business Solutions</p>

          <div ref={loader} className="mt-7 h-[2px] w-40 origin-left scale-x-0 bg-gradient-to-r from-[#6ff3e4] to-abgold" />
        </div>
      </div>
    </>
  );
}
