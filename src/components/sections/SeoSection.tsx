"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

export default function SeoSection({ index = "05" }: { index?: string }) {
  const { c } = useLanguage();
  const s = c.seoSection;

  return (
    <section className="section">
      <div className="shell">
        <SectionLabel index={index} title={s.eyebrow} />

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SplitHeading text={s.title} className="display text-[clamp(2rem,0.8rem+3.1vw,3.7rem)] leading-[1.04] tracking-tight" />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg font-medium leading-snug text-muted md:text-xl">{s.text}</p>
              <p className="mt-6 rounded-2xl bg-mist p-5 text-[0.95rem] leading-relaxed text-ink/80">
                {s.note}
              </p>
              <div className="mt-8">
                <ButtonLink href="/service">{s.button}</ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal stagger={0.08} className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {s.items.map((item, i) => (
              <article
                key={item.title}
                className="rounded-[1.5rem] border border-line bg-white p-6 transition-[transform,border-color,box-shadow] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_28px_60px_-34px_rgba(60,13,127,0.4)] md:p-7"
              >
                <span className="text-sm font-bold tabular-nums text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-8 text-[1.35rem] leading-tight md:mt-12">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
