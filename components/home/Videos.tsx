"use client";

import { useEffect, useRef, useState } from "react";
import { Hand } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { socials } from "@/content/site";
import { Button } from "./Button";
import { videos } from "./data";

gsap.registerPlugin(ScrollTrigger);

const channel = socials.find((s) => s.name === "YouTube")!.href;

/**
 * One video card: thumbnail first, the player loads only when clicked. The play button stays put
 * in the middle and only changes colour on hover. Cards are sized from the screen height so the
 * whole card and its title always fit in the pinned view.
 */
function Card({ id, title, i }: { id: string; title: string; i: number }) {
  const [play, setPlay] = useState(false);

  return (
    <li data-vcard className="w-[78vw] shrink-0 snap-start sm:w-[min(60vw,calc((100svh-380px)*1.7778))] lg:w-[min(42vw,calc((100svh-380px)*1.7778))]">
      <div className="relative aspect-video overflow-hidden rounded-[28px] bg-fog shadow-[0_40px_80px_-40px_rgba(1,72,74,0.55)]">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 grid cursor-pointer place-items-center" aria-label={`Play: ${title}`}>
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-500 group-hover:brightness-[1.06] group-hover:saturate-[1.12]"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0d1012]/55 via-transparent to-transparent" />
            <span aria-hidden className="relative grid size-16 place-items-center rounded-full bg-white text-[#01686a] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-colors duration-300 group-hover:bg-[#01686a] group-hover:text-white md:size-[72px]">
              <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 flex gap-4 text-[clamp(16px,1.3vw,19px)] leading-[1.3] tracking-[-0.02em]">
        <span className="tnum text-[14px] text-ash">0{i + 1}</span>
        {title}
      </p>
    </li>
  );
}

/**
 * YouTube. Desktop: the section pins and the row of videos slides steadily from right to left as you
 * scroll down (and back as you scroll up), with a progress bar under it. Phones: swipe the row
 * sideways; the next card peeks in at the edge.
 */
export function Videos() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => tr.scrollWidth - window.innerWidth + 80;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      tl.to(tr, { x: () => -dist(), ease: "none" }, 0);
      tl.fromTo(el.querySelector("[data-vbar]"), { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative flex flex-col justify-center overflow-hidden py-14 md:h-[100svh] md:min-h-[560px] md:pt-[88px] md:pb-8" aria-labelledby="videos-title">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="t-eyebrow text-ash">Watch</p>
          <h2 id="videos-title" className="mt-3 text-[clamp(30px,3.2vw,48px)] leading-[1.06] tracking-[-0.035em]">
            Business setup questions, <br className="hidden md:inline" />
            <span className="abh-grad-text">answered on video.</span>
          </h2>
        </div>
        <Button href={channel} external variant="ghost" className="self-start text-char md:self-auto">
          Subscribe on YouTube
        </Button>
      </div>
      <p className="wrap mt-6 flex items-center gap-2 text-[14px] text-ash md:hidden">
        <Hand size={15} aria-hidden className="text-[#01686a]" /> Swipe to see more videos
      </p>
      <ul ref={track} data-row="v" className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gx)] pb-4 [--gx:20px] [scroll-padding-inline:20px] [scrollbar-width:none] md:mt-8 md:snap-none md:gap-6 md:overflow-visible md:[--gx:40px] lg:[--gx:72px]" data-lenis-prevent-touch>
        {videos.map((v, i) => (
          <Card key={v.id} id={v.id} title={v.title} i={i} />
        ))}
      </ul>
      <div className="wrap mt-5 hidden md:block">
        <span className="relative block h-px w-full bg-silver">
          <span data-vbar className="absolute inset-0 origin-left bg-gradient-to-r from-[#01686a] to-[#46c7b6]" />
        </span>
      </div>
    </section>
  );
}
