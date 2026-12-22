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
import { Guides } from "@/components/home/Guides";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/home/Footer";
import { MobileBar } from "@/components/home/MobileBar";

export const metadata: Metadata = buildMetadata(homeSeo);

/** Home page: charcoal and copper redesign (see the redesign research brief). */
export default function Page() {
  return (
    <div className="abh">
      <JsonLd blocks={homeSeo.jsonLd} />
      <a href="#hero-title" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-copper focus:px-4 focus:py-3 focus:text-cocoa">
        Skip to content
      </a>
      <Header />
      <Hero />
      <CostScene />
      <Jurisdictions />
      <Services />
      <Packages />
      <Process />
      <Proof />
      <About />
      <Cases />
      <Tools />
      <Guides />
      <Contact />
      <Footer />
      <MobileBar />
    </div>
  );
}
