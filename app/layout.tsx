import { Poppins, Roboto, Schibsted_Grotesk } from "next/font/google";
import "./style.css";
import SmoothScroll from "@/components/SmoothScroll";

const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

/** Home page redesign typeface (charcoal and copper system). */
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata = {
  title: "AB Capital Services | Business setup in Dubai",
  description:
    "Explore company formation, business banking and accounting services in the UAE with transparent government and service fees.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} ${schibsted.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
