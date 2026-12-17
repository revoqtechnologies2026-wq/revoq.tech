"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/motion/Reveal";

// Date this draft was written; update when the text changes.
const LAST_UPDATED = new Date("2026-12-03T00:00:00Z");

export default function LegalView({ doc }: { doc: "privacy" | "terms" }) {
  const { c, language } = useLanguage();
  const d = c.legal[doc];
  const updated = new Intl.DateTimeFormat(language === "ar" ? "ar" : "en", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(LAST_UPDATED);

  return (
    <>
      <PageHero eyebrow={`${c.legal.updated}: ${updated}`} title={d.title} text={d.intro} />
      <section className="pb-24 md:pb-32">
        <div className="shell">
          <Reveal stagger={0.06} className="max-w-3xl">
            {d.sections.map((s, i) => (
              <div key={s.h} className="border-t border-line py-8 first:border-t-0 md:py-10">
                <h2 className="flex items-baseline gap-4 text-xl font-bold tracking-tight md:text-2xl">
                  <span className="text-sm tabular-nums text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                <p className="mt-4 leading-relaxed text-muted md:ps-10">{s.p}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
