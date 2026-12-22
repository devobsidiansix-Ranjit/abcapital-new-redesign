"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/SmoothScroll";
import { nav } from "./data";

/** Clip wipe from the top edge; visibility switches after the wipe so closing animates too. */
const wipe = (on: boolean): React.CSSProperties => ({
  clipPath: on ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
  visibility: on ? "visible" : "hidden",
  transition: `clip-path 350ms cubic-bezier(.2,.8,.2,1), visibility 0s linear ${on ? "0s" : "350ms"}`,
});

/**
 * Transparent over the hero, solid after 80 px, hides on scroll down and returns on
 * scroll up. Menus with children open a mega panel with a clip wipe.
 */
export function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [sheet, setSheet] = useState(false);
  const lenis = useLenis();
  const last = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 80);
      if (Math.abs(y - last.current) > 6) {
        setHidden(y > last.current && y > 240);
        last.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (sheet) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = sheet ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSheet(false);
        setOpen(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet, lenis]);

  const enter = (i: number | null) => {
    window.clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const showSolid = solid || open !== null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[translate,background-color,border-color] duration-[350ms] ease-[var(--ease-panel)] ${
        hidden && open === null && !sheet ? "-translate-y-full" : "translate-y-0"
      } ${showSolid ? "border-b border-rule bg-char" : "border-b border-transparent bg-transparent"}`}
      onMouseLeave={leave}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="AB Capital home" className="shrink-0">
          <img src="/assets/images/logo.png" alt="AB Capital" width={300} height={138} className="h-10 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[15px]">
            {nav.map((item, i) => (
              <li key={item.label} onMouseEnter={() => enter("children" in item ? i : null)}>
                {"children" in item ? (
                  <button
                    type="button"
                    aria-expanded={open === i}
                    aria-controls={`mega-${i}`}
                    onClick={() => setOpen(open === i ? null : i)}
                    className={`flex h-11 items-center gap-1.5 rounded-[6px] px-3 transition-colors duration-150 hover:text-copper ${open === i ? "text-copper" : ""}`}
                  >
                    {item.label}
                    <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-150 ${open === i ? "rotate-180" : ""}`} aria-hidden>
                      <path d="M2 4.5 6 8l4-3.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
                    </svg>
                  </button>
                ) : (
                  <Link href={item.href} className="flex h-11 items-center rounded-[6px] px-3 transition-colors duration-150 hover:text-copper">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="#contact" className="b-copper hidden !min-h-11 !px-5 !text-[15px] sm:inline-flex">
            Talk to an adviser
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-[6px] border border-rule lg:hidden"
            aria-expanded={sheet}
            aria-controls="mobile-menu"
            aria-label={sheet ? "Close menu" : "Open menu"}
            onClick={() => setSheet(!sheet)}
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-150 ${sheet ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-150 ${sheet ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mega panels */}
      {nav.map((item, i) =>
        "children" in item ? (
          <div
            key={item.label}
            id={`mega-${i}`}
            onMouseEnter={() => enter(i)}
            className="absolute inset-x-0 top-full hidden border-b border-rule bg-char lg:block"
            style={wipe(open === i)}
          >
            <div className="wrap grid grid-cols-12 gap-6 py-10">
              <p className="col-span-3 t-h3 text-sand">{item.label}</p>
              <ul className="col-span-9 grid grid-cols-2 gap-x-6">
                {item.children.map((c) => (
                  <li key={c.href + c.label} className="border-t border-rule">
                    <Link
                      href={c.href}
                      onClick={() => setOpen(null)}
                      className="group flex items-baseline justify-between gap-4 py-4 text-[19px] transition-colors duration-150 hover:text-copper"
                    >
                      {c.label}
                      {"note" in c && <span className="text-[14px] text-sand">{c.note}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null,
      )}

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-char lg:hidden"
        style={wipe(sheet)}
      >
        <nav aria-label="Mobile" className="wrap pb-32 pt-4">
          {nav.map((item) =>
            "children" in item ? (
              <details key={item.label} className="group border-b border-rule">
                <summary className="flex min-h-14 items-center justify-between text-[24px] tracking-[-0.02em]">
                  {item.label}
                  <span aria-hidden className="text-copper transition-transform duration-150 group-open:rotate-45">+</span>
                </summary>
                <ul className="pb-4">
                  {item.children.map((c) => (
                    <li key={c.href + c.label}>
                      <Link href={c.href} onClick={() => setSheet(false)} className="flex min-h-11 items-center text-[17px] text-sand">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link key={item.label} href={item.href} onClick={() => setSheet(false)} className="flex min-h-14 items-center border-b border-rule text-[24px] tracking-[-0.02em]">
                {item.label}
              </Link>
            ),
          )}
          <Link href="#contact" onClick={() => setSheet(false)} className="b-copper mt-8 w-full">
            Talk to an adviser
          </Link>
        </nav>
      </div>
    </header>
  );
}
