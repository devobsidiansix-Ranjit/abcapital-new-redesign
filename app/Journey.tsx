"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  {
    step: "01",
    title: "Trade Licence",
    time: "3–7 working days",
    what: "We reserve your trade name, select the right DED or Free Zone activities, and issue your UAE company licence.",
    need: "Passport copy, 3 name options, and business activity.",
    path: "M40 80 L200 80 L200 220 L40 220 Z M75 120 L165 120 M75 155 L140 155 M75 190 L120 190",
  },
  {
    step: "02",
    title: "Residence Visa",
    time: "5–10 working days",
    what: "Entry permit, medical fitness test, biometrics, and Emirates ID—handled end-to-end by our in-house PRO team.",
    need: "Passport, digital photo, and 1 medical visit in Dubai.",
    path: "M30 95 Q30 70 55 70 L185 70 Q210 70 210 95 L210 185 Q210 210 185 210 L55 210 Q30 210 30 185 Z M75 130 A20 20 0 1 0 75 129 Z M120 120 L180 120 M120 150 L170 150",
  },
  {
    step: "03",
    title: "Corporate Bank Account",
    time: "2–4 weeks",
    what: "We prepare your KYC pack, business plan, and source-of-funds dossier to match you with UAE banks like Wio, Mashreq, or Emirates NBD.",
    need: "6 months personal bank statements and proof of address.",
    path: "M25 100 L215 100 L215 200 L25 200 Z M25 130 L215 130 M55 170 L105 170",
  },
  {
    step: "04",
    title: "Bookkeeping & Accounting",
    time: "Monthly",
    what: "Clean monthly ledgers, expense tracking, and financial statements aligned with UAE IFRS standards.",
    need: "Invoices, receipts, and bank feeds.",
    path: "M45 60 L195 60 L195 220 L45 220 Z M45 100 L195 100 M95 100 L95 220 M145 100 L145 220 M45 140 L195 140 M45 180 L195 180",
  },
  {
    step: "05",
    title: "Corporate Tax & VAT",
    time: "FTA Registered",
    what: "As an FTA-approved tax agency, we handle Corporate Tax registration, VAT filings, and Tax Residency Certificates.",
    need: "Trade licence and annual financial summary.",
    path: "M120 55 L190 85 L190 150 Q190 200 120 225 Q50 200 50 150 L50 85 Z M90 140 L112 162 L155 115",
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2400",
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              steps.length - 1,
              Math.floor(self.progress * steps.length)
            );
            setActive(idx);
          },
        });
        return () => trigger.kill();
      }
    );

    return () => media.revert();
  }, []);

  const current = steps[active];

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="min-h-screen px-[6vw] py-20 bg-[radial-gradient(circle_at_76%_50%,#07575b,#052e30_55%)] text-white flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#76dcca] mb-4">
            <span className="w-7 h-[2px] bg-[#76dcca] inline-block" />
            The 5-step journey
          </div>
          <h2 className="text-[clamp(2.4rem,4.4vw,4.5rem)] font-semibold leading-[0.98] mb-8">
            From idea to
            <br />
            open company.
          </h2>

          {/* Step tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {steps.map((s, i) => (
              <button
                key={s.step}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-full border transition-all cursor-pointer ${
                  active === i
                    ? "bg-[#76dcca] text-ink border-[#76dcca]"
                    : "border-white/20 text-white/65 hover:text-white hover:border-white/50"
                }`}
              >
                {s.step} · {s.title}
              </button>
            ))}
          </div>

          {/* Active step details */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 className="text-2xl md:text-3xl font-semibold text-white">
                {current.title}
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#76dcca]/15 text-[#76dcca]">
                {current.time}
              </span>
            </div>
            <p className="text-white/80 text-base leading-relaxed mb-5">
              {current.what}
            </p>
            <div className="text-sm text-[#80dcca] border-t border-white/10 pt-4">
              <strong className="font-semibold text-white">
                What you provide:{" "}
              </strong>
              {current.need}
            </div>
          </div>
        </div>

        {/* Morphing SVG Object */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-[360px] aspect-square rounded-3xl bg-white/5 border border-white/10 p-10 flex items-center justify-center shadow-2xl">
            <svg
              viewBox="0 0 240 280"
              className="w-full h-full fill-none stroke-[#6adbc4] stroke-[8] [stroke-linecap:round] [stroke-linejoin:round] transition-all duration-500"
              aria-hidden="true"
            >
              <path d={current.path} />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
