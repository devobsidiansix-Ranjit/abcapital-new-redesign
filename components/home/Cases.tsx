"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { socials } from "@/content/site";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./Button";
import { cases, review } from "./data";

gsap.registerPlugin(ScrollTrigger);

const youtube = socials.find((s) => s.name === "YouTube")!.href;

/** Case studies on the left; a Google review on the right that arrives line by line. */
export function Cases() {
  const quote = useRef<HTMLQuoteElement>(null);

  useEffect(() => {
    const el = quote.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(el.querySelectorAll("[data-ln]"), { yPercent: 105 }, {
        yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none reverse" },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="cases" className="sec scroll-mt-20" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Case studies</p>
          <h2 id="cases-title" className="t-h2 max-w-[22ch] text-balance lg:col-span-9">Can I open a business account in Dubai?</h2>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-6">
          <ul className="border-t border-silver lg:col-span-7">
            {cases.map((c) => (
              <li key={c.href} className="border-b border-silver">
                <Link href={c.href} className="group grid grid-cols-[96px_1fr] items-center gap-5 py-5 sm:grid-cols-[160px_1fr_auto] sm:gap-8">
                  <span className="block aspect-[4/3] overflow-hidden rounded-[14px] bg-silver">
                    <img src={asset(c.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[700ms] ease-[var(--ease-reveal)] group-hover:scale-[1.04]" />
                  </span>
                  <span>
                    <span className="text-[14px] font-medium text-copper-deep">{c.tag}</span>
                    <span className="mt-1 block text-[clamp(19px,1.7vw,26px)] font-semibold leading-[1.2] tracking-[-0.02em] transition-colors duration-200 group-hover:text-copper-deep">
                      {c.title}
                    </span>
                    <span className="mt-3 inline-flex sm:hidden">
                      <Button as="span" variant="dark" size="sm" group icon={<span aria-hidden className="hbtn-dot"><ArrowUpRight strokeWidth={2.2} /><ArrowUpRight strokeWidth={2.2} /></span>}>
                        Read case study
                      </Button>
                    </span>
                  </span>
                  <span className="hidden sm:inline-flex">
                    <Button as="span" variant="dark" size="sm" group icon={<span aria-hidden className="hbtn-dot"><ArrowUpRight strokeWidth={2.2} /><ArrowUpRight strokeWidth={2.2} /></span>}>
                      Read case study
                    </Button>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <figure className="lg:col-span-4 lg:col-start-9">
            <p className="flex items-center gap-2 text-[15px] text-ash">
              <span aria-hidden className="tracking-[0.1em] text-copper-deep">★★★★★</span> Google review
            </p>
            <blockquote ref={quote} className="mt-5 text-[clamp(22px,1.8vw,26px)] leading-[1.3] tracking-[-0.02em]">
              {review.map((l, i) => (
                <span key={i} className="block overflow-hidden">
                  <span data-ln className="block">
                    {i === 0 ? "“" : ""}
                    {l}
                    {i === review.length - 1 ? "”" : ""}
                  </span>
                </span>
              ))}
            </blockquote>
            <figcaption className="mt-6 text-[15px] text-ash">A client on Google, about company setup, bank accounts and visa</figcaption>
            <a href={youtube} target="_blank" rel="noopener" className="mt-8 inline-flex min-h-11 items-center gap-2 text-[16px] font-medium underline decoration-silver underline-offset-4 hover:decoration-char">
              Watch client videos →
            </a>
          </figure>
        </div>
      </div>
    </section>
  );
}
