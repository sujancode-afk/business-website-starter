import { createFileRoute } from "@tanstack/react-router";
import { CircleCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { Notice, PageBanner, SectionHeading } from "@/components/PageParts";
import { TimingCards } from "@/components/Cards";
import { CallButton, WhatsAppButton } from "@/components/ContactButtons";

const title = "ದರ್ಶನ ಸಮಯ | Darshan Timings – Sri Veerabhadreshwara Swamy Temple";
const description =
  "ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನದ ಬೆಳಗಿನ ಮತ್ತು ಸಂಜೆಯ ದರ್ಶನ ಸಮಯ. Morning and evening darshan timings of Sri Veerabhadreshwara Swamy Temple.";

export const Route = createFileRoute("/darshan")({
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
  component: DarshanPage,
});

// CHANGE DARSHAN TIMINGS HERE: the timings are in src/content/timings.ts
function DarshanPage() {
  const { t } = useLanguage();
  const tips = [t.darshanTip1, t.darshanTip2, t.darshanTip3];
  return (
    <>
      <PageBanner title={t.darshanTitle} subtitle={t.darshanSubtitle} />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <Notice>{t.darshanNotice}</Notice>
        <TimingCards />
      </section>
      <section className="bg-muted bg-kolam">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <SectionHeading title={t.darshanTipsTitle} />
          <ul className="space-y-3">
            {tips.map((tip) => (
              <li key={tip} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl border border-border bg-card px-4 py-3">
                <CircleCheck className="mt-1 size-5 shrink-0 text-secondary" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center font-medium text-primary">{t.darshanAsk}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <WhatsAppButton />
            <CallButton />
          </div>
        </div>
      </section>
    </>
  );
}
