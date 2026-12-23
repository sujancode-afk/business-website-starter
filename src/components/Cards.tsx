import { CalendarDays, Clock, DoorClosed, Sparkles, Sunrise, Sunset } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { WhatsAppButton } from "./ContactButtons";
import { sevaIcons } from "./Icons";
import { timings } from "@/content/timings";
import type { sevas } from "@/content/sevas";
import type { festivals } from "@/content/festivals";

const timingIcons = { morning: Sunrise, break: DoorClosed, evening: Sunset, special: Sparkles };

// The four darshan timing cards (used on Home, Darshan and Contact pages)
export function TimingCards() {
  const { lang } = useLanguage();
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {timings.map((item) => {
        const Icon = timingIcons[item.icon];
        return (
          <article
            key={item.label_en}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-temple lg:block lg:p-6 lg:text-center"
          >
            {/* On phones and tablets: icon on the left, text on the right. On computers: stacked. */}
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-saffron-gold text-secondary-foreground lg:mx-auto lg:size-14">
              <Icon className="size-6 lg:size-7" />
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-primary sm:text-lg lg:mt-4">{item[`label_${lang}`]}</h3>
              <p className="text-base font-semibold text-foreground lg:mt-2">{item[`time_${lang}`]}</p>
              <p className="mt-0.5 text-sm text-muted-foreground lg:mt-2">{item[`note_${lang}`]}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function SevaCard({ seva }: { seva: (typeof sevas)[number] }) {
  const { lang, t } = useLanguage();
  const Icon = sevaIcons[seva.icon] ?? Sparkles;
  const name = seva[`name_${lang}`];
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-temple">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-gold">
          <Icon className="size-6" />
        </span>
        <h3 className="text-lg font-semibold text-primary">{name}</h3>
      </div>
      <p className="mt-3 flex-1 text-sm text-muted-foreground">{seva[`desc_${lang}`]}</p>
      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2">
          <dt className="flex items-center gap-1.5 font-medium text-foreground">
            <Clock className="size-4 text-secondary" />
            {t.sevaTime}:
          </dt>
          <dd className="text-muted-foreground">{seva[`time_${lang}`]}</dd>
        </div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2">
          <dt className="font-medium text-foreground">{t.sevaAmount}:</dt>
          <dd className="font-semibold text-primary">{seva.amount > 0 ? `₹${seva.amount}` : t.contactTemple}</dd>
        </div>
      </dl>
      <WhatsAppButton label={t.btnEnquire} topic={name} className="mt-4 w-full" />
    </article>
  );
}

export function FestivalCard({ festival }: { festival: (typeof festivals)[number] }) {
  const { lang, t } = useLanguage();
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-temple">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={festival.image}
          alt={festival[`name_${lang}`]}
          loading="lazy"
          width={800}
          height={600}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-primary">{festival[`name_${lang}`]}</h3>
        <p className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 text-sm font-medium text-accent-foreground">
          <CalendarDays className="mt-1 size-4 shrink-0 text-secondary" />
          <span>
            {festival[`date_${lang}`]}{" "}
            <span className="ml-1 inline-block rounded-full bg-accent px-2 py-0.5 text-xs">{t.sampleDate}</span>
          </span>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{festival[`desc_${lang}`]}</p>
      </div>
    </article>
  );
}
