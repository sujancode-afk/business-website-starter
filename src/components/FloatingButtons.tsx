import { Instagram } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { WhatsAppIcon } from "./Icons";
import { INSTAGRAM_URL, whatsappLink } from "@/content/site";

// Floating WhatsApp and Instagram buttons, shown on every page (bottom-right)
export function FloatingButtons() {
  const { lang, t } = useLanguage();
  const circle =
    "flex size-12 sm:size-13 items-center justify-center rounded-full shadow-lg ring-2 ring-card transition duration-200 hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring outline-hidden";
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatInstagram}
        title={t.floatInstagram}
        className={`${circle} bg-instagram text-instagram-foreground`}
      >
        <Instagram className="size-6" />
      </a>
      <a
        href={whatsappLink(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatWhatsapp}
        title={t.floatWhatsapp}
        className={`${circle} bg-whatsapp text-whatsapp-foreground`}
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
