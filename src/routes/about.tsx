import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HandHeart, ScrollText, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { PageBanner, SectionHeading } from "@/components/PageParts";

const title = "ದೇವಾಲಯದ ಬಗ್ಗೆ | About Sri Veerabhadreshwara Swamy Temple";
const description =
  "ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ಮತ್ತು ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಪರಿಚಯ, ಆಧ್ಯಾತ್ಮಿಕ ಮಹತ್ವ ಮತ್ತು ಸಂಪ್ರದಾಯಗಳು. About Lord Veerabhadreshwara Swamy, Goddess Bhadrakali and the temple's traditions.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

// All wording on this page is in src/content/translations.ts under "About page"
function AboutPage() {
  const { t } = useLanguage();
  const points = [
    { icon: Sparkles, title: t.aboutSpiritualTitle, text: t.aboutSpiritualText },
    { icon: ScrollText, title: t.aboutTraditionsTitle, text: t.aboutTraditionsText },
    { icon: HandHeart, title: t.aboutExperienceTitle, text: t.aboutExperienceText },
  ];
  return (
    <>
      <PageBanner title={t.aboutTitle} subtitle={t.aboutSubtitle} />

      <section className="mx-auto max-w-3xl px-4 py-14 text-center">
        <SectionHeading title={t.aboutIntroTitle} />
        <p className="text-lg text-foreground/90">{t.aboutIntroText}</p>
      </section>

      <section className="bg-muted bg-kolam">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-14">
          {/* CHANGE TEMPLE IMAGES HERE: deity photographs */}
          <article className="grid items-center gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <img src="/images/veerabhadreshwara.jpg" alt={t.aboutLordTitle} width={800} height={1000} className="mx-auto aspect-[4/5] w-full max-w-sm rounded-2xl border-2 border-gold object-cover shadow-temple" />
            <div>
              <h2 className="text-2xl font-semibold text-primary sm:text-3xl">{t.aboutLordTitle}</h2>
              <div className="mt-3 h-1 w-20 rounded-full bg-saffron-gold" />
              <p className="mt-5 text-lg text-foreground/90">{t.aboutLordText}</p>
            </div>
          </article>
          <article className="grid items-center gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="md:order-1">
              <h2 className="text-2xl font-semibold text-primary sm:text-3xl">{t.aboutGoddessTitle}</h2>
              <div className="mt-3 h-1 w-20 rounded-full bg-saffron-gold" />
              <p className="mt-5 text-lg text-foreground/90">{t.aboutGoddessText}</p>
            </div>
            <img src="/images/bhadrakali.jpg" alt={t.aboutGoddessTitle} loading="lazy" width={800} height={1000} className="mx-auto aspect-[4/5] w-full max-w-sm rounded-2xl border-2 border-gold object-cover shadow-temple md:order-2" />
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {points.map((point) => (
            <article key={point.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-temple">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-gold">
                <point.icon className="size-6" />
              </span>
              <h2 className="mt-4 text-xl font-semibold text-primary">{point.title}</h2>
              <p className="mt-3 text-muted-foreground">{point.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/history" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
            {t.btnHistory} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
