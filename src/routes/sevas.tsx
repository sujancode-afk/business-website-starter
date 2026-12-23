import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useLanguage } from "@/components/LanguageContext";
import { Notice, PageBanner } from "@/components/PageParts";
import { SevaCard } from "@/components/Cards";
import { sevas } from "@/content/sevas";

const title = "ಪೂಜೆ ಮತ್ತು ಸೇವೆಗಳು | Pooja & Sevas – Sri Veerabhadreshwara Swamy Temple";
const description =
  "ಅಭಿಷೇಕ, ಅರ್ಚನೆ, ರುದ್ರಾಭಿಷೇಕ, ಕುಂಕುಮಾರ್ಚನೆ, ಅನ್ನದಾನ ಮತ್ತು ಇತರ ಸೇವೆಗಳ ವಿವರ. Abhisheka, Archana, Rudrabhisheka, Kumkumarchane, Annadana and other sevas at the temple.";

export const Route = createFileRoute("/sevas")({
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
  component: SevasPage,
});

// CHANGE POOJA AND SEVA DETAILS HERE: the list is in src/content/sevas.ts
function SevasPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState("all");
  const categories = [
    { id: "all", label: t.catAll },
    { id: "daily", label: t.catDaily },
    { id: "special", label: t.catSpecial },
    { id: "offering", label: t.catOffering },
    { id: "other", label: t.catOther },
  ];
  const groups = categories.filter((item) => item.id !== "all" && (category === "all" || category === item.id));

  return (
    <>
      <PageBanner title={t.sevasTitle} subtitle={t.sevasSubtitle} />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <Notice>{t.sevasNotice}</Notice>

        <div role="group" aria-label={t.sevasTitle} className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                category === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-accent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.id}>
              <h2 className="mb-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 text-2xl font-semibold text-primary">
                {group.label}
                <span className="h-px bg-secondary/60" aria-hidden="true" />
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {sevas
                  .filter((seva) => seva.category === group.id)
                  .map((seva) => (
                    <SevaCard key={seva.name_en} seva={seva} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
