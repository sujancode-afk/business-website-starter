import { createFileRoute } from "@tanstack/react-router";
import { useLanguage } from "@/components/LanguageContext";
import { Notice, PageBanner } from "@/components/PageParts";
import { FestivalCard } from "@/components/Cards";
import { WhatsAppButton } from "@/components/ContactButtons";
import { festivals } from "@/content/festivals";

const title = "ಹಬ್ಬಗಳು ಮತ್ತು ಉತ್ಸವಗಳು | Festivals & Events – Sri Veerabhadreshwara Swamy Temple";
const description =
  "ಮಹಾ ಶಿವರಾತ್ರಿ, ಯುಗಾದಿ, ನವರಾತ್ರಿ, ದೀಪಾವಳಿ, ಜಾತ್ರಾ ಮಹೋತ್ಸವ ಮತ್ತು ರಥೋತ್ಸವ. Maha Shivaratri, Ugadi, Navaratri, Deepavali, the annual festival and Rathotsava at the temple.";

export const Route = createFileRoute("/festivals")({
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
  component: FestivalsPage,
});

// CHANGE FESTIVALS HERE: the list and the placeholder dates are in src/content/festivals.ts
function FestivalsPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageBanner title={t.festivalsTitle} subtitle={t.festivalsSubtitle} />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <Notice>{t.festivalsNotice}</Notice>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {festivals.map((festival) => (
            <FestivalCard key={festival.name_en} festival={festival} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <WhatsAppButton />
        </div>
      </section>
    </>
  );
}
