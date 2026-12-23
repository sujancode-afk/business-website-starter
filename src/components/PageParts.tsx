import type { ReactNode } from "react";
import { Info } from "lucide-react";

// Maroon banner at the top of every inner page
export function PageBanner({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-temple text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:py-16">
        <p className="text-2xl text-gold" aria-hidden="true">ॐ</p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">{subtitle}</p>
      </div>
      <div className="temple-scallop rotate-180" />
    </section>
  );
}

// Section heading with a small gold divider
export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className="text-2xl font-semibold text-primary sm:text-3xl">{title}</h2>
      <div className="mx-auto mt-3 flex items-center justify-center gap-2" aria-hidden="true">
        <span className="h-px w-12 bg-secondary" />
        <span className="size-2 rotate-45 bg-secondary" />
        <span className="h-px w-12 bg-secondary" />
      </div>
      {text ? <p className="mt-4 text-muted-foreground">{text}</p> : null}
    </div>
  );
}

// Cream note used for "sample information" messages
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mb-10 grid max-w-3xl grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-secondary/60 bg-accent px-4 py-3 text-sm text-accent-foreground">
      <Info className="mt-1 size-5 shrink-0" />
      <p>{children}</p>
    </div>
  );
}
