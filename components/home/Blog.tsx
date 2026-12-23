"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { Button } from "./Button";
import { blogPosts, guides } from "./data";

gsap.registerPlugin(ScrollTrigger);

const Dot = () => (
  <span aria-hidden className="hbtn-dot">
    <ArrowUpRight strokeWidth={2.2} />
    <ArrowUpRight strokeWidth={2.2} />
  </span>
);

/**
 * The resource library, in the manner of award-winning studio sites: a lead article whose photo
 * opens from a mask and drifts as you scroll, then an index of the latest articles. On desktop a
 * preview of the article under the pointer follows the cursor, leaning into the movement, and
 * slides to the next picture as you move down the list; rows draw their rule and rise in turn.
 */
export function Blog() {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [lead, ...rest] = blogPosts;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      // Lead photo: opens from an inset mask and drifts slower than the page
      const frame = el.querySelector<HTMLElement>("[data-lead-frame]")!;
      gsap.fromTo(frame, { clipPath: "inset(14% 10% 14% 10% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: frame, start: "top 95%", end: "top 35%", scrub: 0.6 } });
      gsap.fromTo(frame.querySelector("img"), { scale: 1.25, yPercent: -6 }, { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(el.querySelectorAll("[data-lead-copy] > *"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: frame, start: "top 70%", toggleActions: "play none none reverse" } });

      // Index rows: the rule draws across, then the row rises
      el.querySelectorAll<HTMLElement>("[data-row-post]").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 94%", toggleActions: "play none none reverse" } });
        tl.fromTo(row.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.inOut" }).fromTo(row.querySelectorAll("[data-rise]"), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: "expo.out" }, 0.25);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Desktop: the floating preview follows the pointer with a little lag and leans with its speed
  useEffect(() => {
    const f = float.current;
    const list = root.current?.querySelector<HTMLElement>("[data-index]");
    if (!f || !list || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xTo = gsap.quickTo(f, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(f, "y", { duration: 0.6, ease: "power3" });
    const rTo = gsap.quickTo(f, "rotate", { duration: 0.8, ease: "power3" });
    let lx = 0;
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lx) * 0.6));
      lx = e.clientX;
    };
    const enter = (e: PointerEvent) => {
      gsap.set(f, { x: e.clientX, y: e.clientY });
      lx = e.clientX;
      gsap.to(f, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "expo.out" });
    };
    const leave = () => {
      gsap.to(f, { scale: 0.6, autoAlpha: 0, duration: 0.4, ease: "power3.in" });
      setActive(-1);
    };
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerenter", enter);
    list.addEventListener("pointerleave", leave);
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerenter", enter);
      list.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section ref={root} className="sec relative" aria-labelledby="blog-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Resource library</p>
          <div className="flex flex-wrap items-end justify-between gap-6 lg:col-span-9">
            <h2 id="blog-title" className="t-h2 max-w-[15ch]">
              Read before <span className="abh-grad-text">you decide.</span>
            </h2>
            <Button href="/blog-page/" variant="ghost" size="sm" icon={<Dot />}>
              All articles
            </Button>
          </div>
        </div>

        <div data-static>
          {/* Lead article */}
          <Link href={lead.href} className="group mt-14 grid items-end gap-8 md:mt-20 lg:grid-cols-12 lg:gap-10">
            <div data-lead-frame className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-fog lg:col-span-7">
              <img src={asset(lead.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover will-change-transform" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#012a2b]/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="absolute left-5 top-5 rounded-full bg-white/85 px-4 py-2 text-[13px] font-medium text-char backdrop-blur">Latest</span>
            </div>
            <div data-lead-copy className="lg:col-span-5 lg:pb-4">
              <p className="flex items-center gap-3 text-[14px] text-ash">
                <span className="rounded-full bg-[#e4f4f0] px-3 py-1 text-[#01585a]">{lead.tag}</span>
                {lead.date}
              </p>
              <h3 className="mt-5 text-[clamp(26px,2.6vw,40px)] leading-[1.1] tracking-[-0.03em] transition-colors duration-300 group-hover:text-[#01585a]">{lead.title}</h3>
              <p className="t-body mt-4 max-w-[46ch] text-ash">{lead.text}</p>
              <span className="mt-7 inline-flex">
                <Button as="span" variant="primary" size="sm" group icon={<Dot />}>
                  Read the article
                </Button>
              </span>
            </div>
          </Link>

          {/* Index */}
          <ul data-index className="mt-16 md:mt-24">
            {rest.map((post, i) => (
              <li key={post.href} data-row-post className="relative">
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-char/15" />
                <Link
                  href={post.href}
                  onPointerEnter={() => setActive(i)}
                  className="group relative grid grid-cols-[88px_1fr] items-center gap-x-5 gap-y-2 py-6 md:grid-cols-[60px_150px_1fr_130px_44px] md:gap-x-8 md:py-8"
                >
                  {/* Soft sweep behind the row on hover */}
                  <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-[18px] bg-[linear-gradient(90deg,rgb(228_244_240/0.9),rgb(251_240_233/0.6))] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 max-md:hidden" />
                  <span className="row-span-2 block aspect-square overflow-hidden rounded-[14px] bg-fog md:hidden">
                    <img src={asset(post.image)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </span>
                  <span className="hidden overflow-hidden md:block">
                    <span data-rise className="tnum block pl-2 text-[14px] text-ash">{String(i + 2).padStart(2, "0")}</span>
                  </span>
                  <span className="overflow-hidden">
                    <span data-rise className="block text-[13px] text-[#01686a] md:text-[14px]">
                      {post.tag}
                      <span className="text-ash md:hidden"> · {post.date}</span>
                    </span>
                  </span>
                  <span className="overflow-hidden md:col-auto">
                    <span data-rise className="block text-[17px] leading-[1.3] tracking-[-0.02em] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:text-[clamp(20px,1.8vw,26px)] md:group-hover:translate-x-3">
                      {post.title}
                    </span>
                  </span>
                  <span className="hidden overflow-hidden text-right md:block">
                    <span data-rise className="tnum block text-[14px] text-ash">{post.date}</span>
                  </span>
                  <span className="hidden md:block">
                    <span className="grid size-11 place-items-center rounded-full text-char shadow-[0_0_0_1px_rgba(1,104,106,0.18)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 group-hover:bg-[#012f31] group-hover:text-white group-hover:shadow-none">
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li aria-hidden className="h-px bg-char/15" />
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={guides.checklist.href} variant="ghost" className="text-char" icon={<span aria-hidden>↓</span>}>
              {guides.checklist.title}
            </Button>
          </div>
        </div>
      </div>

      {/* Floating preview (desktop pointer only) */}
      <div ref={float} aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 hidden opacity-0 [@media(hover:hover)_and_(pointer:fine)]:block" style={{ visibility: "hidden" }}>
        <div className="-ml-[170px] -mt-[115px] h-[230px] w-[340px] overflow-hidden rounded-[18px] shadow-[0_40px_80px_-30px_rgba(1,47,49,0.6)]">
          <div className="h-full transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateY(${-Math.max(0, active) * 100}%)` }}>
            {rest.map((post) => (
              <img key={post.href} src={asset(post.image)} alt="" loading="lazy" className="block h-full w-full object-cover" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
