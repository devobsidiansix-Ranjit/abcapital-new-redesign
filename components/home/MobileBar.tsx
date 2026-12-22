import Link from "next/link";
import { WHATSAPP_LINK } from "@/content/site";

/** Phones only: a fixed bottom bar with the two main actions. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-rule bg-char p-2 pb-[max(8px,env(safe-area-inset-bottom))] md:hidden">
      <Link href="#contact" className="b-copper !min-h-[52px] !px-3 !text-[15px]">
        Price my setup
      </Link>
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener" className="b-ghost !min-h-[52px] !px-3 !text-[15px] text-white">
        WhatsApp
      </a>
    </div>
  );
}
