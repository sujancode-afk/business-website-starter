import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Clock, Flame, House, Menu, Phone } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { navLinks } from "./navLinks";
import { CallButton, WhatsAppButton } from "./ContactButtons";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./ui/sheet";

// Bar fixed to the bottom of the screen on phones and tablets, within easy reach of the thumb.
// The last button ("Menu") opens a panel with all eight pages.
export function BottomNav() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  // CHANGE HERE: the four quick links in the bottom bar
  const tabs = [
    { to: "/", label: t.tabHome, icon: House },
    { to: "/darshan", label: t.tabDarshan, icon: Clock },
    { to: "/sevas", label: t.tabSevas, icon: Flame },
    { to: "/contact", label: t.tabContact, icon: Phone },
  ] as const;

  const tab =
    "flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] leading-tight font-medium text-primary-foreground/80 sm:text-xs";

  return (
    <>
      <nav
        aria-label={t.mainMenu}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/50 bg-primary-deep pb-[env(safe-area-inset-bottom)] text-primary-foreground lg:hidden"
      >
        <ul className="mx-auto grid max-w-xl grid-cols-5">
          {tabs.map((item) => (
            <li key={item.to}>
              <Link to={item.to} activeOptions={{ exact: true }} className={tab} activeProps={{ className: "text-gold!" }}>
                <item.icon className="size-5" />
                <span className="max-w-full truncate">{item.label}</span>
              </Link>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} className={tab}>
              <Menu className="size-5" />
              <span className="max-w-full truncate">{t.menu}</span>
            </button>
          </li>
        </ul>
      </nav>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="bottom"
          className="max-h-[85dvh] overflow-y-auto rounded-t-2xl border-gold bg-card px-4 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] lg:hidden"
        >
          <SheetTitle className="font-display text-xl text-primary">{t.allPages}</SheetTitle>
          <SheetDescription className="sr-only">{t.templeName}</SheetDescription>
          <ul className="mt-3 grid grid-cols-1 gap-x-3 sm:grid-cols-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setMenuOpen(false)}
                  className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-border px-1 text-base font-medium text-foreground"
                  activeProps={{ className: "text-primary! font-semibold!" }}
                >
                  {t[link.label]}
                  <ChevronRight className="size-4 text-secondary" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <WhatsAppButton />
            <CallButton />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
