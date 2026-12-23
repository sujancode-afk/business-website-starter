import { Instagram, MapPin, Phone } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { WhatsAppIcon } from "./Icons";
import { ALTERNATE_PHONE, INSTAGRAM_URL, MAPS_URL, whatsappLink } from "@/content/site";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring outline-hidden";

// WhatsApp button. The greeting follows the selected language automatically.
export function WhatsAppButton({ label, topic, className = "" }: { label?: string; topic?: string; className?: string }) {
  const { lang, t } = useLanguage();
  return (
    <a
      href={whatsappLink(lang, topic)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-whatsapp text-whatsapp-foreground ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {label ?? t.btnWhatsapp}
    </a>
  );
}

export function InstagramButton({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-instagram text-instagram-foreground ${className}`}
    >
      <Instagram className="size-5 shrink-0" />
      {t.btnInstagram}
    </a>
  );
}

export function CallButton({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <a href={`tel:${ALTERNATE_PHONE}`} className={`${base} bg-primary text-primary-foreground ${className}`}>
      <Phone className="size-5 shrink-0" />
      {t.btnCall}
    </a>
  );
}

export function DirectionsButton({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <a
      href={MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-saffron-gold text-secondary-foreground ${className}`}
    >
      <MapPin className="size-5 shrink-0" />
      {t.btnDirections}
    </a>
  );
}
