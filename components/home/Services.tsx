"use client";

import Link from "next/link";
import { useState } from "react";
import { asset } from "@/lib/asset";
import { services } from "./data";

/** Typographic index: the open row turns copper and its image wipes in. */
export function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section className="sec bg-char text-white" aria-labelledby="svc-title">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <p className="t-eyebrow text-sand">Services</p>
          <h2 id="svc-title" className="t-h2 mt-4 max-w-[14ch]">One team for every step after the licence.</h2>

          <ol className="mt-12 border-t border-rule">
            {services.map((s, i) => {
              const on = open === i;
              return (
                <li key={s.title} className="border-b border-rule">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`svc-${i}`}
                      onClick={() => setOpen(i)}
                      className={`group flex w-full items-baseline gap-5 py-5 text-left transition-colors duration-150 md:py-6 ${on ? "text-copper" : "hover:text-copper"}`}
                    >
                      <span className="tnum w-8 shrink-0 text-[15px] text-sand">{String(i + 1).padStart(2, "0")}</span>
                      <span className="t-h3 flex-1">{s.title}</span>
                      <span aria-hidden className={`text-[24px] transition-transform duration-[350ms] ease-[var(--ease-panel)] ${on ? "rotate-45" : ""}`}>+</span>
                    </button>
                  </h3>
                  <div id={`svc-${i}`} className="abh-reveal" data-open={on}>
                    <div>
                      <div className="pb-8 pl-[52px]">
                        <p className="t-body text-sand">{s.text}</p>
                        <img src={asset(s.image)} alt="" loading="lazy" className="mt-6 aspect-[16/9] w-full object-cover lg:hidden" />
                        <Link href={s.href} className="mt-6 inline-flex min-h-11 items-center gap-2 text-[16px] font-medium text-white underline decoration-rule underline-offset-4 hover:decoration-copper">
                          {s.title} →
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Image column: the newly opened image wipes in from the left */}
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-char-2">
            {services.map((s, i) => (
              <img
                key={s.title}
                src={asset(s.image)}
                alt=""
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  clipPath: open === i ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
                  zIndex: open === i ? 2 : 1,
                  transition: `clip-path 450ms cubic-bezier(.65,0,.35,1)${open === i ? "" : " 450ms"}`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
