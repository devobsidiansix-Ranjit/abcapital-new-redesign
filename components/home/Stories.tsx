"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaInstagram } from "react-icons/fa6";
import { ArrowUpRight, Clapperboard, Grid3x3, SquareUserRound } from "lucide-react";
import { socials } from "@/content/site";
import { asset } from "@/lib/asset";
import { instagram } from "./data";

gsap.registerPlugin(ScrollTrigger);

const profile = socials.find((s) => s.name === "Instagram")!.href.replace(/\/?$/, "/");
/** Instagram's own story ring colours */
const RING = "bg-[conic-gradient(from_210deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)]";

/**
 * "Watch our latest story", laid out like the Instagram profile page: the avatar in a story
 * ring, the real post, follower and following counts, Follow and Message buttons, the
 * Posts / Reels / Tagged tabs and the 3 column grid of the newest posts with Instagram's 3:4
 * tiles and reel marker. The last cells of the grid point to the full profile.
 * Motion: the panel rises in, the tiles fill in one by one, and pointing at a tile darkens it
 * and shows its caption, as on instagram.com.
 */
export function Stories() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const panel = el.querySelector("[data-ig]");
      const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 85%", toggleActions: "play none none reverse" } });
      tl.fromTo(panel, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out" })
        .fromTo(el.querySelectorAll("[data-ig-head] > *"), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out", stagger: 0.06 }, 0.2)
        .fromTo(el.querySelectorAll("[data-ig-tile]"), { scale: 0.92, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: "power3.out", stagger: 0.07 }, 0.35);
    });
    return () => mm.revert();
  }, []);

  const stats = [
    { n: instagram.stats.posts, label: "posts" },
    { n: instagram.stats.followers, label: "followers" },
    { n: instagram.stats.following, label: "following" },
  ];
  const posts = instagram.posts;
  // Cells left over in the last row of three, filled by the link to the full profile
  const rest = (3 - (posts.length % 3)) % 3;

  return (
    <section ref={root} className="sec relative overflow-x-clip" aria-labelledby="stories-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Instagram</p>
          <h2 id="stories-title" className="t-h2 max-w-[22ch] text-balance lg:col-span-9">
            Watch our <span className="abh-grad-text">latest story.</span>
          </h2>
        </div>

        <div data-ig data-static className="mx-auto mt-10 max-w-[935px] overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_40px_90px_-50px_rgba(1,47,49,0.45)] md:mt-14">
          {/* Profile header */}
          <div data-ig-head className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 px-5 pt-6 pb-5 md:grid-cols-[auto_1fr] md:gap-x-14 md:px-12 md:pt-11 md:pb-9">
            <a href={profile} target="_blank" rel="noopener" className="relative grid size-[84px] shrink-0 place-items-center md:row-span-3 md:size-[150px]" aria-label={`${instagram.handle} on Instagram`}>
              <span aria-hidden className={`absolute inset-0 animate-[spin_10s_linear_infinite] rounded-full ${RING}`} />
              <span className="relative grid size-[calc(100%-6px)] place-items-center rounded-full bg-white p-[3px] md:size-[calc(100%-8px)] md:p-[5px]">
                <img src={asset(instagram.avatar)} alt="" loading="lazy" className="h-full w-full rounded-full object-cover" />
              </span>
            </a>

            {/* Handle and buttons (desktop: first row beside the avatar) */}
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
              <a href={profile} target="_blank" rel="noopener" className="text-[19px] tracking-[-0.01em] text-[#262626] hover:opacity-70 md:text-[20px]">
                {instagram.handle}
              </a>
              <div className="hidden gap-2 md:flex">
                <a href={profile} target="_blank" rel="noopener" className="rounded-lg bg-[#0095f6] px-5 py-[7px] text-[14px] font-semibold text-white transition-colors hover:bg-[#1877f2]">
                  Follow
                </a>
                <a href={`https://ig.me/m/${instagram.handle}`} target="_blank" rel="noopener" className="rounded-lg bg-[#efefef] px-4 py-[7px] text-[14px] font-semibold text-[#262626] transition-colors hover:bg-[#dbdbdb]">
                  Message
                </a>
              </div>
              {/* Phones: the counts sit beside the avatar, as in the app */}
              <ul className="flex gap-6 md:hidden">
                {stats.map((s) => (
                  <li key={s.label} className="text-[14px] leading-tight text-[#262626]">
                    <span className="block font-semibold">{s.n}</span>
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop counts */}
            <ul className="hidden gap-10 md:col-start-2 md:flex">
              {stats.map((s) => (
                <li key={s.label} className="text-[16px] text-[#262626]">
                  <span className="font-semibold">{s.n}</span> {s.label}
                </li>
              ))}
            </ul>

            <div className="col-span-2 text-[14px] leading-[1.45] text-[#262626] md:col-span-1 md:col-start-2">
              <p className="font-semibold">{instagram.name}</p>
              <p className="text-[#737373]">Business service</p>
              <p className="max-w-[46ch]">{instagram.bio}</p>
            </div>

            {/* Phones: full-width buttons under the bio */}
            <div className="col-span-2 grid grid-cols-2 gap-2 md:hidden">
              <a href={profile} target="_blank" rel="noopener" className="rounded-lg bg-[#0095f6] py-[7px] text-center text-[14px] font-semibold text-white">
                Follow
              </a>
              <a href={`https://ig.me/m/${instagram.handle}`} target="_blank" rel="noopener" className="rounded-lg bg-[#efefef] py-[7px] text-center text-[14px] font-semibold text-[#262626]">
                Message
              </a>
            </div>
          </div>

          {/* Tabs */}
          <nav aria-label="Instagram profile" className="flex justify-around border-t border-[#dbdbdb] text-[12px] font-semibold tracking-[0.08em] text-[#737373] md:justify-center md:gap-16">
            <span className="-mt-px flex items-center gap-1.5 border-t border-[#262626] py-3.5 text-[#262626]" aria-current="page">
              <Grid3x3 size={14} aria-hidden /> POSTS
            </span>
            <a href={`${profile}reels/`} target="_blank" rel="noopener" className="flex items-center gap-1.5 py-3.5 hover:text-[#262626]">
              <Clapperboard size={14} aria-hidden /> REELS
            </a>
            <a href={`${profile}tagged/`} target="_blank" rel="noopener" className="flex items-center gap-1.5 py-3.5 hover:text-[#262626]">
              <SquareUserRound size={14} aria-hidden /> TAGGED
            </a>
          </nav>

          {/* The grid */}
          <ul className="grid grid-cols-3 gap-[3px] md:gap-1">
            {posts.map((p) => (
              <li key={p.href} data-ig-tile>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${p.type === "reel" ? "Reel" : "Post"} on Instagram, ${p.date}: ${p.caption}`}
                  className="group relative block aspect-[3/4] overflow-hidden bg-[#efefef]"
                >
                  <img src={asset(p.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
                  {p.type === "reel" && (
                    <Clapperboard aria-hidden strokeWidth={2.2} className="absolute top-2.5 right-2.5 size-5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] md:size-6" />
                  )}
                  {/* Hover: darken and show the caption, as on instagram.com */}
                  <span className="absolute inset-0 hidden flex-col justify-end bg-black/0 p-4 text-white opacity-0 transition-[background-color,opacity] duration-300 group-hover:bg-black/55 group-hover:opacity-100 md:flex">
                    <span className="text-[13px] text-white/75">{p.date}</span>
                    <span className="mt-1 line-clamp-3 text-[14px] leading-[1.45]">{p.caption}</span>
                  </span>
                </a>
              </li>
            ))}
            {rest > 0 && (
              <li data-ig-tile style={{ gridColumn: `span ${rest} / span ${rest}` }}>
                <a
                  href={profile}
                  target="_blank"
                  rel="noopener"
                  className="group relative flex h-full flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#feda75_0%,#fa7e1e_25%,#d62976_55%,#962fbf_78%,#4f5bd5_100%)] p-4 text-white md:p-8"
                >
                  <FaInstagram aria-hidden className="size-7 md:size-10" />
                  <span>
                    <span className="block text-[15px] leading-[1.25] font-semibold md:text-[clamp(22px,2.4vw,32px)] md:tracking-[-0.02em]">
                      See all {instagram.stats.posts} posts
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 text-[13px] text-white/85 md:mt-2 md:text-[15px]">
                      @{instagram.handle}
                      <ArrowUpRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
