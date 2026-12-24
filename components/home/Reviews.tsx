"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { googleReviews } from "./data";

gsap.registerPlugin(ScrollTrigger);

type Review = (typeof googleReviews)[number];

/** "3 months ago", as Google and the Trustindex widget show the date. */
function ago(iso: string) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 86400000));
  if (days < 1) return "today";
  if (days < 7) return days === 1 ? "a day ago" : `${days} days ago`;
  if (days < 30) return Math.floor(days / 7) <= 1 ? "a week ago" : `${Math.floor(days / 7)} weeks ago`;
  // Rounded to the nearest month, as the widget on the current site does (86 days reads "3 months ago")
  const months = Math.round(days / 30.44);
  if (months < 12) return months <= 1 ? "a month ago" : `${months} months ago`;
  const years = Math.round(days / 365);
  return years <= 1 ? "a year ago" : `${years} years ago`;
}

function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[17px]">
      <path fill="#f6bb06" d="M12 2.5l2.94 6.1 6.56.86-4.8 4.6 1.2 6.54L12 17.4l-5.9 3.2 1.2-6.54-4.8-4.6 6.56-.86z" />
    </svg>
  );
}

/** One review in the Trustindex card layout used on abcapital.ae: photo, name, date, Google mark, stars, verified tick, text. */
function Card({ r }: { r: Review }) {
  const [open, setOpen] = useState(false);
  const [when, setWhen] = useState(r.date);
  useEffect(() => setWhen(ago(r.time)), [r.time]);
  const long = r.text.length > 150 || r.text.includes("\n");

  return (
    <article className="flex h-full flex-col rounded-[12px] border border-[#d9d9d9] bg-white p-5 text-left text-black">
      <header className="flex items-start gap-3">
        <span className="size-10 shrink-0 overflow-hidden rounded-full bg-[#eee]">
          {r.avatar && <img src={asset(r.avatar)} alt={`${r.name} profile picture`} loading="lazy" width={40} height={40} className="h-full w-full object-cover" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] leading-[1.3] font-semibold">{r.name}</span>
          <time dateTime={r.time} className="block text-[13px] leading-[1.4] text-[#6b6b6b]">
            {when}
          </time>
        </span>
        <span title="Posted on Google">
          <GoogleG className="size-5" />
          <span className="sr-only">Posted on Google</span>
        </span>
      </header>

      <div className="mt-3 flex items-center gap-1.5">
        <span role="img" aria-label={`${r.stars} out of 5 stars`} className="flex">
          {Array.from({ length: r.stars }, (_, k) => (
            <Star key={k} />
          ))}
        </span>
        <span title="Trustindex verifies that the original source of the review is Google.">
          <svg viewBox="0 0 24 24" aria-hidden className="size-[16px]">
            <path fill="#1a73e8" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3-1-3 2.6-1.9 1-3 3.2.1z" />
            <path fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M7.8 12.3l2.8 2.8 5.6-5.8" />
          </svg>
          <span className="sr-only">Verified review</span>
        </span>
      </div>

      <p className={`mt-2.5 text-[15px] leading-[1.45] whitespace-pre-line ${open ? "" : "line-clamp-4"}`}>{r.text}</p>
      {long && (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-2 self-start text-[13px] text-[#6b6b6b] hover:underline">
          {open ? "Hide" : "Read more"}
        </button>
      )}
    </article>
  );
}

/**
 * Google reviews, in the same card design as the Trustindex widget on the current site: the
 * reviewers' real names, photos and words, shown as Google shows them. A row of three (one on
 * phones) that slides card by card with the arrows or a swipe, and moves on by itself every few
 * seconds until you point at it. The cards fade up into place as the section arrives.
 */
export function Reviews() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const paused = useRef(false);

  const step = (dir: 1 | -1) => {
    const ul = row.current;
    if (!ul) return;
    const card = ul.querySelector<HTMLElement>("li");
    const by = card ? card.offsetWidth + parseFloat(getComputedStyle(ul).columnGap || "0") : ul.clientWidth;
    const atEnd = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 4;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (dir === 1 && atEnd) ul.scrollTo({ left: 0, behavior });
    else if (dir === -1 && ul.scrollLeft <= 4) ul.scrollTo({ left: ul.scrollWidth, behavior });
    else ul.scrollBy({ left: by * dir, behavior });
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll("[data-rv]"),
        { y: 40, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: row.current, start: "top 85%", toggleActions: "play none none reverse" } },
      );
      // Moves on by itself every 5 s while it is on screen and not being pointed at
      let visible = false;
      const st = ScrollTrigger.create({ trigger: row.current, start: "top bottom", end: "bottom top", onToggle: (s) => (visible = s.isActive) });
      const id = window.setInterval(() => visible && !paused.current && step(1), 5000);
      return () => {
        st.kill();
        clearInterval(id);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="sec relative overflow-x-clip" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="t-eyebrow text-ash">Reviews</p>
            <h2 id="reviews-title" className="t-h2 mt-4 max-w-[22ch] text-balance">
              What founders say <span className="abh-grad-text">after the licence.</span>
            </h2>
          </div>
          <p className="flex items-center gap-2 text-[15px] text-ash">
            <GoogleG className="size-6" /> Reviews from Google
          </p>
        </div>

        <div className="relative mt-10 md:mt-14" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)} onFocus={() => (paused.current = true)} onBlur={() => (paused.current = false)}>
          <ul
            ref={row}
            data-static
            aria-label="Google reviews"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
            data-lenis-prevent-touch
          >
            {googleReviews.map((r) => (
              <li key={r.name} data-rv className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
                <Card r={r} />
              </li>
            ))}
          </ul>

          {/* Arrows, as on the widget: white discs at the edges */}
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous reviews"
            className="absolute top-1/2 -left-4 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#d9d9d9] bg-white text-[#555] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-colors hover:text-black md:grid lg:-left-5"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next reviews"
            className="absolute top-1/2 -right-4 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#d9d9d9] bg-white text-[#555] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-colors hover:text-black md:grid lg:-right-5"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Phones: arrows under the row */}
        <div className="mt-5 flex justify-center gap-3 md:hidden">
          <button type="button" onClick={() => step(-1)} aria-label="Previous review" className="grid size-10 place-items-center rounded-full border border-[#d9d9d9] bg-white text-[#555]">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next review" className="grid size-10 place-items-center rounded-full border border-[#d9d9d9] bg-white text-[#555]">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
