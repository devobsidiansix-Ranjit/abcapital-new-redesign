"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

const ease = "ease-[cubic-bezier(0.7,0,0.2,1)]";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services accordion. Tap/click toggles a row on every screen size;
 * on desktop (lg+) hovering a row also previews it. Text is server-rendered.
 */
export function ServicesIndexList({ services }: { services: { title: string; text: string; icon: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="mt-14 border-t border-white/10 md:mt-20">
      {services.map((s, i) => {
        const isOpen = open === i;
        const id = `svc-panel-${i}`;
        return (
          <li key={s.title} className="border-b border-white/10">
            <article data-spot className="group relative isolate overflow-hidden rounded-2xl">
              {/* fill wipes up from the bottom on hover / when open */}
              <div
                aria-hidden
                className={`absolute inset-0 -z-10 origin-bottom bg-gradient-to-r from-brand via-brand to-brand-deep transition-transform duration-700 ${ease} ${isOpen ? "scale-y-100" : "scale-y-0 lg:group-hover:scale-y-100"}`}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block"
                style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgb(111 243 228 / .18), transparent 60%)" }}
              />

              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-4 px-3 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-abgold md:gap-x-8 md:px-4 md:py-7 lg:grid-cols-[90px_1fr_auto] lg:px-6"
              >
                <span className="font-display text-[12px] font-medium tracking-[0.2em] text-abgold md:text-[13px]">({pad(i + 1)})</span>

                <h3
                  className={`flex min-w-0 items-center gap-4 text-[clamp(19px,3.2vw,40px)] font-semibold leading-tight tracking-[-0.01em] !text-white transition-transform duration-700 ${ease} ${isOpen ? "lg:translate-x-3" : "lg:group-hover:translate-x-3"}`}
                >
                  <span
                    className={`hidden h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 md:grid ${isOpen ? "border-abgold bg-abgold text-brand-deep" : "border-white/20 text-abgold group-hover:border-abgold group-hover:bg-abgold group-hover:text-brand-deep"}`}
                  >
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  {s.title}
                </h3>

                <span
                  aria-hidden
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 md:h-12 md:w-12 ${isOpen ? "rotate-45 border-white bg-white text-brand-deep" : "border-white/20 text-white lg:group-hover:border-white/60"}`}
                >
                  <Icon name="plus" className="h-5 w-5" />
                </span>
              </button>

              {/* panel: open by state, previewed on hover on desktop */}
              <div
                id={id}
                className={`grid transition-[grid-template-rows] duration-700 ${ease} ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-2xl px-3 pb-6 text-[14.5px] leading-relaxed text-white/85 md:pb-8 md:pl-[150px] md:pr-20 lg:pl-[206px] lg:text-[15px]">
                    {s.text}
                  </p>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
