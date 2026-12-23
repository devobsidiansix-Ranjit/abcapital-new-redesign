import Link from "next/link";
import { contact, footer, socials, WHATSAPP_LINK } from "@/content/site";
import { tools } from "./data";
import { FooterWordmark } from "./FooterWordmark";

const big = [
  { label: "Company setup", href: "/dubai/" },
  { label: "Tax and banking", href: "/taxation-compliance/" },
  { label: "Prices", href: "/business-setup-cost-in-dubai-mastersheet/" },
  { label: "Case studies", href: "/#cases" },
  { label: "About", href: "/about-us/" },
];

const company = [
  { label: "Guides", href: "/blog-page/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy policy", href: "/privacy-policy-2/" },
  { label: "Refund policy", href: "/refund-policy/" },
  { label: "Sitemap", href: "/sitemap_index.xml" },
];

const toolLinks = [tools.big, tools.tax, ...tools.small];

export function Footer() {
  return (
    <footer className="pb-28 pt-20 text-char md:pb-8 lg:pt-28" aria-label="Site footer">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="Footer" className="lg:col-span-7">
            <ul>
              {big.map((l) => (
                <li key={l.href} className="border-b border-silver first:border-t">
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between py-3 text-[clamp(32px,4.4vw,64px)] leading-[1.05] tracking-[-0.035em] transition-colors duration-150 hover:text-copper-deep"
                  >
                    {l.label}
                    <span aria-hidden className="text-[0.5em] text-silver transition-[color,transform] duration-150 group-hover:translate-x-1 group-hover:text-copper-deep">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:pl-8">
            <div>
              <h2 className="t-eyebrow text-ash">Tools</h2>
              <ul className="mt-4 grid gap-1">
                {toolLinks.map((t) => (
                  <li key={t.href + t.title}>
                    <Link href={t.href} className="inline-flex min-h-9 items-center text-[16px] text-char/80 transition-colors duration-150 hover:text-copper-deep">
                      {t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid content-start gap-10">
              <div>
                <h2 className="t-eyebrow text-ash">Company</h2>
                <ul className="mt-4 grid gap-1">
                  {company.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex min-h-9 items-center text-[16px] text-char/80 transition-colors duration-150 hover:text-copper-deep">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="t-eyebrow text-ash">Visit</h2>
                <a href={footer.mapLink} target="_blank" rel="noopener" className="mt-4 block text-[16px] leading-relaxed text-char/80 hover:text-copper-deep">
                  Office No 404, Al Tawhidi Building, Bank Street, Bur Dubai
                </a>
                <ul className="mt-4 grid gap-1 text-[16px]">
                  <li>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center hover:text-copper-deep">
                      WhatsApp {contact.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${contact.email}`} className="inline-flex min-h-9 items-center hover:text-copper-deep">
                      {contact.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>


        <div className="flex flex-col gap-6 border-t border-silver pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[14px] text-ash">{footer.copyright}</p>
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center rounded-[9px] border border-silver px-3 text-[14px] transition-colors duration-150 hover:border-copper hover:text-copper-deep"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 max-w-[110ch] text-[13px] leading-relaxed text-ash">
          {footer.disclaimer} {footer.license}{" "}
          {footer.sisterSites.map((s, i) => (
            <span key={s.href}>
              <a href={s.href} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-char">
                {s.label}
              </a>
              {i === 0 ? " & " : " "}
            </span>
          ))}
          Providing Low-Cost Business Setup in the UAE
        </p>

        <FooterWordmark />
      </div>
    </footer>
  );
}
