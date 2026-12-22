import { asset } from "@/lib/asset";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { WHATSAPP_LINK, contact, footer, logos, reviews, socials } from "@/content/site";

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-abgold" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="star" className={className} />
      ))}
    </span>
  );
}

/** Small multicolour "G" so each card shows where the review comes from. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

type Review = { name: string; text: string };

function ReviewCard({ r, hidden = false, fill = false }: { r: Review; hidden?: boolean; fill?: boolean }) {
  const initial = (r.name.match(/[a-z]/i)?.[0] ?? "A").toUpperCase();
  return (
    <figure
      aria-hidden={hidden || undefined}
      className={`group relative flex shrink-0 flex-col overflow-hidden rounded-[24px] border ${fill ? "h-full" : ""} border-slate-200/70 bg-white p-6 shadow-[0_14px_40px_-18px_rgb(1_57_58/0.25)] transition-[translate,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_50px_-20px_rgb(1_57_58/0.4)]`}
    >
      <span aria-hidden className="pointer-events-none absolute bottom-2 right-5 h-[52px] select-none overflow-hidden font-display text-[96px] font-bold leading-[0.9] text-brand/[0.08] transition-colors duration-500 group-hover:text-abgold/30">
        &rdquo;
      </span>
      <div className="relative flex items-center justify-between">
        <Stars />
        <GoogleMark />
      </div>
      <blockquote className="relative mt-4 pb-5 text-[15px] leading-relaxed text-slate-700">{r.text}</blockquote>
      <figcaption className="relative mt-auto flex items-center gap-3 border-t border-slate-100 pt-4">
        <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-deep font-display text-[15px] font-bold text-white">
          {initial}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-display text-[14.5px] font-semibold capitalize text-brand-deep">{r.name}</span>
          <span className="block text-[12px] text-slate-500">Google review</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** One drifting column: its reviews repeated into a tall unit, rendered twice for a seamless loop. */
function ReviewColumn({ items, reverse, duration }: { items: Review[]; reverse?: boolean; duration: string }) {
  const unit = [...items, ...items];
  return (
    <div className={`ab-review-col flex flex-col gap-5 ${reverse ? "is-reverse" : ""}`} style={{ ["--ab-dur" as string]: duration }}>
      {[0, 1].map((copy) =>
        unit.map((r, i) => <ReviewCard key={`${copy}-${i}`} r={r} hidden={copy === 1 || i >= items.length} />),
      )}
    </div>
  );
}

export function Footer() {
  const colA = reviews.filter((_, i) => i % 2 === 0);
  const colB = reviews.filter((_, i) => i % 2 === 1);
  return (
    <footer>
      {/* Google reviews (server-rendered so crawlers read them) */}
      <section data-section-label="Reviews" className="relative isolate overflow-hidden bg-mist py-16 md:py-24 lg:py-28" aria-labelledby="reviews-title">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-10 -z-10 h-[420px] w-[420px] rounded-full ab-glow text-brand/10" />
        <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[360px] w-[360px] rounded-full ab-glow text-abgold/15" />

        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Header */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 font-display text-[12px] font-medium uppercase tracking-[0.3em] text-brand">
              <span className="h-px w-10 bg-abgold" /> Reviews
            </p>
            <h2 id="reviews-title" className="mt-5 text-[clamp(32px,4.6vw,58px)] font-bold leading-[1.02] tracking-[-0.02em] !text-brand-deep">
              Our customer{" "}
              <span className="bg-gradient-to-r from-brand via-[#0f9a8f] to-abgold bg-clip-text pr-2 italic text-transparent">reviews</span>
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-slate-600">
              What founders say about setting up their business, bank accounts and visas with AB Capital, in their own words on Google.
            </p>

            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_14px_40px_-20px_rgb(1_57_58/0.3)]">
              <GoogleMark />
              <span>
                <Stars className="h-[18px] w-[18px]" />
                <span className="mt-1 block text-[12.5px] text-slate-500">
                  <span className="font-semibold text-brand-deep">{String(reviews.length).padStart(2, "0")}</span> reviews from Google
                </span>
              </span>
            </div>
          </div>

          {/* Desktop: two drifting columns */}
          <div className="ab-review-wall relative hidden h-[620px] grid-cols-2 gap-5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] lg:col-span-7 lg:grid">
            <ReviewColumn items={colA} duration="46s" />
            <ReviewColumn items={colB} duration="38s" reverse />
          </div>

          {/* Mobile / tablet: swipeable row */}
          <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
            {reviews.map((r) => (
              <li key={r.name} className="w-[84%] shrink-0 snap-start sm:w-[46%]">
                <ReviewCard r={r} fill />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Corporate tax reminder: feature card straddling the light reviews and the dark footer */}
      <section data-section-label="Corporate tax" className="bg-[linear-gradient(to_bottom,var(--color-mist)_50%,#03201f_50%)] px-0">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-brand via-brand-dark to-brand-deep p-7 text-white shadow-[0_40px_80px_-30px_rgb(1_57_58/0.7)] sm:p-10 lg:p-14">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full ab-glow text-[#6ff3e4]/20" />
            <div aria-hidden className="pointer-events-none absolute -bottom-28 left-10 -z-10 h-72 w-72 rounded-full ab-glow text-abgold/15" />
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_right,black_20%,transparent_70%)]" />

            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="flex items-center gap-3 font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-[#6ff3e4]">
                  <span className="h-px w-8 bg-abgold" /> After incorporation
                </p>
                <h4 className="mt-4 text-[clamp(26px,3.4vw,44px)] font-bold leading-[1.08] tracking-[-0.02em] !text-white">Register for Corporate Tax</h4>
                <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/80">
                  After company registration, it is mandatory to register for corporate tax within 90 days of company incorporation to avoid penalties.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href="/wp-content/uploads/2025/06/CT-Tax-guide-2025.pdf"
                    className="group inline-flex items-center justify-between gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-[13.5px] font-semibold uppercase tracking-[0.08em] text-brand-deep transition-colors hover:bg-abgold"
                  >
                    See tax guide
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-deep text-white">
                      <Icon name="download" className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" />
                    </span>
                  </a>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener"
                    className="group inline-flex items-center justify-between gap-4 rounded-full border border-white/30 py-2 pl-6 pr-2 text-[13.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    Quickly enquire on WhatsApp
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-whatsapp text-white">
                      <Icon name="whatsapp" className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </div>
              <div aria-hidden className="hidden select-none text-right lg:col-span-4 lg:block">
                <span className="block font-display text-[150px] font-bold leading-[0.85] tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_rgb(111_243_228/0.55)]">90</span>
                <span className="mt-2 block font-display text-[13px] font-semibold uppercase tracking-[0.4em] text-white/60">Days to register</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main footer */}
      <section data-section-label="Contact details" className="relative isolate overflow-hidden bg-[#03201f] pb-28 pt-16 text-white md:pb-10 md:pt-24">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full ab-glow text-[#6ff3e4]/[0.07]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />

        <div className="container-x">
          {/* Brand row */}
          <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex rounded-2xl bg-white px-4 py-2 shadow-lg">
                <img src={asset(logos.main.src)} alt={logos.main.alt} width={logos.main.width} height={logos.main.height} loading="lazy" className="h-[54px] w-auto" />
              </span>
              <p className="mt-7 max-w-3xl text-[clamp(20px,2.4vw,30px)] font-semibold leading-snug tracking-[-0.01em] text-white">{footer.tagline}</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">Follow us</p>
              <ul className="mt-4 flex gap-2.5 lg:justify-end">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener"
                      aria-label={s.name}
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-all duration-300 hover:-translate-y-1 hover:border-abgold hover:bg-abgold hover:text-brand-deep"
                    >
                      <Icon name={s.icon} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Columns */}
          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <h4 className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] !text-[#6ff3e4]">Company</h4>
              <ul className="mt-5 grid grid-cols-2 gap-1 sm:grid-cols-1">
                {footer.company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group inline-flex items-center gap-0 py-1 text-[15px] transition-[gap] duration-300 hover:gap-2 text-white/75 transition-colors hover:text-white">
                      <span aria-hidden className="h-px w-0 bg-abgold transition-all duration-300 group-hover:w-4" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] !text-[#6ff3e4]">Contact</h4>
              <ul className="mt-5 grid gap-3">
                {footer.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="group flex items-center gap-3 text-[16px] font-medium text-white transition-colors hover:text-abgold">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[#6ff3e4] transition-colors group-hover:bg-abgold group-hover:text-brand-deep">
                        <Icon name="phone" className="h-3.5 w-3.5" />
                      </span>
                      {p.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${contact.email}`} className="group flex items-center gap-3 text-[16px] font-medium text-white transition-colors hover:text-abgold">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[#6ff3e4] transition-colors group-hover:bg-abgold group-hover:text-brand-deep">
                      <Icon name="mail" className="h-3.5 w-3.5" />
                    </span>
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-5">
              <h4 className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] !text-[#6ff3e4]">Address</h4>
              <a
                href={footer.mapLink}
                target="_blank"
                rel="noopener"
                className="group mt-5 block rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span className="flex gap-3">
                  <Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-abgold" />
                  <span className="text-[16px] leading-relaxed text-white/90">{footer.address}</span>
                </span>
                <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.15em] text-[#6ff3e4]">
                  Get directions
                  <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <p
          aria-hidden
          className="pointer-events-none select-none overflow-hidden whitespace-nowrap text-center font-display text-[clamp(64px,17vw,250px)] font-bold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(111_243_228/0.25)] py-[0.06em]"
        >
          AB Capital
        </p>

        {/* Bottom bar + legal */}
        <div className="container-x mt-8">
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-white/60">{footer.copyright}</p>
            <a href="#" className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white">
              Back to top
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-abgold group-hover:bg-abgold group-hover:text-brand-deep">
                <Icon name="arrow" className="h-4 w-4 -rotate-90" />
              </span>
            </a>
          </div>
          <p className="mt-6 text-[12px] leading-relaxed text-white/45">
            {footer.disclaimer} {footer.license}{" "}
            {footer.sisterSites.map((s, i) => (
              <span key={s.href}>
                <a href={s.href} target="_blank" rel="noopener" className="text-white/70 underline decoration-white/30 underline-offset-2 hover:text-white">
                  {s.label}
                </a>
                {i === 0 ? " & " : " "}
              </span>
            ))}
            Providing Low-Cost Business Setup in Dubai
          </p>
        </div>
      </section>
    </footer>
  );
}
