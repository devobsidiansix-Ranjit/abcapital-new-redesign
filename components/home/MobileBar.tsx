import { WHATSAPP_LINK } from "@/content/site";
import { Button } from "./Button";

/** Phones only: a fixed bottom bar with the two main actions. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-silver bg-white/95 p-2 pb-[max(8px,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <Button href="#contact" variant="primary" className="px-3 text-[15px]">
        Price my setup
      </Button>
      <Button href={WHATSAPP_LINK} external variant="ghost" className="px-3 text-[15px] text-char">
        WhatsApp
      </Button>
    </div>
  );
}
