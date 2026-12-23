import { createFileRoute } from "@tanstack/react-router";
import { useLanguage } from "@/components/LanguageContext";
import { Notice, PageBanner } from "@/components/PageParts";

const title = "ದೇವಾಲಯದ ಇತಿಹಾಸ | History of Sri Veerabhadreshwara Swamy Temple";
const description =
  "ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನದ ಪರಂಪರೆ, ಧಾರ್ಮಿಕ ಮಹತ್ವ ಮತ್ತು ಪೂಜಾ ಸಂಪ್ರದಾಯ. Heritage, religious significance and worship traditions of the temple.";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});

// CHANGE TEMPLE HISTORY HERE:
// The wording is in src/content/translations.ts under "History page".
// IMPORTANT: it is general placeholder text with no dates or historical claims.
// It must be replaced with the temple's verified history.
function HistoryPage() {
  const { t } = useLanguage();
  const sections = [
    { title: t.history1Title, text: t.history1Text },
    { title: t.history2Title, text: t.history2Text },
    { title: t.history3Title, text: t.history3Text },
    { title: t.history4Title, text: t.history4Text },
    { title: t.history5Title, text: t.history5Text },
  ];
  return (
    <>
      <PageBanner title={t.historyTitle} subtitle={t.historySubtitle} />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <Notice>{t.historyNotice}</Notice>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {/* CHANGE TEMPLE IMAGES HERE: history photo */}
          <img
            src="/images/temple-history.jpg"
            alt={t.historyTitle}
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-2xl border-2 border-gold object-cover shadow-temple lg:sticky lg:top-40"
          />
          <ol className="relative ml-4 space-y-8 border-l-2 border-secondary/60 pl-7">
            {sections.map((section, index) => (
              <li key={section.title} className="relative">
                <span className="absolute top-0 -left-[2.65rem] flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-gold ring-4 ring-background">
                  {index + 1}
                </span>
                <h2 className="text-xl font-semibold text-primary sm:text-2xl">{section.title}</h2>
                <p className="mt-2 text-foreground/90">{section.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
