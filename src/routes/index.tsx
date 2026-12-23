import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Megaphone } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { SectionHeading } from "@/components/PageParts";
import { FestivalCard, SevaCard, TimingCards } from "@/components/Cards";
import { CallButton, DirectionsButton, InstagramButton, WhatsAppButton } from "@/components/ContactButtons";
import { sevas } from "@/content/sevas";
import { festivals } from "@/content/festivals";
import { galleryImages } from "@/content/gallery";
import { ALTERNATE_PHONE, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/content/site";

const title = "ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ | Sri Veerabhadreshwara Swamy Temple";
const description =
  "ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ: ದರ್ಶನ ಸಮಯ, ಪೂಜೆ ಮತ್ತು ಸೇವೆಗಳು, ಹಬ್ಬಗಳು. Darshan timings, poojas, sevas and festivals of Sri Bhadrakalammanavara Sametha Sri Veerabhadreshwara Swamy Temple.";

// Search engines read this to understand that the website belongs to a Hindu temple
const templeSchema = {
  "@context": "https://schema.org",
  "@type": "HinduTemple",
  name: "Sri Bhadrakalammanavara Sametha Sri Veerabhadreshwara Swamy Temple",
  alternateName: "ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ",
  telephone: [`+${WHATSAPP_NUMBER}`, ALTERNATE_PHONE],
  sameAs: [INSTAGRAM_URL],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(templeSchema) }],
  }),
  component: HomePage,
});

// CHANGE HERE: which sevas appear on the home page (use the English names from sevas.ts)
const popularSevaNames = ["Abhisheka", "Archana", "Rudrabhisheka", "Kumkumarchane", "Mahamangalarathi", "Annadana Seva"];

const linkButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md";

function HomePage() {
  const { lang, t } = useLanguage();
  const popularSevas = sevas.filter((seva) => popularSevaNames.includes(seva.name_en));

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative isolate overflow-hidden bg-primary-deep text-primary-foreground">
        {/* CHANGE TEMPLE IMAGES HERE: main photo at the top of the home page */}
        <img
          src="/images/hero-temple.jpg"
          alt={t.templeName}
          fetchPriority="high"
          width={1600}
          height={900}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary-deep via-primary-deep/70 to-primary-deep/30" />
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:py-24 lg:py-36">
          <p className="text-3xl text-gold" aria-hidden="true">ॐ</p>
          <p className="mt-2 text-base font-medium tracking-wide text-gold sm:text-lg">{t.tagline}</p>
          <h1 className="mt-4 text-2xl font-semibold text-balance sm:text-4xl lg:text-5xl">{t.heroTitle}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-primary-foreground/90 sm:text-lg">{t.heroText}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/about" className={`${linkButton} bg-saffron-gold text-secondary-foreground`}>
              {t.btnExplore}
            </Link>
            <Link to="/darshan" className={`${linkButton} border border-gold bg-primary-deep/60 text-primary-foreground`}>
              {t.btnDarshan}
            </Link>
          </div>
        </div>
        <div className="temple-scallop rotate-180" />
      </section>

      {/* ---------------- INTRODUCTION ---------------- */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-16 lg:grid-cols-2">
        <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:gap-4 lg:max-w-none">
          {/* CHANGE TEMPLE IMAGES HERE: deity photographs */}
          <figure className="overflow-hidden rounded-2xl border-2 border-gold shadow-temple">
            <img src="/images/veerabhadreshwara.jpg" alt={t.aboutLordTitle} loading="lazy" width={800} height={1000} className="aspect-[4/5] size-full object-cover" />
            <figcaption className="bg-primary px-2 py-2 text-center text-xs font-medium text-primary-foreground sm:text-sm">{t.aboutLordTitle}</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-2xl border-2 border-gold shadow-temple">
            <img src="/images/bhadrakali.jpg" alt={t.aboutGoddessTitle} loading="lazy" width={800} height={1000} className="aspect-[4/5] size-full object-cover" />
            <figcaption className="bg-primary px-2 py-2 text-center text-xs font-medium text-primary-foreground sm:text-sm">{t.aboutGoddessTitle}</figcaption>
          </figure>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-primary sm:text-3xl">{t.introTitle}</h2>
          <div className="mt-3 h-1 w-20 rounded-full bg-saffron-gold" />
          <p className="mt-5 text-foreground/90">{t.introText1}</p>
          <p className="mt-4 text-foreground/90">{t.introText2}</p>
          <Link to="/history" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary">
            {t.btnHistory} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* ---------------- DARSHAN TIMINGS ---------------- */}
      <section className="bg-muted bg-kolam">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <SectionHeading title={t.homeDarshanTitle} text={t.darshanNotice} />
          <TimingCards />
          <div className="mt-8 text-center">
            <Link to="/darshan" className={`${linkButton} bg-primary text-primary-foreground`}>
              {t.btnAllTimings} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- POPULAR SEVAS ---------------- */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <SectionHeading title={t.homeSevasTitle} text={t.homeSevasText} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularSevas.map((seva) => (
            <SevaCard key={seva.name_en} seva={seva} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/sevas" className={`${linkButton} bg-primary text-primary-foreground`}>
            {t.btnAllSevas} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* ---------------- FESTIVALS ---------------- */}
      <section className="bg-muted bg-kolam">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <SectionHeading title={t.homeFestivalsTitle} />
          {/* Festival announcement. Change the wording in translations.ts (announcementText) */}
          <div className="mb-10 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl bg-temple p-5 text-primary-foreground shadow-temple sm:p-7">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-saffron-gold text-secondary-foreground">
              <Megaphone className="size-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-gold">{t.announcementLabel}</h3>
              <p className="mt-1 text-primary-foreground/90">{t.announcementText}</p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {festivals.slice(0, 3).map((festival) => (
              <FestivalCard key={festival.name_en} festival={festival} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/festivals" className={`${linkButton} bg-primary text-primary-foreground`}>
              {t.btnAllFestivals} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY PREVIEW ---------------- */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <SectionHeading title={t.homeGalleryTitle} text={t.gallerySubtitle} />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {galleryImages.slice(3, 9).map((image) => (
            <Link key={image.src} to="/gallery" className="group overflow-hidden rounded-xl border border-border shadow-sm">
              <img
                src={image.src}
                alt={image[`title_${lang}`]}
                loading="lazy"
                width={800}
                height={600}
                className="aspect-[4/3] size-full object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/gallery" className={`${linkButton} bg-primary text-primary-foreground`}>
            {t.btnFullGallery} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section className="bg-temple text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16 text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">{t.homeContactTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">{t.homeContactText}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppButton />
            <InstagramButton />
            <DirectionsButton />
            <CallButton className="border border-gold" />
          </div>
        </div>
      </section>
    </>
  );
}
