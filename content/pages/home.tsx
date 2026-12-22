import type { PageSeo } from "@/lib/seo";

/* ================= SEO (identical to Rank Math output on 22 Nov 2026) ================= */

const description =
  "Fast & Affordable Company Formation in Dubai starting from AED 3555! Expert assistance for mainland and free zone & Offshore, fast licensing, low-cost PRO services, Business Bank";

export const homeSeo: PageSeo = {
  path: "/",
  title: "Low Cost Business Setup in Dubai, UAE by AB Capital Dubai",
  description,
  keywords:
    "Low Cost Business Setup in Dubai, low-cost business setup in dubai, AB Capital Services FZE, Affordable company formation in dubai, affordable company formation in the uae",
  ogType: "website",
  image: {
    url: "/wp-content/uploads/2026/09/AB_Capital_Social_Share_1200x630.jpg",
    width: 1200,
    height: 630,
    alt: "Low cost business setup in dubai by ab capital services",
    type: "image/jpeg",
  },
  modifiedTime: "2026-11-18T14:43:53+04:00",
  twitterLabels: [
    ["Written by", "AB Capital Services"],
    ["Time to read", "23 minutes"],
  ],
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Place",
          "@id": "https://abcapital.ae/#place",
          address: { "@type": "PostalAddress", streetAddress: "Office NO 404", addressLocality: "Al Tawhidi Building 1", addressRegion: "Dubai", addressCountry: "AE" },
        },
        {
          "@type": ["FinancialService", "Organization"],
          "@id": "https://abcapital.ae/#organization",
          name: "AB Capital Services FZE",
          url: "https://abcapital.ae",
          sameAs: ["https://www.facebook.com/ABCapitals/", "https://www.instagram.com/abcapital.ae/"],
          email: "info@abcapital.ae",
          address: { "@type": "PostalAddress", streetAddress: "Office NO 404", addressLocality: "Al Tawhidi Building 1", addressRegion: "Dubai", addressCountry: "AE" },
          logo: {
            "@type": "ImageObject",
            "@id": "https://abcapital.ae/#logo",
            url: "https://abcapital.ae/wp-content/uploads/2023/07/new-logo.webp",
            contentUrl: "https://abcapital.ae/wp-content/uploads/2023/07/new-logo.webp",
            caption: "AB Capital Services FZE",
            inLanguage: "en-US",
            width: "512",
            height: "218",
          },
          openingHours: ["Mo,Tu,We,Th,Fr,Sa,Su 09:00-17:00"],
          legalName: "AB Capital Services FZE",
          location: { "@id": "https://abcapital.ae/#place" },
          image: { "@id": "https://abcapital.ae/#logo" },
          telephone: "+971 52 365 5193",
        },
        {
          "@type": "WebSite",
          "@id": "https://abcapital.ae/#website",
          url: "https://abcapital.ae",
          name: "AB Capital Services FZE",
          alternateName: "AB Capital Services Dubai",
          publisher: { "@id": "https://abcapital.ae/#organization" },
          inLanguage: "en-US",
          potentialAction: { "@type": "SearchAction", target: "https://abcapital.ae/?s={search_term_string}", "query-input": "required name=search_term_string" },
        },
        {
          "@type": "ImageObject",
          "@id": "https://abcapital.ae/wp-content/uploads/2026/09/AB-captial-logos-11-scaled.png",
          url: "https://abcapital.ae/wp-content/uploads/2026/09/AB-captial-logos-11-scaled.png",
          width: "200",
          height: "200",
          inLanguage: "en-US",
        },
        {
          "@type": "WebPage",
          "@id": "https://abcapital.ae/#webpage",
          url: "https://abcapital.ae/",
          name: "Low Cost Business Setup in Dubai, UAE by AB Capital Dubai",
          datePublished: "2023-07-23T19:31:59+04:00",
          dateModified: "2026-11-18T14:43:53+04:00",
          about: { "@id": "https://abcapital.ae/#organization" },
          isPartOf: { "@id": "https://abcapital.ae/#website" },
          primaryImageOfPage: { "@id": "https://abcapital.ae/wp-content/uploads/2026/09/AB-captial-logos-11-scaled.png" },
          inLanguage: "en-US",
        },
        {
          "@type": "Service",
          name: "Low Cost Business Setup in Dubai, UAE by AB Capital Dubai",
          description: "Fast &amp; Affordable Company Formation in Dubai starting from AED 3555! Expert assistance for mainland and free zone &amp; Offshore, fast licensing, low-cost PRO services, Business Bank",
          serviceType: "Low Cost Business Setup in Dubai",
          offers: { "@type": "Offer", price: "12,500", priceCurrency: "AED", availability: "InStock" },
          image: { "@id": "https://abcapital.ae/wp-content/uploads/2026/09/AB-captial-logos-11-scaled.png" },
          "@id": "https://abcapital.ae/#schema-83439",
          mainEntityOfPage: { "@id": "https://abcapital.ae/#webpage" },
        },
      ],
    },
  ],
};
