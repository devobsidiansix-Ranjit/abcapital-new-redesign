import Link from "next/link";
import { asset } from "@/lib/asset";
import { faqs, guides } from "./data";

/** Lead guide, a short list, the checklist PDF, then six FAQ items (details/summary). */
export function Guides() {
  return (
    <section className="sec border-t border-silver bg-white" aria-labelledby="guides-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="t-eyebrow text-ash lg:col-span-3 lg:pt-4">Guides</p>
          <h2 id="guides-title" className="t-h2 max-w-[15ch] lg:col-span-9">Read before you decide.</h2>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-6">
          <Link href={guides.lead.href} className="group lg:col-span-6">
            <span className="block aspect-[16/10] overflow-hidden bg-fog">
              <img src={asset(guides.lead.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[700ms] ease-[var(--ease-reveal)] group-hover:scale-[1.03]" />
            </span>
            <span className="mt-6 block text-[14px] text-ash">Free zones</span>
            <span className="mt-2 block t-h3 underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-150 group-hover:decoration-char">
              {guides.lead.title}
            </span>
            <span className="t-body mt-3 block text-ash">{guides.lead.text}</span>
          </Link>

          <div className="lg:col-span-5 lg:col-start-8">
            <ul className="border-t border-silver">
              {guides.list.map((g) => (
                <li key={g.title} className="border-b border-silver">
                  <Link href={g.href} className="group grid gap-1 py-5">
                    <span className="text-[14px] text-ash">{g.tag}</span>
                    <span className="text-[20px] leading-[1.25] tracking-[-0.02em] transition-colors duration-150 group-hover:text-copper-deep">{g.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <a href={guides.checklist.href} className="b-ghost mt-8 w-full justify-between text-char hover:bg-char hover:text-white">
              {guides.checklist.title}
              <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 className="t-h3 lg:col-span-3">Questions</h2>
          <div className="border-t border-silver lg:col-span-9">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-silver">
                <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-[clamp(19px,1.6vw,24px)] leading-[1.3] tracking-[-0.02em]">
                  {f.q}
                  <span aria-hidden className="shrink-0 text-[24px] transition-transform duration-150 group-open:rotate-45">+</span>
                </summary>
                <div className="t-body grid gap-3 pb-6 text-ash">
                  {f.a.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
