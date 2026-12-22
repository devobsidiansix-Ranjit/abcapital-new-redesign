import Motion, { InfinityMark } from "./Motion";
import Builder from "./Builder";
import Journey from "./Journey";
import Explore from "./Explore";

const whatsapp = "https://wa.me/971585619500";

const clientLogos = [
  "IFZA Dubai",
  "RAKEZ",
  "Meydan Free Zone",
  "SHAMS",
  "Dubai DED",
  "Emirates NBD",
  "Wio Business",
  "Mashreq NeoBiz",
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      className={`inline-flex items-center gap-2.5 font-extrabold tracking-tight text-lg md:text-xl transition-opacity hover:opacity-80 ${
        light ? "text-white" : "text-teal"
      }`}
      href="#home"
    >
      <svg width="46" height="34" viewBox="0 0 60 40" aria-hidden="true">
        <path
          stroke="currentColor"
          strokeWidth="6"
          fill="none"
          d="M30 20C-4 -25 -4 65 30 20S64 65 30 20Z"
        />
      </svg>
      <span className="leading-none">
        AB CAPITAL
        <small className="block text-[9px] tracking-[0.35em] font-semibold mt-1 opacity-80">
          SERVICES
        </small>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main id="home" className="relative">
      <div className="scroll-progress" aria-hidden="true" />

      {/* Top Utility Bar */}
      <div className="bg-teal text-white text-xs px-[6vw] py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-bold tracking-wide bg-white/15 px-2.5 py-1 rounded">
            FTA APPROVED TAX AGENCY · TAN 30008239
          </span>
          <a href="tel:+971585619500" className="hover:text-[#76dcca] transition-colors">
            +971 58 561 9500
          </a>
          <a href="mailto:info@abcapital.ae" className="hover:text-[#76dcca] transition-colors">
            info@abcapital.ae
          </a>
        </div>
        <a href="#cost" className="font-semibold text-gold hover:underline">
          Business Setup Cost Calculator ↗
        </a>
      </div>

      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#f6faf9]/85 border-b border-teal/10 px-[6vw] h-20 md:h-24 flex items-center justify-between">
        <Brand />
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[15px] font-medium text-ink/80"
        >
          <a href="#cost" className="hover:text-teal transition-colors">
            Cost calculator
          </a>
          <a href="#journey" className="hover:text-teal transition-colors">
            How it works
          </a>
          <a href="#compare" className="hover:text-teal transition-colors">
            Setup options
          </a>
          <a href="#faq" className="hover:text-teal transition-colors">
            FAQs
          </a>
        </nav>
        <a
          className="inline-flex items-center gap-3 rounded-full bg-teal text-white px-5 py-3 text-sm font-semibold hover:bg-ink transition-all hover:-translate-y-0.5 shadow-sm"
          href="https://abcapital.ae/book-a-call/"
        >
          Book a call <span aria-hidden="true">↗</span>
        </a>
      </header>

      {/* 1. Hero */}
      <section className="hero relative min-h-[calc(100svh-6rem)] px-[6vw] py-12 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-10 bg-[radial-gradient(ellipse_at_78%_52%,#cdebe5_0%,transparent_55%)] overflow-hidden">
        <div className="intro relative z-10 w-full lg:w-[54%]">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-teal mb-6">
            <span className="w-7 h-[2px] bg-teal inline-block" />
            AB Capital Services FZC · Dubai, UAE
          </div>
          <h1 className="text-[clamp(3.0rem,6.2vw,6.4rem)] font-semibold leading-[0.95] text-ink mb-6">
            Business Setup
            <br />
            in Dubai, UAE.
            <br />
            <em className="not-italic text-teal">
              Every fee in
              <br />
              the open.
            </em>
          </h1>
          <p className="text-lg md:text-xl text-ink/75 max-w-[46ch] leading-relaxed mb-9">
            100% foreign ownership, 3–7 day licence issuance, corporate banking,
            and FTA-approved tax &amp; accounting—with government fees and AB
            Capital fees shown separately.
          </p>
          <div className="actions flex flex-wrap items-center gap-6">
            <a
              className="inline-flex items-center gap-4 rounded-full bg-gold text-ink px-7 py-4 text-[15px] font-bold shadow-[0_10px_30px_rgba(242,175,41,0.3)] hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(242,175,41,0.4)] transition-all"
              href="#cost"
            >
              Calculate my setup cost <span aria-hidden="true">↗</span>
            </a>
            <a
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink/80 hover:text-teal transition-colors"
              href={whatsapp}
            >
              WhatsApp an advisor <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="relative w-full lg:w-[46%] aspect-[6.7/5.1] max-w-[640px] pointer-events-none">
          <Motion />
        </div>
      </section>

      {/* 2. Proof Strip */}
      <section
        className="bg-pale/90 border-y border-teal/10 px-[6vw] py-5 text-teal"
        aria-label="Credentials and milestones"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm md:text-[15px] font-medium">
          <span className="inline-flex items-center gap-2 font-bold text-ink">
            <span className="text-teal">◈</span> FTA approved tax agency
          </span>
          <span>
            <b data-count="1439" className="text-ink font-bold">
              1439
            </b>
            + companies formed
          </span>
          <span>
            <b data-count="980" className="text-ink font-bold">
              980
            </b>
            + accounts opened
          </span>
          <span>
            <b data-count="70" className="text-ink font-bold">
              70
            </b>
            + nationalities served
          </span>
          <span>
            <b data-count="596" className="text-ink font-bold">
              596
            </b>{" "}
            published prices
          </span>
          <a
            href="https://abcapital.ae/"
            className="font-bold text-teal hover:text-ink transition-colors"
          >
            Price match guarantee ↗
          </a>
        </div>

        <div className="marquee-wrap mt-4 pt-3 border-t border-teal/10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="animate-marquee flex gap-10 w-max">
            {[...clientLogos, ...clientLogos].map((name, i) => (
              <span
                key={i}
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal/70 whitespace-nowrap"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Live Cost Builder */}
      <Builder />

      {/* 4. Ribbon Journey */}
      <Journey />

      {/* 5-8. Setup Comparison, UAE Map, Client Stories, People & FAQ */}
      <Explore />

      {/* 9. Final Call */}
      <footer className="closing relative min-h-[85svh] bg-[#003f41] text-white px-[6vw] py-24 pb-36 flex flex-col justify-center overflow-hidden">
        <div className="mark-wrap pointer-events-none lg:absolute lg:right-[4%] lg:w-[40%] w-[72%] mx-auto mb-12 lg:mb-0 opacity-80">
          <InfinityMark />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#76dcca] mb-6">
            <span className="w-7 h-[2px] bg-[#76dcca] inline-block" />
            Speak with an advisor
          </div>
          <h2 className="text-[clamp(3.2rem,7.5vw,7rem)] font-semibold leading-[0.95] mb-10">
            Ready when
            <br />
            you are.
          </h2>
          <div className="flex flex-wrap items-center gap-6">
            <a
              className="inline-flex items-center gap-4 rounded-full bg-gold text-ink px-7 py-4 text-[15px] font-bold hover:-translate-y-1 transition-all shadow-lg"
              href="https://abcapital.ae/book-a-call/"
            >
              Book a call <span aria-hidden="true">↗</span>
            </a>
            <a
              className="text-[15px] font-semibold text-white/85 hover:text-[#76dcca] transition-colors"
              href={whatsapp}
            >
              WhatsApp us ↗
            </a>
            <a
              className="text-[15px] font-semibold text-white/85 hover:text-[#76dcca] transition-colors"
              href="#cost"
            >
              Continue estimate ↑
            </a>
          </div>
        </div>

        <div className="absolute inset-x-[6vw] bottom-8 border-t border-white/20 pt-6 flex flex-wrap items-center justify-between gap-4">
          <Brand light />
          <a
            href="mailto:info@abcapital.ae"
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            info@abcapital.ae
          </a>
        </div>
      </footer>
    </main>
  );
}
