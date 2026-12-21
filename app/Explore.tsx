"use client";
import { useState } from "react";

const setupOptions = [
  {
    name: "Free Zone",
    price: "From AED 12,900",
    ownership: "100% foreign ownership",
    visas: "0 to 6+ residence visas",
    timeline: "3–7 working days",
    bestFor:
      "Consultants, e-commerce, SaaS, and international service providers.",
  },
  {
    name: "Mainland (DED)",
    price: "From AED 19,990",
    ownership: "100% foreign ownership (most activities)",
    visas: "Unlimited (office-linked)",
    timeline: "7–14 working days",
    bestFor:
      "Trading across the UAE local market, retail, restaurants, and government contracts.",
  },
  {
    name: "Offshore",
    price: "From AED 7,800",
    ownership: "100% foreign ownership",
    visas: "0 residence visas",
    timeline: "3–5 working days",
    bestFor:
      "Asset protection, holding companies, and international trade outside the UAE.",
  },
];

const uaeZones = [
  {
    name: "Ajman Nu Venture",
    price: "AED 3,555",
    note: "Zero visas · Lowest entry cost for regional registration",
    cx: 260,
    cy: 95,
  },
  {
    name: "RAKEZ Free Zone",
    price: "AED 12,010",
    note: "Includes 1 visa allocation · Ideal for trading & industrial",
    cx: 295,
    cy: 55,
  },
  {
    name: "SHAMS (Sharjah)",
    price: "AED 12,900",
    note: "Media, creative & consultancy · Fast digital issuance",
    cx: 245,
    cy: 120,
  },
  {
    name: "IFZA Dubai",
    price: "AED 12,900",
    note: "Dubai's most popular free zone · Flexible multi-activity",
    cx: 215,
    cy: 145,
  },
  {
    name: "Meydan Free Zone",
    price: "AED 12,900",
    note: "Prime Dubai address · Smooth digital banking onboarding",
    cx: 195,
    cy: 165,
  },
  {
    name: "Dubai Mainland",
    price: "AED 19,990",
    note: "Includes 1 visa · Direct access to the entire UAE market",
    cx: 175,
    cy: 150,
  },
];

const stories = [
  {
    tag: "International Trade",
    title: "Petrochemical Trader — Banking & Structure",
    problem:
      "Needed a compliant UAE trading entity with multi-currency corporate banking.",
    action:
      "Structured a Dubai Mainland DED licence with full source-of-funds KYC pack.",
    result:
      "Licence issued in 8 days and corporate bank account approved on first submission.",
  },
  {
    tag: "Tech & SaaS",
    title: "Entrepreneur — Remote-First Free Zone Setup",
    problem:
      "Wanted 100% ownership, residency visa, and zero physical office overhead.",
    action:
      "Registered an IFZA Free Zone entity with 1 investor visa and Wio Business.",
    result:
      "Saved over AED 14,000 in annual rent and launched operations in 5 days.",
  },
  {
    tag: "FTA Tax Compliance",
    title: "SME — Corporate Tax & VAT Restructuring",
    problem:
      "Uncertain about UAE 9% Corporate Tax thresholds and Small Business Relief.",
    action:
      "Our FTA-approved tax agents audited ledgers and filed timely registrations.",
    result:
      "100% FTA compliance achieved with zero penalties and optimized tax relief.",
  },
];

const team = [
  {
    name: "Garima",
    role: "Senior Corporate Advisor",
    bio: "Specializes in Dubai Mainland & Free Zone structuring with transparent fee breakdowns.",
  },
  {
    name: "Noor",
    role: "Client Success & PRO Lead",
    bio: "Handles residence visas, Emirates ID, and corporate bank account onboarding.",
  },
  {
    name: "FTA Tax Desk",
    role: "Approved Tax Agents",
    bio: "Manages UAE Corporate Tax, VAT filings, and Tax Residency Certificates.",
  },
];

const faqs = [
  {
    q: "Are government fees and AB Capital fees shown separately?",
    a: "Yes. Every quote separates official UAE government/authority fees from AB Capital's service fee so you know exactly where every dirham goes.",
  },
  {
    q: "How long does it take to get a Dubai trade licence?",
    a: "Free Zone licences typically take 3 to 7 working days. Dubai Mainland (DED) licences take 7 to 14 working days depending on activity approvals.",
  },
  {
    q: "Can I get 100% foreign ownership in Dubai Mainland?",
    a: "Yes. Under UAE commercial company law, 100% foreign ownership is available for most commercial and consultancy activities.",
  },
  {
    q: "Do you help with UAE corporate bank account opening?",
    a: "Yes. We prepare your KYC dossier, business plan, and compliance pack, and coordinate directly with UAE banks including Wio, Mashreq NeoBiz, and Emirates NBD.",
  },
  {
    q: "What is the cheapest way to start a UAE company?",
    a: "Our Ajman Nu Venture package starts from AED 3,555 (zero visas), while RAKEZ Free Zone with 1 visa starts from AED 12,010.",
  },
  {
    q: "Where is AB Capital Services located?",
    a: "Our office is at Al Tawhidi Building, Bank Street, Bur Dubai, UAE. You can also complete the entire setup remotely.",
  },
];

export default function Explore() {
  const [panel, setPanel] = useState(0);
  const [quizOpen, setQuizOpen] = useState(false);
  const [zoneIdx, setZoneIdx] = useState(3);
  const [storyIdx, setStoryIdx] = useState(0);

  const activeZone = uaeZones[zoneIdx];
  const activeStory = stories[storyIdx];

  return (
    <>
      {/* 5. Mainland, Free Zone or Offshore */}
      <section className="reveal-section px-[6vw] py-20 md:py-28" id="compare">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-teal mb-4">
              <span className="w-7 h-[2px] bg-teal inline-block" />
              Setup options
            </div>
            <h2 className="text-[clamp(2.4rem,4.5vw,4.6rem)] font-semibold leading-[0.98] text-ink">
              Mainland, Free Zone
              <br />
              or Offshore?
            </h2>
          </div>
          <button
            onClick={() => setQuizOpen(!quizOpen)}
            className="rounded-full border border-teal/40 px-5 py-3 text-sm font-semibold text-teal hover:bg-teal hover:text-white transition-all cursor-pointer"
          >
            {quizOpen ? "Close guide ×" : "Help me choose →"}
          </button>
        </div>

        {quizOpen && (
          <div className="mb-8 rounded-2xl bg-pale p-6 border border-teal/20 text-sm text-ink flex flex-wrap items-center justify-between gap-4">
            <span>
              <strong>Quick rule:</strong> Selling inside the UAE? Pick{" "}
              <b>Mainland</b>. Consulting or online globally? Pick{" "}
              <b>Free Zone</b>. Holding assets only? Pick <b>Offshore</b>.
            </span>
            <a
              href="#cost"
              className="font-bold text-teal underline underline-offset-4"
            >
              Calculate exact cost →
            </a>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-4">
          {setupOptions.map((opt, i) => {
            const active = panel === i;
            return (
              <button
                key={opt.name}
                aria-pressed={active}
                onClick={() => setPanel(i)}
                className={`text-left rounded-3xl p-7 md:p-9 transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[260px] ${
                  active
                    ? "lg:flex-[2] bg-teal text-white shadow-xl"
                    : "lg:flex-1 bg-pale text-ink hover:bg-pale/80"
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-widest ${
                      active ? "text-[#76dcca]" : "text-teal"
                    }`}
                  >
                    {opt.price}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-semibold mt-2 mb-4">
                    {opt.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      active ? "text-white/85" : "text-ink/75"
                    }`}
                  >
                    {opt.bestFor}
                  </p>
                </div>

                {active && (
                  <div className="mt-6 pt-5 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="block text-[#76dcca] uppercase tracking-wider mb-1">
                        Ownership
                      </span>
                      <strong className="font-semibold">{opt.ownership}</strong>
                    </div>
                    <div>
                      <span className="block text-[#76dcca] uppercase tracking-wider mb-1">
                        Visas
                      </span>
                      <strong className="font-semibold">{opt.visas}</strong>
                    </div>
                    <div>
                      <span className="block text-[#76dcca] uppercase tracking-wider mb-1">
                        Timeline
                      </span>
                      <strong className="font-semibold">{opt.timeline}</strong>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. Where you can set up (UAE Map) */}
      <section className="reveal-section bg-pale px-[6vw] py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        <div>
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-teal mb-4">
            <span className="w-7 h-[2px] bg-teal inline-block" />
            UAE Jurisdictions
          </div>
          <h2 className="text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold leading-[0.98] text-ink mb-6">
            Where you can
            <br />
            set up.
          </h2>
          <div className="flex flex-wrap gap-2.5 mb-8">
            {uaeZones.map((z, i) => (
              <button
                key={z.name}
                onClick={() => setZoneIdx(i)}
                aria-pressed={zoneIdx === i}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                  zoneIdx === i
                    ? "bg-ink text-white border-ink"
                    : "bg-white/70 text-ink border-teal/25 hover:border-teal"
                }`}
              >
                {z.name}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md border border-teal/10">
            <div className="text-xs font-bold uppercase tracking-widest text-teal mb-1">
              Starting package
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-bold text-ink">
                {activeZone.name}
              </h3>
              <span className="text-2xl font-extrabold text-teal">
                {activeZone.price}
              </span>
            </div>
            <p className="text-sm text-ink/75 mt-2">{activeZone.note}</p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <svg
            viewBox="0 0 360 260"
            className="w-full max-w-[460px] drop-shadow-sm"
            aria-label="Interactive UAE business setup map"
          >
            <path
              d="M35 190 L95 150 L175 135 L235 105 L295 45 L320 65 L285 135 L240 185 L140 215 L45 215 Z"
              fill="#01686a"
              fillOpacity="0.16"
              stroke="#01686a"
              strokeWidth="2.5"
            />
            {uaeZones.map((z, i) => {
              const selected = i === zoneIdx;
              return (
                <g
                  key={z.name}
                  onClick={() => setZoneIdx(i)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={z.cx}
                    cy={z.cy}
                    r={selected ? 12 : 7}
                    fill={selected ? "#f2af29" : "#01686a"}
                    className="transition-all duration-300"
                  />
                  {selected && (
                    <circle
                      cx={z.cx}
                      cy={z.cy}
                      r={20}
                      fill="none"
                      stroke="#f2af29"
                      strokeWidth="2"
                      strokeOpacity="0.5"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      {/* 7. Client Stories */}
      <section className="reveal-section bg-white px-[6vw] py-20 md:py-28 text-center">
        <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-teal mb-4">
          <span className="w-7 h-[2px] bg-teal inline-block" />
          Client stories
        </div>
        <h2 className="text-[clamp(2.4rem,4.4vw,4.5rem)] font-semibold leading-[0.98] text-ink mb-10">
          Real setups, real results.
        </h2>

        <div className="max-w-3xl mx-auto rounded-3xl bg-[#f6faf9] border border-teal/15 p-8 md:p-12 text-left shadow-sm">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal bg-pale px-3 py-1 rounded-full mb-4">
            {activeStory.tag}
          </span>
          <h3 className="text-2xl md:text-3xl font-semibold text-ink mb-6">
            {activeStory.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <strong className="block text-xs uppercase tracking-wider text-teal mb-1">
                Problem
              </strong>
              <p className="text-ink/80 leading-relaxed">
                {activeStory.problem}
              </p>
            </div>
            <div>
              <strong className="block text-xs uppercase tracking-wider text-teal mb-1">
                Action
              </strong>
              <p className="text-ink/80 leading-relaxed">
                {activeStory.action}
              </p>
            </div>
            <div>
              <strong className="block text-xs uppercase tracking-wider text-teal mb-1">
                Result
              </strong>
              <p className="text-ink font-semibold leading-relaxed">
                {activeStory.result}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() =>
              setStoryIdx((storyIdx - 1 + stories.length) % stories.length)
            }
            aria-label="Previous story"
            className="w-12 h-12 rounded-full border border-teal/30 text-xl font-bold text-ink hover:bg-teal hover:text-white transition-all cursor-pointer"
          >
            ←
          </button>
          <button
            onClick={() => setStoryIdx((storyIdx + 1) % stories.length)}
            aria-label="Next story"
            className="w-12 h-12 rounded-full border border-teal/30 text-xl font-bold text-ink hover:bg-teal hover:text-white transition-all cursor-pointer"
          >
            →
          </button>
        </div>
      </section>

      {/* 8. People & Answers */}
      <section
        className="reveal-section px-[6vw] py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-14 items-start"
        id="faq"
      >
        <div>
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-teal mb-4">
            <span className="w-7 h-[2px] bg-teal inline-block" />
            People & answers
          </div>
          <h2 className="text-[clamp(2.4rem,4.2vw,4.2rem)] font-semibold leading-[0.98] text-ink mb-6">
            Your Bur Dubai
            <br />
            advisory team.
          </h2>
          <p className="text-ink/75 text-base leading-relaxed mb-8 max-w-md">
            Based at Al Tawhidi Building, Bank Street, Bur Dubai. Direct
            WhatsApp and in-person support from day one.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-pale/70 p-5 border border-teal/15 hover:-translate-y-1 transition-transform"
              >
                <div className="w-11 h-11 rounded-full bg-teal text-white font-bold flex items-center justify-center text-lg mb-3">
                  {member.name[0]}
                </div>
                <h3 className="font-bold text-ink text-base">{member.name}</h3>
                <div className="text-xs font-semibold text-teal mb-2">
                  {member.role}
                </div>
                <p className="text-xs text-ink/75 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="divide-y divide-teal/20 border-y border-teal/20">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="list-none flex items-center justify-between gap-4 text-lg font-semibold text-ink cursor-pointer">
                <span>{item.q}</span>
                <span className="text-teal text-2xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-ink/75 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
