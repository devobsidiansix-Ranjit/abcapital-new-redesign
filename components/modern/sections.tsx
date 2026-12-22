import Link from "next/link";
import { asset } from "@/lib/asset";
import { Icon } from "@/components/Icon";
import { LeadForm } from "@/components/forms/LeadForm";
import { WHATSAPP_LINK } from "@/content/site";
import { Button, CheckList, Heading, HTag, Img, Picture } from "@/components/sections/primitives";
import { ServicesIndexList } from "./ServicesIndexList";
import { PackagesExplorer } from "./PackagesExplorer";

/**
 * Modern, motion-ready section layouts for the home page.
 * Markup stays server-rendered (SEO friendly); HomeMotion adds the GSAP behaviour through
 * data attributes: data-custom, data-marquee, data-hscroll, data-stack, data-spot, data-nofx.
 */

const outline = "text-transparent [-webkit-text-stroke:2px_#6ff3e4]";

/* ---------- Hero: full viewport, glass form, three.js canvas is injected behind ---------- */
export function ModernHero(p: {
  bgImage: string;
  eyebrow: string;
  h1: string;
  bullets: { icon: string; text: string }[];
  buttons: { label: string; href: string; variant: "whatsapp" | "outline-light" }[];
  formId: string;
}) {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-brand-deep">
      <img src={asset(p.bgImage)} alt="" aria-hidden="true" fetchPriority="high" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-deep/85 via-brand-deep/45 to-brand-deep" aria-hidden="true" />
      <div className="container-x grid min-h-[100svh] items-center gap-8 pb-16 pt-24 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <div className="text-white">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] backdrop-blur">
            <Icon name="search" className="h-3.5 w-3.5" /> {p.eyebrow}
          </p>
          <h1 className="text-[30px] font-bold leading-[1.08] tracking-tight !text-white sm:text-[40px] lg:text-[52px]">{p.h1}</h1>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {p.bullets.map((b) => (
              <li key={b.text} className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 p-3 text-[13px] backdrop-blur">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-abgold/90 text-brand-deep">
                  <Icon name={b.icon} className="h-4 w-4" />
                </span>
                {b.text}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.buttons.map((b) => (
              <Button key={b.label} href={b.href} variant={b.variant}>
                {b.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl lg:ml-auto lg:w-[420px]">
          <LeadForm formId={p.formId} dark />
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/70 md:flex">
        Scroll
        <span className="block h-10 w-px bg-gradient-to-b from-white/80 to-transparent" />
      </div>
    </section>
  );
}

/* ---------- Scroll-driven word band (decorative) ---------- */
export function WordBand({ rows }: { rows: string[][] }) {
  return (
    <section data-custom data-marquee aria-hidden="true" className="relative overflow-hidden bg-brand-deep py-8 md:py-12">
      <div className="flex flex-col gap-1 md:gap-3">
        {rows.map((words, i) => (
          <div
            key={i}
            data-marquee-row={i}
            className={`flex w-max items-center gap-8 whitespace-nowrap font-display text-[clamp(30px,6vw,84px)] font-bold uppercase leading-[0.95] ${i % 2 ? outline : "text-white"}`}
          >
            {[...words, ...words, ...words].map((w, j) => (
              <span key={j} className="flex items-center gap-8">
                {w}
                <span className="text-[0.5em] text-abgold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Setup cost explainer as a bento grid ---------- */
export function BentoCost(p: {
  h2: string;
  lead: string;
  figures: { value: string; label: string }[];
  points: { title: string; text: string }[];
  image: Img;
  link: { label: string; href: string };
}) {
  return (
    <section className="section-y bg-mist">
      <div className="container-x">
        <div className="max-w-3xl">
          <Heading as="h2">{p.h2}</Heading>
          <p className="mt-4 text-[17px] leading-relaxed">{p.lead}</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <div className="relative min-h-[340px] overflow-hidden rounded-3xl lg:col-span-5 lg:row-span-1">
            <Picture img={p.image} className="absolute inset-0 h-full w-full object-cover transition-[scale] duration-[1200ms] hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 font-display text-[clamp(26px,3vw,40px)] font-bold leading-none text-white">
              {p.figures[0].value}
              <span className="mt-2 block text-[14px] font-normal text-white/80">{p.figures[0].label}</span>
            </p>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {p.figures.slice(1).map((f, i) => (
              <div
                key={f.label}
                data-spot
                className={`group relative overflow-hidden rounded-3xl p-7 ${i === 0 ? "bg-brand text-white sm:col-span-2" : "bg-white shadow-[0_10px_30px_rgb(15_23_42/0.06)]"}`}
              >
                <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgb(111 243 228 / .22), transparent 60%)" }} />
                <dd className={`relative font-display text-[clamp(24px,2.8vw,38px)] font-bold leading-none ${i === 0 ? "text-white" : "text-brand"}`}>{f.value}</dd>
                <dt className={`relative mt-2 text-[14px] ${i === 0 ? "text-white/80" : ""}`}>{f.label}</dt>
              </div>
            ))}
          </dl>

          {p.points.map((pt, i) => (
            <article key={pt.title} data-spot className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_10px_30px_rgb(15_23_42/0.06)] lg:col-span-4">
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgb(1 104 106 / .12), transparent 60%)" }} />
              <span className="relative font-display text-[40px] font-bold leading-none text-brand/15">0{i + 1}</span>
              <h3 className="relative mt-2 text-[19px] font-semibold">{pt.title}</h3>
              <p className="relative mt-2 text-[15px] leading-relaxed">{pt.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-8">
          <Link href={p.link.href} className="font-semibold text-brand underline underline-offset-4 hover:text-brand-dark">
            {p.link.label} →
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------- Giant CTA band ---------- */
export function GiantCta(p: { title: React.ReactNode; titleTag?: HTag; text?: string; button: { label: string; href: string } }) {
  const T = p.titleTag ?? "h2";
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand via-brand-dark to-brand-deep py-14 text-white md:py-20">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full ab-glow text-[#6ff3e4]/20" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full ab-glow text-abgold/20" />
      <div className="container-x relative">
        <T className="max-w-4xl text-[clamp(26px,4vw,56px)] font-bold uppercase leading-[1.05] tracking-tight !text-white">{p.title}</T>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          {p.text && <p className="max-w-xl text-[17px] leading-relaxed text-white/85">{p.text}</p>}
          <Button href={p.button.href} variant="light">
            {p.button.label}
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services: editorial "index" list (hover rows expand on desktop, open on mobile) ---------- */
export function ServicesHScroll(p: { h2: string; intro: string; services: { title: string; text: string; icon: string }[] }) {
  const words = p.h2.split(" ");
  const head = words.slice(0, -2).join(" ");
  const tail = words.slice(-2).join(" ");
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative isolate overflow-hidden bg-brand-deep py-16 text-white md:py-24 lg:py-28">
      {/* backdrop: fine grid + glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/3 -z-10 h-[420px] w-[420px] rounded-full ab-glow text-[#6ff3e4]/15" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-20 -z-10 h-[380px] w-[380px] rounded-full ab-glow text-abgold/10" />

      <div className="container-x">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-display text-[12px] font-medium uppercase tracking-[0.3em] text-white/60">
              <span className="h-px w-10 bg-abgold" /> What we do
            </p>
            <h2 className="mt-5 text-[clamp(32px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.02em] !text-white">
              {head}{" "}
              <span className="bg-gradient-to-r from-[#6ff3e4] via-white to-abgold bg-clip-text pr-2 italic text-transparent">{tail}</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-white/70 md:text-[16px]">{p.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Button href={WHATSAPP_LINK} variant="light">
                Talk to an Expert
              </Button>
              <p className="font-display text-[13px] uppercase tracking-[0.2em] text-white/50">
                <span className="text-[28px] font-bold tracking-normal text-white">{pad(p.services.length)}</span> Services
              </p>
            </div>
          </div>
        </div>

        <ServicesIndexList services={p.services} />
      </div>
    </section>
  );
}

/* ---------- Plans: sticky stacked cards ---------- */
export function PlansStack(p: { bgImage: string; plans: { title: string; text: string; features: string[]; timeline: string }[]; disclaimer: string }) {
  return (
    <section data-custom data-stack className="relative overflow-x-clip bg-brand-deep py-14 text-white md:py-20">
      <img src={asset(p.bgImage)} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-brand-deep via-brand-deep/70 to-brand-deep" />
      <div className="container-x relative">
        <div>
        {p.plans.map((pl, i) => (
          <article
            key={pl.title}
            data-stack-card
            style={{ top: `${92 + i * 22}px` }}
            className="sticky mb-8 grid gap-8 rounded-[1.5rem] border border-white/15 bg-gradient-to-br from-brand to-brand-deep p-6 shadow-2xl md:grid-cols-[1fr_1.1fr] md:p-9"
          >
            <div>
              <span className={`font-display text-[clamp(48px,6vw,88px)] font-bold leading-none ${outline}`}>0{i + 1}</span>
              <h3 className="mt-2 text-[24px] font-bold !text-white md:text-[32px]">{pl.title}</h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80">{pl.text}</p>
            </div>
            <div className="flex flex-col">
              <CheckList className="text-[15px] text-white" iconClass="text-abgold" items={pl.features} />
              <p className="mt-6 inline-flex w-fit rounded-full border border-white/25 px-4 py-2 text-[13px]">Average Timeline: {pl.timeline}</p>
              <div className="mt-auto pt-8">
                <Button href={WHATSAPP_LINK} variant="light">
                  Avail Now
                </Button>
              </div>
            </div>
          </article>
        ))}
        </div>
        <h2 className="relative mx-auto mt-10 max-w-4xl text-center !text-[14px] font-medium leading-relaxed !text-white/70">{p.disclaimer}</h2>
      </div>
    </section>
  );
}

/* ---------- Pricing cards with a pointer spotlight ---------- */
export function SpotlightPricing({ plans }: { plans: { name: string; visas: string; price: string; features: string[] }[] }) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative isolate overflow-hidden bg-[#06201f] py-16 text-white md:py-24 lg:py-28">
      {/* backdrop: fine grid, glows, giant outlined watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_bottom,black_30%,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[420px] w-[420px] rounded-full ab-glow text-[#6ff3e4]/10" />
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-20 -z-10 h-[380px] w-[380px] rounded-full ab-glow text-abgold/10" />
      <p
        aria-hidden
        className="pointer-events-none absolute -right-6 top-6 -z-10 select-none font-display text-[clamp(80px,16vw,240px)] font-bold uppercase leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.06)]"
      >
        Packages
      </p>

      <div className="container-x">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-3 font-display text-[12px] font-medium uppercase tracking-[0.3em] text-white/60">
              <span className="h-px w-10 bg-abgold" /> Packages
            </p>
            <h2 className="mt-5 text-[clamp(32px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.02em] !text-white">
              Business setup packages{" "}
              <span className="bg-gradient-to-r from-[#6ff3e4] via-white to-abgold bg-clip-text pr-2 italic text-transparent">for every stage</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-display text-[13px] uppercase tracking-[0.2em] text-white/50">
              <span className="text-[28px] font-bold tracking-normal text-white">{pad(plans.length)}</span> Packages
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/65">All prices in AED, starting from. Licence, ownership and advisory included. *T&amp;C apply.</p>
          </div>
        </div>

        <PackagesExplorer plans={plans} />
      </div>
    </section>
  );
}

/* ---------- Case studies as an image-led gallery ---------- */
export function CaseGallery({ items }: { items: { title: string; href: string; image: string }[] }) {
  return (
    <section className="section-y bg-mist">
      <div className="container-x">
        <Heading as="h4">Case Studies</Heading>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((c) => (
            <article key={c.href} className="group relative overflow-hidden rounded-3xl">
              <img src={asset(c.image)} alt={c.title} width={460} height={460} loading="lazy" decoding="async" data-nofx className="aspect-[4/5] w-full object-cover transition-[scale] duration-[1200ms] group-hover:scale-110" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h4 className="text-[18px] font-semibold leading-snug !text-white">{c.title}</h4>
                <Link href={c.href} className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold after:absolute after:inset-0 after:content-['']">
                  View Case Study <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/case-studies/">VIEW ALL CASE STUDIES</Button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Experience: giant outlined number + stat wall ---------- */
export function StatsGiant(p: { numberTag?: HTag; paragraphs: React.ReactNode[]; stats: { value: string; label: string }[] }) {
  const T = p.numberTag ?? "h4";
  return (
    <section className="relative overflow-hidden bg-brand-deep py-14 text-white md:py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
          <T className={`font-display text-[clamp(72px,13vw,190px)] font-bold leading-[0.85] ${outline}`}>10+</T>
          <T className="pb-2 font-display text-[clamp(18px,2.2vw,26px)] font-semibold !text-white">Years of Experience</T>
        </div>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {p.stats.map((s) => (
            <div key={s.label} className="bg-brand-deep p-6 md:p-8">
              <dd className="font-display text-[clamp(34px,4.2vw,58px)] font-bold leading-none text-abgold">{s.value}</dd>
              <dt className="mt-3 text-[14px] uppercase tracking-[0.12em] text-white/70">{s.label}</dt>
            </div>
          ))}
        </dl>

        <div className="prose-ab mt-10 grid gap-x-10 text-[15px] text-white/80 md:grid-cols-3">
          {p.paragraphs.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
