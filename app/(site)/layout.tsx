import type { Metadata } from "next";
import { SITE_URL } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="ab-site">
      <main id="main">{children}</main>
    </div>
  );
}
