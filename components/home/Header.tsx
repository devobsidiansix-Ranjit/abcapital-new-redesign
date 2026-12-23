"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/SmoothScroll";
import { Calculator, Mail, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { Button } from "./Button";
import { headerLinks, nav } from "./data";


/** Clip wipe from the top edge; visibility switches after the wipe so closing animates too. */
const wipe = (on: boolean): React.CSSProperties => ({
  clipPath: on ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
  visibility: on ? "visible" : "hidden",
  transition: `clip-path 350ms cubic-bezier(.2,.8,.2,1), visibility 0s linear ${on ? "0s" : "350ms"}`,
});

/**
 * The abcapital.ae header, in the white theme: the original logo, the same menu and actions,
 * and the contact top bar. Transparent over the hero, frosted white after 80 px (the top bar
 * folds away then), hides on scroll down and returns on scroll up. Menus with children open a
 * mega panel with a clip wipe.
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
      className={`fixed inset-x-0 top-0 z-50 text-char transition-[translate,background-color,border-color] duration-[350ms] ease-[var(--ease-panel)] ${
        hidden && open === null && !sheet ? "-translate-y-full" : "translate-y-0"
      } ${showSolid ? "border-b border-silver bg-white/92 backdrop-blur-md" : "border-b border-transparent bg-transparent"}`}
      onMouseLeave={leave}
    >
      {/* Top bar (desktop): contact and the calculator. Social links live in the footer. Folds away once scrolled. */}
      <div className={`hidden overflow-hidden transition-[height,opacity] duration-[350ms] ease-[var(--ease-panel)] xl:block ${showSolid ? "h-0 opacity-0" : "h-9 opacity-100"}`}>
        <div className="wrap flex h-9 items-center justify-between border-b border-char/10 text-[13px] text-char/75">
          <div className="flex items-center gap-6">
            <a href={contact.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-[#01585a]">
              <Phone size={13} aria-hidden /> {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-[#01585a]">
              <Mail size={13} aria-hidden /> {contact.email}
            </a>
          </div>
          <Link
            href={headerLinks.calculator.href}
            className="group inline-flex items-center gap-2 rounded-full bg-white/90 py-1 pr-3 pl-1 text-[12.5px] font-medium text-[#01585a] shadow-[0_0_0_1px_rgba(1,104,106,0.14),0_6px_16px_-10px_rgba(1,72,74,0.5)] backdrop-blur transition-colors hover:bg-[#01585a] hover:text-white"
          >
            <span aria-hidden className="grid size-5 place-items-center rounded-full bg-[#e6f4f2] text-[#01686a] transition-colors group-hover:bg-white/20 group-hover:text-white">
              <Calculator size={11} />
            </span>
            {headerLinks.calculator.label}
          </Link>
        </div>
      </div>

      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="AB Capital home" className="shrink-0">
          <img src={headerLinks.logo} alt="AB Capital, Personalize Business Solutions" width={720} height={310} className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center text-[14.5px]">
            {nav.map((item, i) => (
              <li key={item.label} onMouseEnter={() => enter("children" in item ? i : null)}>
                {"children" in item ? (
                  <button
                    type="button"
                    aria-expanded={open === i}
                    aria-controls={`mega-${i}`}
                    onClick={() => setOpen(open === i ? null : i)}
                    className={`flex h-11 items-center gap-1 whitespace-nowrap rounded-[6px] px-2.5 transition-colors duration-150 hover:text-copper-deep ${open === i ? "text-copper-deep" : ""}`}
                  >
                    {item.label}
                    <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-150 ${open === i ? "rotate-180" : ""}`} aria-hidden>
                      <path d="M2 4.5 6 8l4-3.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
                    </svg>
                  </button>
                ) : (
                  <Link href={item.href} className="flex h-11 items-center whitespace-nowrap rounded-[6px] px-2.5 transition-colors duration-150 hover:text-copper-deep">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button href={headerLinks.book.href} variant="primary" size="sm" className="hidden sm:inline-flex">
            {headerLinks.book.label}
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-[9px] border border-silver xl:hidden"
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
            className="absolute inset-x-0 top-full hidden border-b border-silver bg-white xl:block"
            style={wipe(open === i)}
          >
            <div className="wrap grid grid-cols-12 gap-6 py-10">
              <p className="col-span-3 t-h3 text-ash">{item.label}</p>
              <ul className="col-span-9 grid grid-cols-2 gap-x-6">
                {item.children.map((c) => (
                  <li key={c.href + c.label} className="border-t border-silver">
                    <Link
                      href={c.href}
                      onClick={() => setOpen(null)}
                      className="group flex items-baseline justify-between gap-4 py-4 text-[19px] transition-colors duration-150 hover:text-copper-deep"
                    >
                      {c.label}
                      {"note" in c && <span className="text-[14px] text-ash">{c.note}</span>}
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
        className="fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto bg-white xl:hidden"
        style={wipe(sheet)}
      >
        <nav aria-label="Mobile" className="wrap pb-32 pt-4">
          {nav.map((item) =>
            "children" in item ? (
              <details key={item.label} className="group border-b border-silver">
                <summary className="flex min-h-14 items-center justify-between text-[24px] tracking-[-0.02em]">
                  {item.label}
                  <span aria-hidden className="text-copper-deep transition-transform duration-150 group-open:rotate-45">+</span>
                </summary>
                <ul className="pb-4">
                  {item.children.map((c) => (
                    <li key={c.href + c.label}>
                      <Link href={c.href} onClick={() => setSheet(false)} className="flex min-h-11 items-center text-[17px] text-ash">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link key={item.label} href={item.href} onClick={() => setSheet(false)} className="flex min-h-14 items-center border-b border-silver text-[24px] tracking-[-0.02em]">
                {item.label}
              </Link>
            ),
          )}
          <Link href={headerLinks.calculator.href} onClick={() => setSheet(false)} className="flex min-h-14 items-center border-b border-silver text-[19px] text-[#01585a]">
            {headerLinks.calculator.label}
          </Link>
          <Button href={headerLinks.book.href} onClick={() => setSheet(false)} variant="primary" className="mt-8 w-full">
            {headerLinks.book.label}
          </Button>
          <div className="mt-8 grid gap-2 text-[16px] text-char/80">
            <a href={contact.phoneHref} className="inline-flex min-h-11 items-center gap-3"><Phone size={16} aria-hidden /> {contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center gap-3"><Mail size={16} aria-hidden /> {contact.email}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
