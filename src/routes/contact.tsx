import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { PageBanner } from "@/components/PageParts";
import { WhatsAppIcon } from "@/components/Icons";
import { CallButton, DirectionsButton, InstagramButton, WhatsAppButton } from "@/components/ContactButtons";
import { timings } from "@/content/timings";
import {
  ADDRESS_EN, ADDRESS_KN, ALTERNATE_PHONE, ALTERNATE_PHONE_DISPLAY, EMAIL, INSTAGRAM_URL, WHATSAPP_DISPLAY, whatsappLink,
} from "@/content/site";

const title = "ಸಂಪರ್ಕಿಸಿ | Contact – Sri Veerabhadreshwara Swamy Temple";
const description =
  "ದೇವಸ್ಥಾನದ ವಾಟ್ಸಾಪ್, ದೂರವಾಣಿ, ವಿಳಾಸ ಮತ್ತು ದಾರಿ. WhatsApp +91 97394 28466, phone, address and directions to Sri Veerabhadreshwara Swamy Temple.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactCard({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <article className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-gold">{icon}</span>
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-muted-foreground">{label}</h2>
        <div className="mt-1 text-lg font-semibold break-words text-foreground">{children}</div>
      </div>
    </article>
  );
}

// CHANGE CONTACT DETAILS HERE: numbers, links, address and email are in src/content/site.ts
function ContactPage() {
  const { lang, t } = useLanguage();
  return (
    <>
      <PageBanner title={t.contactTitle} subtitle={t.contactSubtitle} />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-10 text-center">
          <p className="font-display text-xl font-semibold text-primary sm:text-2xl" lang="kn">
            ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ
          </p>
          <p className="mt-2 text-muted-foreground" lang="en">
            Sri Bhadrakalammanavara Sametha Sri Veerabhadreshwara Swamy Temple
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <ContactCard icon={<WhatsAppIcon className="size-6" />} label={t.contactWhatsapp}>
            <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="underline decoration-secondary underline-offset-4">
              {WHATSAPP_DISPLAY}
            </a>
          </ContactCard>
          <ContactCard icon={<Phone className="size-6" />} label={t.contactPhone}>
            <a href={`tel:${ALTERNATE_PHONE}`} className="underline decoration-secondary underline-offset-4">
              {ALTERNATE_PHONE_DISPLAY}
            </a>
          </ContactCard>
          <ContactCard icon={<Instagram className="size-6" />} label={t.contactInstagram}>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-secondary">
              {t.contactInstagramText}
            </a>
          </ContactCard>
          <ContactCard icon={<Mail className="size-6" />} label={t.contactEmail}>
            {EMAIL}
          </ContactCard>
          <ContactCard icon={<MapPin className="size-6" />} label={t.contactAddress}>
            {lang === "kn" ? ADDRESS_KN : ADDRESS_EN}
          </ContactCard>
          <ContactCard icon={<Clock className="size-6" />} label={t.contactTimings}>
            <ul className="space-y-1 text-base font-medium">
              {timings.map((item) => (
                <li key={item.label_en}>
                  <span className="text-primary">{item[`label_${lang}`]}:</span> {item[`time_${lang}`]}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs font-normal text-muted-foreground">{t.darshanNotice}</p>
          </ContactCard>
        </div>

        <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
          <WhatsAppButton />
          <CallButton />
          <InstagramButton />
        </div>
      </section>

      <section className="bg-muted bg-kolam">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center">
          <h2 className="text-2xl font-semibold text-primary sm:text-3xl">{t.contactReachTitle}</h2>
          <p className="mt-3 text-muted-foreground">{t.contactReachText}</p>
          <DirectionsButton className="mt-6" />
        </div>
      </section>
    </>
  );
}
