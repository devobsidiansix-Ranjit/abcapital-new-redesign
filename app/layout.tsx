import { Poppins, Roboto } from "next/font/google";
import "./style.css";
import SmoothScroll from "@/components/SmoothScroll";

const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "AB Capital Services | Business setup in Dubai",
  description:
    "Explore company formation, business banking and accounting services in the UAE with transparent government and service fees.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
