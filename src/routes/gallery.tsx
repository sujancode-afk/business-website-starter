import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { Notice, PageBanner } from "@/components/PageParts";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { galleryImages } from "@/content/gallery";

const title = "ಫೋಟೋ ಗ್ಯಾಲರಿ | Photo Gallery – Sri Veerabhadreshwara Swamy Temple";
const description =
  "ದೇವಸ್ಥಾನ, ದೇವರು, ಪೂಜೆ ಮತ್ತು ಉತ್ಸವಗಳ ಛಾಯಾಚಿತ್ರಗಳು. Photographs of the temple, the deities, poojas and festival celebrations.";

export const Route = createFileRoute("/gallery")({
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
  component: GalleryPage,
});

// CHANGE TEMPLE IMAGES HERE: the photo list is in src/content/gallery.ts
function GalleryPage() {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState("all");
  // Position of the photo shown large, or null when no photo is open
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: t.galAll },
    { id: "temple", label: t.galTemple },
    { id: "deity", label: t.galDeity },
    { id: "pooja", label: t.galPooja },
    { id: "festival", label: t.galFestival },
  ];
  const images = galleryImages.filter((image) => category === "all" || image.category === category);
  const openImage = openIndex === null ? undefined : images[openIndex];

  function step(change: number) {
    if (openIndex === null) return;
    setOpenIndex((openIndex + change + images.length) % images.length);
  }

  // Swipe left or right on a phone to move between photos
  const touchStartX = useRef<number | null>(null);
  function endSwipe(endX: number | undefined) {
    if (touchStartX.current === null || endX === undefined) return;
    const distance = endX - touchStartX.current;
    if (Math.abs(distance) > 40) step(distance < 0 ? 1 : -1);
    touchStartX.current = null;
  }

  const arrow =
    "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-110";

  return (
    <>
      <PageBanner title={t.galleryTitle} subtitle={t.gallerySubtitle} />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <Notice>{t.galleryNotice}</Notice>

        <div role="group" aria-label={t.galleryTitle} className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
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

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`${t.galOpen}: ${image[`title_${lang}`]}`}
              className="group relative overflow-hidden rounded-xl border border-border shadow-sm focus-visible:ring-3 focus-visible:ring-ring outline-hidden"
            >
              <img
                src={image.src}
                alt={image[`title_${lang}`]}
                loading={index < 3 ? "eager" : "lazy"}
                width={800}
                height={600}
                className="aspect-[4/3] size-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary-deep/90 to-transparent px-3 pt-8 pb-2 text-left text-xs font-medium text-primary-foreground sm:text-sm">
                {image[`title_${lang}`]}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Large photo preview */}
      <Dialog open={openImage !== undefined} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent className="w-[calc(100%-1.5rem)] max-w-4xl rounded-xl border-gold bg-card p-3 sm:p-4">
          {openImage ? (
            <>
              <DialogTitle className="pr-8 font-display text-lg text-primary">{openImage[`title_${lang}`]}</DialogTitle>
              <DialogDescription className="sr-only">{t.galleryTitle}</DialogDescription>
              <div
                className="relative touch-pan-y"
                onTouchStart={(event) => {
                  touchStartX.current = event.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(event) => endSwipe(event.changedTouches[0]?.clientX)}
              >
                <img
                  src={openImage.src}
                  alt={openImage[`title_${lang}`]}
                  className="max-h-[70dvh] w-full rounded-lg object-contain"
                />
                <button type="button" onClick={() => step(-1)} aria-label={t.galPrev} className={`${arrow} left-2`}>
                  <ChevronLeft className="size-6" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={t.galNext} className={`${arrow} right-2`}>
                  <ChevronRight className="size-6" />
                </button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
