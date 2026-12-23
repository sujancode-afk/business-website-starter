import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { navLinks } from "./navLinks";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/content/site";

// Language switcher:  ಕನ್ನಡ | English
function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const item = "rounded-full px-3 py-1 text-sm font-semibold transition-colors";
  const on = "bg-secondary text-secondary-foreground";
  const off = "text-primary-foreground/85 hover:text-primary-foreground";
  return (
    <div
      role="group"
      aria-label="ಭಾಷೆ / Language"
      className="flex shrink-0 items-center gap-1 rounded-full border border-gold/60 bg-primary-deep/60 p-1"
    >
      <button type="button" lang="kn" aria-pressed={lang === "kn"} onClick={() => setLang("kn")} className={`${item} ${lang === "kn" ? on : off}`}>
        ಕನ್ನಡ
      </button>
      <span className="text-gold/70" aria-hidden="true">|</span>
      <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={`${item} ${lang === "en" ? on : off}`}>
        English
      </button>
    </div>
  );
}

export function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-temple text-primary-foreground shadow-temple">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
        <Link to="/" className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3" onClick={() => setMenuOpen(false)}>
          {/* CHANGE TEMPLE IMAGES HERE: temple logo */}
          <img
            src="/images/temple-logo.jpg"
            alt=""
            width={56}
            height={56}
            className="size-11 shrink-0 rounded-full border-2 border-gold object-cover sm:size-14"
          />
          <span className="min-w-0">
            <span className="block text-xs text-gold sm:text-sm">{t.tagline}</span>
            <span className="block font-display text-sm leading-snug font-semibold sm:text-lg">
              <span className="sm:hidden">{t.templeNameShort}</span>
              <span className="hidden sm:inline">{t.templeName}</span>
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="hidden items-center gap-2 text-sm text-primary-foreground/90 hover:text-gold xl:flex"
          >
            <Phone className="size-4" />
            {WHATSAPP_DISPLAY}
          </a>
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.menu}
            className="flex size-11 items-center justify-center rounded-lg border border-gold/60 lg:hidden"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* On phones the language switcher gets its own row so it is always visible */}
      <div className="flex justify-center pb-3 sm:hidden">
        <LanguageSwitcher />
      </div>

      {/* Desktop menu */}
      <nav aria-label={t.menu} className="hidden border-t border-gold/30 bg-primary-deep/50 lg:block">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-1 px-4">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: true }}
                className="block border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-primary-foreground/90 transition-colors hover:text-gold"
                activeProps={{ className: "border-gold! text-gold!" }}
              >
                {t[link.label]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile menu */}
      {menuOpen ? (
        <nav aria-label={t.menu} className="border-t border-gold/30 bg-primary-deep lg:hidden">
          <ul className="mx-auto max-h-[60vh] max-w-6xl overflow-y-auto px-4 py-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-gold/15 px-2 py-3 text-base font-medium text-primary-foreground/90"
                  activeProps={{ className: "text-gold!" }}
                >
                  {t[link.label]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
