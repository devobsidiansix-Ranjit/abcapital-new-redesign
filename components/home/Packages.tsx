"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, ChevronDown, Columns3, Hand, Minus, X } from "lucide-react";
import { useLenis } from "@/components/SmoothScroll";
import { Button } from "./Button";
import { aed, packageCompare, packages } from "./data";

gsap.registerPlugin(ScrollTrigger);

type Pkg = (typeof packages)[number];

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One package's details. Every block is marked data-sw so it can be staggered in when it changes. */
function Detail({ p }: { p: Pkg }) {
  return (
    <div>
      <p data-sw className="text-[15px] text-ash">
        {p.visas}
      </p>
      <p data-sw className="mt-2 t-h3">
        {p.name}
      </p>
      <p data-sw className="tnum mt-6 text-[clamp(40px,4.4vw,64px)] font-medium leading-none tracking-[-0.035em]">
        <span className="text-[0.4em] font-normal text-ash">from </span>
        <span data-price>{aed(p.price)}</span>
      </p>
      <ul className="mt-8 grid gap-0 border-t border-silver sm:grid-cols-2 sm:gap-x-6">
        {p.features.map((f) => (
          <li key={f} data-sw className="flex items-center gap-3 border-b border-silver py-3 text-[16px]">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-copper" />
            {f}
          </li>
        ))}
      </ul>
      <div data-sw className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="#contact" variant="primary">
          Price this package
        </Button>
        <Button href="/business-setup-cost-in-dubai-mastersheet/" variant="ghost" className="text-char">
          All prices
        </Button>
      </div>
    </div>
  );
}

/** A comparison cell: a tick, a dash (the package does not list it) or the package's own wording. */
function Cell({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <span className="inline-grid size-7 place-items-center rounded-full bg-[linear-gradient(135deg,#01686a,#12a39a)] text-white">
        <Check size={15} strokeWidth={2.6} aria-hidden />
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === false)
    return (
      <span className="inline-grid size-7 place-items-center text-ash/70">
        <Minus size={16} aria-hidden />
        <span className="sr-only">Not listed</span>
      </span>
    );
  return <span className="text-[15px] font-medium text-char">{v}</span>;
}

/**
 * Price list with a detail panel on the right; an accordion with the first item open on phones.
 * Motion: the rows and the panel glide in on scroll, a white highlight slides between the rows,
 * and the panel's text staggers in (the price counts to the new figure) instead of snapping.
 * "Compare all packages" opens every package side by side in a table under the list.
 */
export function Packages() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);
  const [compare, setCompare] = useState(false);
  const lenis = useLenis();

  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const hl = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLDivElement>(null);
  const prevPrice = useRef(packages[0].price);
  const priceTween = useRef<gsap.core.Tween | null>(null);
  const hover = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const anchor = useRef<{ el: HTMLElement; top: number } | null>(null);
  const placed = useRef(false);
  const shown = useRef(active);

  // Pointing at a row switches the panel after a short pause, so sweeping across the list
  // does not flick through every package.
  const pick = (i: number) => {
    clearTimeout(hover.current);
    hover.current = setTimeout(() => setActive(i), 70);
  };
  useEffect(() => () => clearTimeout(hover.current), []);

  // The white highlight follows the active row
  useLayoutEffect(() => {
    const ul = list.current;
    const box = hl.current;
    if (!ul || !box) return;
    const place = (instant: boolean) => {
      const li = ul.children[active] as HTMLElement | undefined;
      const btn = li?.querySelector<HTMLElement>("[data-drow]");
      if (!li || !btn?.offsetHeight) return;
      gsap.to(box, {
        y: li.offsetTop,
        height: btn.offsetHeight,
        duration: instant || reduced() ? 0 : 0.55,
        ease: "expo.out",
        overwrite: "auto",
      });
      placed.current = true;
    };
    place(!placed.current);
    const ro = new ResizeObserver(() => place(true));
    ro.observe(ul);
    return () => ro.disconnect();
  }, [active]);

  // Panel swap: blocks stagger up and the price counts from the last figure to the new one
  useLayoutEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    const el = panel.current;
    if (!el) return;
    const to = packages[active].price;
    if (reduced()) {
      prevPrice.current = to;
      return;
    }
    gsap.fromTo(
      el.querySelectorAll("[data-sw]"),
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.035,
        overwrite: true,
      },
    );
    const out = el.querySelector<HTMLElement>("[data-price]");
    const o = { v: prevPrice.current };
    priceTween.current?.kill();
    priceTween.current = gsap.to(o, {
      v: to,
      duration: 0.7,
      ease: "power2.out",
      onUpdate: () => {
        if (out) out.textContent = aed(Math.round(o.v));
      },
      onComplete: () => {
        prevPrice.current = to;
      },
    });
    prevPrice.current = to;
  }, [active]);

  // Phones: opening one package closes the other. Keep the tapped row where the finger left it
  // while the panels resize, so the page does not jump, then let its details rise in.
  useLayoutEffect(() => {
    const a = anchor.current;
    anchor.current = null;
    if (!a) return;
    let raf = 0;
    const until = performance.now() + 450;
    const hold = () => {
      const d = a.el.getBoundingClientRect().top - a.top;
      if (Math.abs(d) > 0.5) {
        if (lenis) lenis.scrollTo(window.scrollY + d, { immediate: true, force: true });
        else window.scrollBy(0, d);
      }
      if (performance.now() < until) raf = requestAnimationFrame(hold);
    };
    raf = requestAnimationFrame(hold);
    if (mobileOpen !== null && !reduced()) {
      const items = root.current?.querySelectorAll(`#pkg-${mobileOpen} [data-sw]`);
      if (items?.length)
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power3.out",
            stagger: 0.04,
            delay: 0.08,
            overwrite: true,
          },
        );
    }
    return () => cancelAnimationFrame(raf);
  }, [mobileOpen, lenis]);

  // Scroll entrance, reversible like the rest of the page
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
      tl.fromTo(el.querySelectorAll("[data-row]"), { autoAlpha: 0, x: -36 }, { autoAlpha: 1, x: 0, duration: 1, ease: "expo.out", stagger: 0.08 }, 0)
        .fromTo(hl.current, { scaleX: 0.9, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.9, ease: "expo.out" }, 0.25)
        .fromTo(
          el.querySelectorAll("[data-foot]"),
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.08,
          },
          0.35,
        );
      const card = el.querySelector("[data-pcard]");
      if (card && getComputedStyle(card).display !== "none") {
        tl.fromTo(
          card,
          { autoAlpha: 0, y: 70, clipPath: "inset(12% 0% 0% 0% round 28px)" },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            duration: 1.2,
            ease: "expo.out",
          },
          0.1,
        ).fromTo(
          card.querySelectorAll("[data-sw]"),
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.04,
          },
          0.35,
        );
      }
    });
    return () => mm.revert();
  }, []);

  const openCompare = () => {
    const next = !compare;
    setCompare(next);
    const box = table.current;
    if (!box) return;
    if (next) {
      if (!reduced()) {
        gsap.fromTo(
          box.querySelectorAll("[data-chead]"),
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.07,
            delay: 0.2,
          },
        );
        gsap.fromTo(
          box.querySelectorAll("[data-crow]"),
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.05,
            delay: 0.3,
          },
        );
      }
      setTimeout(() => {
        if (lenis) lenis.scrollTo(box, { offset: -110, duration: 1.2 });
        else
          box.scrollIntoView({
            behavior: reduced() ? "auto" : "smooth",
            block: "start",
          });
      }, 120);
    }
  };

  const closeCompare = () => {
    setCompare(false);
    const btn = root.current?.querySelector<HTMLElement>("[data-cmp-btn]");
    if (btn && btn.getBoundingClientRect().top < 0) {
      if (lenis) lenis.scrollTo(btn, { offset: -240, duration: 1 });
      else btn.scrollIntoView({ block: "center" });
    }
  };

  return (
    <section className="sec" aria-labelledby="pkg-title">
      <div className="wrap" ref={root}>
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Packages</p>
          <h2 id="pkg-title" className="t-h2 max-w-[22ch] text-balance lg:col-span-9">
            Four ways to start, priced before you commit.
          </h2>
        </div>

        <div data-static className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <p data-foot className="mb-4 flex items-center gap-2 text-[14px] text-ash lg:hidden">
              <Hand size={15} aria-hidden className="text-[#01686a]" /> Tap a package to see what is included
            </p>
            <div className="relative">
              {/* Sliding highlight behind the active row (desktop) */}
              <span ref={hl} aria-hidden className="pointer-events-none absolute left-0 top-0 hidden w-full origin-left bg-white shadow-[0_18px_40px_-28px_rgba(4,29,45,0.35)] lg:block">
                <span className="absolute inset-y-0 left-0 w-[3px] bg-copper" />
              </span>
              <ul ref={list} className="border-t border-silver" onMouseLeave={() => clearTimeout(hover.current)}>
                {packages.map((p, i) => {
                  const on = active === i;
                  const mOn = mobileOpen === i;
                  return (
                    <li key={p.name} data-row className="relative border-b border-silver">
                      {/* Desktop row */}
                      <button
                        type="button"
                        data-drow
                        aria-pressed={on}
                        onClick={() => {
                          clearTimeout(hover.current);
                          setActive(i);
                        }}
                        onMouseEnter={() => pick(i)}
                        onFocus={() => setActive(i)}
                        className="relative hidden w-full cursor-pointer items-baseline justify-between gap-6 px-5 py-6 text-left lg:flex"
                      >
                        <span>
                          <span className={`block text-[22px] tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-reveal)] ${on ? "translate-x-2" : ""}`}>{p.name}</span>
                          <span className={`mt-1 block text-[15px] text-ash transition-transform duration-500 ease-[var(--ease-reveal)] ${on ? "translate-x-2" : ""}`}>{p.visas}</span>
                        </span>
                        <span className={`tnum text-[22px] font-medium tracking-[-0.02em] transition-colors duration-300 ${on ? "text-[#01686a]" : ""}`}>{aed(p.price)}</span>
                      </button>

                      {/* Phone accordion */}
                      <button
                        type="button"
                        aria-expanded={mOn}
                        aria-controls={`pkg-${i}`}
                        onClick={(e) => {
                          anchor.current = {
                            el: e.currentTarget,
                            top: e.currentTarget.getBoundingClientRect().top,
                          };
                          setMobileOpen(mOn ? null : i);
                        }}
                        className={`relative flex min-h-16 w-full cursor-pointer items-center gap-4 py-4 pr-1 text-left transition-[padding] duration-500 ease-[var(--ease-reveal)] lg:hidden ${mOn ? "pl-4" : "pl-0"}`}
                      >
                        <span
                          aria-hidden
                          className={`absolute inset-y-3 left-0 w-[3px] origin-top rounded-full bg-[#12a39a] transition-transform duration-500 ease-[var(--ease-reveal)] ${mOn ? "scale-y-100" : "scale-y-0"}`}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[20px] tracking-[-0.02em]">{p.name}</span>
                          <span className="block text-[15px] text-ash">{p.visas}</span>
                        </span>
                        <span className="tnum text-[17px] font-medium">{aed(p.price)}</span>
                        <span
                          aria-hidden
                          className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,box-shadow] duration-300 ${
                            mOn ? "bg-[#01686a] text-white" : "text-[#01686a] shadow-[0_0_0_1px_rgba(1,104,106,0.3)]"
                          }`}
                        >
                          <ChevronDown size={18} className={`transition-transform duration-500 ease-[var(--ease-reveal)] ${mOn ? "rotate-180" : ""}`} />
                        </span>
                        <span className="sr-only">{mOn ? "Hide details" : "Show details"}</span>
                      </button>
                      <div id={`pkg-${i}`} className="abh-reveal lg:hidden" data-open={mOn} style={{ transitionDuration: "500ms" }}>
                        <div>
                          <div className="bg-white p-5">
                            <Detail p={p} />
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p data-foot className="text-[14px] text-ash">
                Starting prices. Terms apply.
              </p>
              <span data-foot data-cmp-btn>
                <Button variant="dark" size="sm" onClick={openCompare} aria-expanded={compare} aria-controls="pkg-compare" icon={<Columns3 size={16} aria-hidden />}>
                  {compare ? "Hide comparison" : "Compare all packages"}
                </Button>
              </span>
            </div>
          </div>

          <div className="hidden lg:col-span-6 lg:col-start-7 lg:block" aria-live="polite">
            <div ref={panel} data-pcard className="rounded-[28px] bg-white p-10 shadow-[0_40px_90px_-60px_rgba(4,29,45,0.45)]">
              <Detail p={packages[active]} />
            </div>
          </div>
        </div>

        {/* All packages side by side */}
        <div id="pkg-compare" className="abh-reveal" data-open={compare} style={{ transitionDuration: "700ms" }}>
          <div>
            <div ref={table} data-static className="pt-12 md:pt-16">
              <div className="mb-5 flex items-end justify-between gap-4">
                <p className="t-eyebrow text-ash">Compare all packages</p>
                <p className="flex items-center gap-2 text-[14px] text-ash md:hidden">
                  <Hand size={15} aria-hidden className="text-[#01686a]" /> Swipe to see all four
                </p>
              </div>
              {/* contain: paint keeps the 760px table inside this box for layout too: without it Chrome on phones
                  counted the table's width even while the panel was closed, widened the layout viewport to
                  750px and threw every scroll animation on the page off (they played before reaching the screen). */}
              <div className="overflow-x-auto rounded-[28px] bg-white shadow-[0_40px_90px_-60px_rgba(4,29,45,0.45)] ring-1 ring-black/5 [contain:paint] [scrollbar-width:thin]" data-lenis-prevent-touch>
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <caption className="sr-only">The four packages compared</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="sticky left-0 z-10 w-[24%] bg-white p-5 align-bottom md:p-7">
                        <span className="text-[14px] font-normal text-ash">What you get</span>
                      </th>
                      {packages.map((p, i) => (
                        <th
                          key={p.name}
                          scope="col"
                          onMouseEnter={() => pick(i)}
                          className={`p-5 align-bottom font-normal transition-colors duration-300 md:p-7 ${active === i ? "bg-[#eef8f7]" : ""}`}
                        >
                          <div data-chead>
                            <span className="block text-[13px] text-ash">{p.visas}</span>
                            <span className="mt-1 block text-[18px] font-medium tracking-[-0.02em] text-char md:text-[20px]">{p.name}</span>
                            <span className="tnum mt-3 block text-[26px] font-medium leading-none tracking-[-0.03em] text-char md:text-[30px]">
                              <span className="text-[0.45em] font-normal text-ash">from </span>
                              {aed(p.price)}
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {packageCompare.map((row) => (
                      <tr key={row.label} data-crow className="border-t border-silver">
                        <th scope="row" className="sticky left-0 z-10 bg-white px-5 py-4 text-[15px] font-normal text-ash md:px-7">
                          {row.label}
                        </th>
                        {row.values.map((v, i) => (
                          <td key={i} onMouseEnter={() => pick(i)} className={`px-5 py-4 transition-colors duration-300 md:px-7 ${active === i ? "bg-[#eef8f7]" : ""}`}>
                            <Cell v={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr data-crow className="border-t border-silver">
                      <th scope="row" className="sticky left-0 z-10 bg-white p-5 md:p-7">
                        <span className="sr-only">Get a quote</span>
                      </th>
                      {packages.map((p, i) => (
                        <td key={p.name} onMouseEnter={() => pick(i)} className={`p-5 transition-colors duration-300 md:p-7 ${active === i ? "bg-[#eef8f7]" : ""}`}>
                          <Button href="#contact" variant={active === i ? "primary" : "ghost"} size="sm" aria-label={`Price the ${p.name} package`}>
                            Price this
                          </Button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-[60ch] text-[14px] text-ash">A dash means that package does not list it; ask us and we will price it in. Starting prices. Terms apply.</p>
                <button type="button" onClick={closeCompare} className="inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium text-[#01686a] hover:underline">
                  <X size={15} aria-hidden /> Close comparison
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
