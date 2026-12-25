"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SECTION = ".abh > section:not(.abh-hero)";

/** Wrap every word of an element's text in a mask; elements inside (links, chips) are kept. */
function splitWords(el: HTMLElement) {
  if (el.dataset.split === "done") return Array.from(el.querySelectorAll<HTMLElement>(".fx-i"));
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const parts = (n.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
          else {
            const w = document.createElement("span");
            w.className = "fx-w";
            const i = document.createElement("span");
            i.className = "fx-i";
            i.textContent = p;
            w.appendChild(i);
            frag.appendChild(w);
          }
        });
        n.parentNode?.replaceChild(frag, n);
      } else if (n.nodeType === Node.ELEMENT_NODE && !(n as HTMLElement).matches("[role=img], br, img, svg")) {
        walk(n);
        // gradient text cannot paint through the masks: move the gradient onto each word
        const e = n as HTMLElement;
        if (e.classList.contains("abh-grad-text")) {
          e.classList.remove("abh-grad-text");
          e.querySelectorAll(".fx-i").forEach((i) => i.classList.add("abh-grad-text"));
        }
      }
    });
  };
  walk(el);
  el.dataset.split = "done";
  return Array.from(el.querySelectorAll<HTMLElement>(".fx-i"));
}

/**
 * Page-wide motion, driven by GSAP and ScrollTrigger, reversible in both scroll directions:
 * section headings rise word by word, copy and list rows arrive in staggered batches,
 * images open with a clip and settle from a zoom, buttons pull towards the pointer,
 * and a black custom cursor inverts what it hovers (mix-blend-mode: difference). All of it is skipped for reduced motion.
 */
export function ScrollFX() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Every effect below plays on the way in and reverses on the way out, in both
      // scroll directions, so the page keeps moving whichever way the reader goes.
      // Content never fades while it is on screen: it resets only once it is back below the fold.
      const TOGGLE = "play none none reverse";

      // Content inside a pinned block (the Jurisdictions stage, Statement, Videos) must name that pin,
      // or after any refresh its start moves later by the pin's length: going back up, the heading
      // and copy hid while still on screen. The sections create their pins before this runs.
      const pins = ScrollTrigger.getAll()
        .map((t) => t.pin)
        .filter((p): p is HTMLElement => !!p);
      const pinOf = (e: Element) => pins.find((p) => p !== e && p.contains(e));

      // 1. Headings: words rise out of their masks. They start once the heading is well inside the
      // screen (not at the very bottom edge) with a soft, long ease, so the rise is actually seen
      document.querySelectorAll<HTMLElement>(`${SECTION} h2.t-h2, ${SECTION} h2.t-h3, .abh [data-split]`).forEach((h) => {
        const words = splitWords(h);
        gsap.fromTo(
          words,
          { yPercent: 115, rotate: 6 },
          { yPercent: 0, rotate: 0, duration: 1.5, ease: "power3.out", stagger: 0.09, scrollTrigger: { trigger: h, start: "top 82%", toggleActions: TOGGLE, pinnedContainer: pinOf(h) } },
        );
      });

      // 2 and 3. Copy, rows, tiles and figures: staggered batches, in and out
      // Content inside panels that open and close in place (.abh-reveal accordions) and lists
      // marked data-static are left alone (and tab panels, which animate themselves): their position moves with every click, so a scroll
      // reveal would leave them hidden.
      const batch = (sel: string, from: gsap.TweenVars) => {
        const els = Array.from(document.querySelectorAll<HTMLElement>(sel)).filter((e) => !e.closest(".abh-reveal, [data-static], [role=tabpanel]"));
        if (!els.length) return;
        gsap.set(els, from);
        // One batch per pinned block (and one for everything outside a pin)
        const groups = new Map<HTMLElement | undefined, HTMLElement[]>();
        els.forEach((e) => {
          const k = pinOf(e);
          groups.set(k, [...(groups.get(k) ?? []), e]);
        });
        groups.forEach((group, pinnedContainer) =>
          ScrollTrigger.batch(group, {
            // batch hands every option on to each trigger it makes; the types just do not list this one
            ...({ pinnedContainer } as ScrollTrigger.BatchVars),
            // Starts a little inside the screen, with a soft ease, so the copy is seen arriving
            start: "top 86%",
            onEnter: (b) => gsap.to(b, { y: 0, x: 0, autoAlpha: 1, rotate: 0, duration: 1.4, ease: "power3.out", stagger: 0.12, overwrite: true }),
            onLeaveBack: (b) => gsap.set(b, { ...from, overwrite: true }),
          }),
        );
      };
      batch(`${SECTION} :is(.t-eyebrow, .t-body, .t-h3:not(h2)), .abh > footer .t-eyebrow`, { y: 40, autoAlpha: 0 });
      batch(`${SECTION} :is(ul, ol, dl):not([data-track], [data-row], [role=tabpanel]) > :is(li, div):not([data-card], [data-row]), .abh > footer nav li`, { y: 50, autoAlpha: 0 });

      // 4. Images: the clip opens with the scroll, and a parallax runs the whole time they are on screen
      document.querySelectorAll<HTMLImageElement>(`${SECTION} img`).forEach((img) => {
        if (img.closest("[data-marquee], [role=img], [data-vcard], [data-static]") || img.style.clipPath) return;
        gsap.fromTo(
          img,
          { clipPath: "inset(16% 10% 16% 10% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "top 45%", scrub: 0.6, pinnedContainer: pinOf(img) } },
        );
        // The zoomed parallax only runs inside a frame that clips it; a bare image would spill out of its column
        const frame = img.parentElement && getComputedStyle(img.parentElement);
        if (frame && /hidden|clip/.test(frame.overflow + frame.overflowX)) {
          gsap.fromTo(
            img,
            { yPercent: -7, scale: 1.18 },
            { yPercent: 7, scale: 1.18, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true, pinnedContainer: pinOf(img) } },
          );
        }
      });

      // Anything marked data-speed drifts at its own rate
      document.querySelectorAll<HTMLElement>(".abh [data-speed]").forEach((el) => {
        const k = Number(el.dataset.speed) || 0.2;
        gsap.fromTo(
          el,
          { y: () => innerHeight * k * 0.5 },
          { y: () => -innerHeight * k * 0.5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } },
        );
      });

      // 5. Footer mega links slide in from the side
      gsap.fromTo(".abh > footer nav a", { xPercent: -6 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".abh > footer", start: "top bottom", end: "top 30%", scrub: 0.6 } });
    });

    // 6. Magnetic buttons and the custom cursor: real mouse only
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups: (() => void)[] = [];
      document.querySelectorAll<HTMLElement>(".abh .hbtn").forEach((b) => {
        const mx = gsap.quickTo(b, "--mx", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
        const my = gsap.quickTo(b, "--my", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          mx((e.clientX - r.left - r.width / 2) * 0.25);
          my((e.clientY - r.top - r.height / 2) * 0.35);
        };
        const leave = () => {
          mx(0);
          my(0);
        };
        b.addEventListener("pointermove", move);
        b.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          b.removeEventListener("pointermove", move);
          b.removeEventListener("pointerleave", leave);
          b.style.removeProperty("--mx");
          b.style.removeProperty("--my");
        });
      });

      // Custom cursor: a dot that follows with a little lag, drawn with mix-blend-mode: difference
      // (black on the white page, inverting what is under it). Over anything you can click it
      // grows into a disc. No blur, no stretch. The system cursor is hidden meanwhile.
      const dot = document.createElement("div");
      dot.className = "abh-cursor";
      dot.setAttribute("aria-hidden", "true");
      document.body.appendChild(dot);
      document.documentElement.classList.add("has-cursor");
      const pos = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2, s: 0.2, ts: 0.2 };
      const onMove = (e: PointerEvent) => {
        pos.tx = e.clientX;
        pos.ty = e.clientY;
        dot.style.opacity = "1";
        const t = e.target as Element | null;
        // Video thumbnails keep the small dot: the big inverted disc read as a bubble over the picture
        const big = !t?.closest?.("[data-vcard]") && !!t?.closest?.("a, button, summary, label, [role=tab], [data-card], [data-pill], [data-drag], .hbtn");
        pos.ts = big ? 1 : 0.2;
      };
      const onLeave = () => (dot.style.opacity = "0");
      const tick = () => {
        pos.x += (pos.tx - pos.x) * 0.22;
        pos.y += (pos.ty - pos.y) * 0.22;
        pos.s += (pos.ts - pos.s) * 0.18;
        dot.style.transform = `translate(${pos.x}px, ${pos.y}px) scale(${pos.s})`;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      gsap.ticker.add(tick);
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        gsap.ticker.remove(tick);
        dot.remove();
        document.documentElement.classList.remove("has-cursor");
      });

      return () => cleanups.forEach((c) => c());
    });

    // Images and fonts change layout after load: re-measure the triggers
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    // Panels that open in place (comparison table, FAQ answers, service rows) change the page
    // height without a window resize. Re-measure once the height settles, so pins and the
    // smooth scroll limit follow and the page never stops scrolling short of its new end.
    // Pin spacers are part of the height, so only a real change (> 2 px) triggers a refresh.
    const page = document.querySelector<HTMLElement>(".abh");
    let lastH = page?.offsetHeight ?? 0;
    let settle: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        const h = page?.offsetHeight ?? 0;
        if (Math.abs(h - lastH) < 3) return;
        ScrollTrigger.refresh();
        lastH = page?.offsetHeight ?? 0;
      }, 420);
    });
    if (page) ro.observe(page);

    return () => {
      window.removeEventListener("load", refresh);
      ro.disconnect();
      clearTimeout(settle);
      mm.revert();
    };
  }, []);

  return null;
}
