"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaInstagram } from "react-icons/fa6";
import { Play } from "lucide-react";
import { socials } from "@/content/site";
import { asset } from "@/lib/asset";
import { Button } from "./Button";
import { instagram } from "./data";

gsap.registerPlugin(ScrollTrigger);

const profile = socials.find((s) => s.name === "Instagram")!.href;

/**
 * "Watch our latest story": the newest Instagram posts as story cards. The profile ring turns
 * slowly; the cards rise out of a mask one after another and then drift at different speeds as
 * you scroll, so the row breathes. Pointing at a card runs a story progress bar across its top,
 * zooms the picture and lifts the caption in. On phones the row swipes sideways.
 */
export function Stories() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-story]");
      gsap.fromTo(
        cards,
        { clipPath: "inset(100% 0% 0% 0% round 26px)", y: 80 },
        {
          clipPath: "inset(0% 0% 0% 0% round 26px)",
          y: 0,
          duration: 1.3,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: el.querySelector("[data-stories]"), start: "top 85%", toggleActions: "play none none reverse" },
        },
      );
      cards.forEach((c, i) => {
        gsap.fromTo(c.querySelector("img"), { scale: 1.3 }, { scale: 1.05, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
        // Desktop: alternate cards drift at their own rate
        if (i % 2 && matchMedia("(min-width: 1024px)").matches)
          gsap.fromTo(c.parentElement, { y: 90 }, { y: -40, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="sec relative overflow-x-clip" aria-labelledby="stories-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Instagram</p>
          <h2 id="stories-title" className="t-h2 max-w-[14ch] lg:col-span-9">
            Watch our <span className="abh-grad-text">latest story.</span>
          </h2>
        </div>

        {/* Profile */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 md:mt-14 lg:ml-[25%]">
          <a href={profile} target="_blank" rel="noopener" className="group flex items-center gap-4">
            <span className="relative grid size-[68px] shrink-0 place-items-center">
              <span aria-hidden className="absolute inset-0 animate-[spin_8s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#01585a,#46c7b6,rgb(247_178_140),rgb(248_187_203),#01585a)]" />
              <span className="relative grid size-[62px] place-items-center overflow-hidden rounded-full bg-white p-[3px]">
                <img src={asset(instagram.avatar)} alt="AB Capital on Instagram" loading="lazy" className="h-full w-full rounded-full object-cover" />
              </span>
            </span>
            <span>
              <span className="block text-[20px] font-medium tracking-[-0.02em] transition-colors group-hover:text-[#01585a]">{instagram.handle}</span>
              <span className="block max-w-[46ch] text-[14px] leading-[1.45] text-ash">{instagram.bio}</span>
            </span>
          </a>
          <Button href={profile} external variant="primary" size="sm" icon={<FaInstagram aria-hidden size={18} />}>
            Follow on Instagram
          </Button>
        </div>

        <ul
          data-stories
          data-static
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scroll-padding-inline:20px] [scrollbar-width:none] md:mt-14 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-12 [&::-webkit-scrollbar]:hidden"
        >
          {instagram.posts.map((p, i) => (
            <li key={p.href} className="w-[72vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none">
              <a
                data-story
                href={p.href}
                target="_blank"
                rel="noopener"
                aria-label={`${p.type === "reel" ? "Reel" : "Post"} on Instagram, ${p.date}: ${p.caption}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[26px] bg-fog shadow-[0_40px_70px_-40px_rgba(1,47,49,0.6)]"
              >
                <img src={asset(p.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-700 will-change-transform group-hover:saturate-[1.15]" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,31,33,0.45)_0%,transparent_28%,transparent_45%,rgba(1,31,33,0.88)_100%)] opacity-70 transition-opacity duration-700 group-hover:opacity-100" />

                {/* Story progress bar, runs on hover */}
                <span aria-hidden className="absolute inset-x-4 top-4 h-[3px] overflow-hidden rounded-full bg-white/35">
                  <span className="block h-full origin-left scale-x-0 rounded-full bg-white transition-transform duration-[2400ms] ease-linear group-hover:scale-x-100" />
                </span>

                <span className="absolute inset-x-4 top-10 flex items-center justify-between text-[13px] text-white">
                  <span className="flex items-center gap-2">
                    <span className="size-7 overflow-hidden rounded-full ring-2 ring-white/80">
                      <img src={asset(instagram.avatar)} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </span>
                    <span className="font-medium">{instagram.handle}</span>
                  </span>
                  <span className="text-white/75">{p.date}</span>
                </span>

                {p.type === "reel" && (
                  <span aria-hidden className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110">
                    <Play size={24} fill="currentColor" className="ml-1" />
                  </span>
                )}

                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[12px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur">
                    {p.type === "reel" ? "Reel" : "Post"} {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="block translate-y-2 text-[15px] leading-[1.45] text-white/90 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] line-clamp-3 group-hover:translate-y-0">{p.caption}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
