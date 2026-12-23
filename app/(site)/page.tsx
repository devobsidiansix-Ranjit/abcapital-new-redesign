import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { homeSeo } from "@/content/pages/home";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { CostScene } from "@/components/home/CostScene";
import { Jurisdictions } from "@/components/home/Jurisdictions";
import { Services } from "@/components/home/Services";
import { Packages } from "@/components/home/Packages";
import { Process } from "@/components/home/Process";
import { Proof } from "@/components/home/Proof";
import { About } from "@/components/home/About";
import { Cases } from "@/components/home/Cases";
import { Tools } from "@/components/home/Tools";
import { Blog } from "@/components/home/Blog";
import { Calculator } from "@/components/home/Calculator";
import { Stories } from "@/components/home/Stories";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/home/Footer";
import { MobileBar } from "@/components/home/MobileBar";
import { LogoMarquee, BankStrip } from "@/components/home/LogoMarquee";
import { PricingPromise } from "@/components/home/PricingPromise";
import { Statement } from "@/components/home/Statement";
import { ScrollFX } from "@/components/home/ScrollFX";
import { Videos } from "@/components/home/Videos";
import { Reviews } from "@/components/home/Reviews";
import { Extras } from "@/components/home/Extras";
import { Faq } from "@/components/home/Faq";
import { bankLogos, clientLogos, partnerLogos } from "@/components/home/data";

export const metadata: Metadata = buildMetadata(homeSeo);

/** Home page: white and teal gradient redesign, with content compressed from /original. */
export default function Page() {
  return (
    <div className="abh">
      <JsonLd blocks={homeSeo.jsonLd} />
      <a href="#hero-title" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-copper focus:px-4 focus:py-3 focus:text-cocoa">
        Skip to content
      </a>
      <Header />
      <Hero />
      <LogoMarquee clients={clientLogos} partners={partnerLogos} />
      <CostScene />
      <PricingPromise />
      <Jurisdictions />
      <Statement />
      <Services />
      <BankStrip banks={bankLogos} />
      <Packages />
      <Extras />
      <Process />
      <Proof />
      <About />
      <Cases />
      <Videos />
      <Stories />
      <Reviews />
      <Calculator />
      <Tools />
      <Blog />
      <Faq />
      <Contact />
      <Footer />
      <MobileBar />
      <ScrollFX />
    </div>
  );
}
