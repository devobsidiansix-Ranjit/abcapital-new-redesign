"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

type Video = { id: string; short?: boolean };
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full-bleed "film strip" of client video testimonials.
 * - Native horizontal scroll (touch swipe / trackpad) with snap.
 * - Mouse drag: grab and slide, with momentum, then settles on the nearest card.
 *   A drag never opens a video; a plain click still does.
 * - Hovering a Short widens it to the Featured card's size (desktop pointers only).
 * Each card is a plain link to YouTube, so nothing heavy loads until the visitor clicks.
 */
export function TestimonialRail({ videos }: { videos: Video[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [dragging, setDragging] = useState(false);
  const moved = useRef(false);

  // progress bar + button states
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 1);
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // mouse drag-to-scroll with momentum
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0; // px per ms
    let raf = 0;
    let restoreSnap = 0;

    const nearestCardLeft = (target: number) => {
      const pl = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      let best = target;
      let bestDist = Infinity;
      el.querySelectorAll<HTMLElement>(":scope > li").forEach((li) => {
        const left = li.offsetLeft - pl;
        const d = Math.abs(left - target);
        if (d < bestDist) {
          bestDist = d;
          best = left;
        }
      });
      return Math.max(0, Math.min(best, el.scrollWidth - el.clientWidth));
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      cancelAnimationFrame(raf);
      window.clearTimeout(restoreSnap);
      down = true;
      moved.current = false;
      startX = lastX = e.clientX;
      startScroll = el.scrollLeft;
      lastT = performance.now();
      velocity = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved.current && Math.abs(dx) > 6) {
        moved.current = true;
        setDragging(true);
        el.style.scrollSnapType = "none";
        el.style.scrollBehavior = "auto";
        el.setPointerCapture(e.pointerId);
      }
      if (!moved.current) return;
      e.preventDefault();
      el.scrollLeft = startScroll - dx;
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      velocity = 0.8 * ((lastX - e.clientX) / dt) + 0.2 * velocity;
      lastX = e.clientX;
      lastT = now;
    };

    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (!moved.current) return;
      setDragging(false);
      // glide with the release velocity, then settle on the nearest card
      const target = nearestCardLeft(el.scrollLeft + velocity * 380);
      const from = el.scrollLeft;
      const dist = target - from;
      const dur = Math.min(900, 380 + Math.abs(dist) * 0.6);
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        el.scrollLeft = from + dist * (1 - Math.pow(1 - p, 3));
        if (p < 1) raf = requestAnimationFrame(step);
        else restoreSnap = window.setTimeout(() => {
          el.style.scrollSnapType = "";
          el.style.scrollBehavior = "";
        }, 60);
      };
      raf = requestAnimationFrame(step);
    };

    // a drag must not open the link under the pointer
    const onClick = (e: MouseEvent) => {
      if (moved.current) {
        e.preventDefault();
        e.stopPropagation();
        moved.current = false;
      }
    };
    const noNativeDrag = (e: DragEvent) => e.preventDefault();

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", noNativeDrag);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(restoreSnap);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", noNativeDrag);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Line the first card up with the page container, then let the strip bleed to the right edge.
  const gutter = "pl-5 pr-5 md:pl-[max(20px,calc((100vw-1140px)/2+20px))] md:pr-[max(20px,calc((100vw-1140px)/2+20px))]";
  const snapGutter = "scroll-pl-5 md:scroll-pl-[max(20px,calc((100vw-1140px)/2+20px))]";
  const ease = "ease-[cubic-bezier(0.7,0,0.2,1)]";
  // Featured size; Shorts grow to it on hover (not while dragging)
  const wide = "w-[84vw] sm:w-[470px] lg:w-[540px]";
  const narrow = `w-[56vw] sm:w-[210px] lg:w-[220px] ${dragging ? "" : "sm:hover:w-[470px] lg:hover:w-[540px]"}`;

  return (
    <div className="mt-12 md:mt-16">
      <ul
        ref={track}
        data-cursor="drag"
        className={`flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${gutter} ${snapGutter} ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        {videos.map((v, i) => {
          const href = v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
          const thumb = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
          return (
            <li key={v.id} className={`group shrink-0 snap-start transition-[width] duration-700 ${ease} ${v.short ? narrow : wide}`}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                draggable={false}
                aria-label={`Watch client testimonial ${i + 1} on YouTube`}
                className={`relative block h-[360px] overflow-hidden rounded-[24px] bg-black sm:h-[370px] lg:h-[390px] ${dragging ? "cursor-grabbing" : "cursor-pointer"}`}
              >
                {/* Shorts: soft fill behind, so a widened card has no black bars. A tiny 120px
                    thumbnail stretched up is already soft, so it needs only a light blur (cheap to paint). */}
                {v.short && (
                  <img src={`https://i.ytimg.com/vi/${v.id}/default.jpg`} alt="" aria-hidden="true" draggable={false} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-md" />
                )}
                <div className={v.short ? "absolute inset-y-0 left-1/2 aspect-[9/16] h-full -translate-x-1/2 overflow-hidden" : "absolute inset-0 overflow-hidden"}>
                  <img
                    src={thumb}
                    alt={`AB Capital client testimonial video ${i + 1}`}
                    width={480}
                    height={360}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover opacity-90 transition-[opacity,scale] duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />

                {/* top meta */}
                <span className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/25 bg-black/45 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    {v.short ? "Short" : "Featured"}
                  </span>
                  <span className="font-display text-[12px] font-medium tracking-[0.2em] text-white/80">({pad(i + 1)})</span>
                </span>

                {/* play button */}
                <span aria-hidden className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
                  <span className="absolute h-16 w-16 rounded-full bg-white/25 opacity-0 transition-opacity duration-500 group-hover:animate-ping group-hover:opacity-100" />
                  <span className="relative grid h-14 w-14 place-items-center rounded-full bg-white text-brand-deep shadow-2xl transition-[scale,background-color,color] duration-500 group-hover:scale-110 group-hover:bg-abgold">
                    <Icon name="play" className="ml-0.5 h-6 w-6" />
                  </span>
                </span>

                {/* bottom caption */}
                <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block font-display text-[11px] uppercase tracking-[0.22em] text-abgold">Client story</span>
                    <span className="mt-1 block text-[16px] font-semibold leading-tight text-white md:text-[17px]">
                      {v.short ? "In their own words" : "Client testimonial"}
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 -rotate-45 place-items-center rounded-full border border-white/30 text-white transition-[rotate,background-color,color] duration-500 group-hover:rotate-0 group-hover:bg-white group-hover:text-brand-deep">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* controls */}
      <div className="container-x mt-8 flex items-center gap-6">
        <span className="font-display text-[13px] font-semibold tabular-nums text-brand-deep">{pad(Math.max(1, Math.round(progress * (videos.length - 1)) + 1))}</span>
        <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-brand/15">
          <span className="absolute inset-y-0 left-0 rounded-full bg-brand transition-[width] duration-300" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </span>
        <span className="font-display text-[13px] font-semibold tabular-nums text-slate-400">{pad(videos.length)}</span>
        <p aria-hidden className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 lg:block">Drag to explore</p>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={edge.start}
            aria-label="Previous testimonial"
            className="grid h-12 w-12 place-items-center rounded-full border border-brand/25 text-brand-deep transition-colors hover:bg-brand-deep hover:text-white disabled:pointer-events-none disabled:opacity-30"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={edge.end}
            aria-label="Next testimonial"
            className="grid h-12 w-12 place-items-center rounded-full bg-brand-deep text-white transition-colors hover:bg-brand disabled:pointer-events-none disabled:opacity-30"
          >
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
