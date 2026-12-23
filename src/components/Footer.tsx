import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { navLinks } from "./navLinks";
import { WhatsAppIcon } from "./Icons";
import {
  ADDRESS_EN, ADDRESS_KN, ALTERNATE_PHONE, ALTERNATE_PHONE_DISPLAY, EMAIL, INSTAGRAM_URL,
  WHATSAPP_DISPLAY, whatsappLink,
} from "@/content/site";

export function Footer() {
  const { lang, t } = useLanguage();
  const row = "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 hover:text-gold";
  return (
    <footer className="bg-temple text-primary-foreground">
      <div className="temple-scallop" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <img src="/images/temple-logo.jpg" alt="" width={64} height={64} loading="lazy" className="size-16 rounded-full border-2 border-gold object-cover" />
          <p className="mt-4 font-display text-lg leading-snug font-semibold">{t.templeName}</p>
          <p className="mt-3 text-sm text-primary-foreground/80">{t.footerAbout}</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gold">{t.footerLinks}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-block py-1.5 text-primary-foreground/85 hover:text-gold">
                  {t[link.label]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gold">{t.footerContact}</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
            <li>
              <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className={row}>
                <WhatsAppIcon className="mt-1 size-4 shrink-0" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${ALTERNATE_PHONE}`} className={row}>
                <Phone className="mt-1 size-4 shrink-0" />
                <span>{ALTERNATE_PHONE_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={row}>
                <Instagram className="mt-1 size-4 shrink-0" />
                <span>{t.btnInstagram}</span>
              </a>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
              <Mail className="mt-1 size-4 shrink-0" />
              <span className="break-words">{EMAIL}</span>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
              <MapPin className="mt-1 size-4 shrink-0" />
              <span>{lang === "kn" ? ADDRESS_KN : ADDRESS_EN}</span>
            </li>
          </ul>
        </div>
      </div>
      {/* Extra space on the right so the floating buttons never cover the text */}
      <div className="border-t border-gold/25 px-4 py-5 pr-20 text-center text-xs text-primary-foreground/75 sm:pr-4">
        © {new Date().getFullYear()} {t.templeName}. {t.footerRights}
      </div>
    </footer>
  );
}
