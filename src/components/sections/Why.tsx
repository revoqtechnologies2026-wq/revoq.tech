"use client";

import { Search, ShieldCheck, SlidersHorizontal, Zap, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

// Speed · Found · Secure · Easy to manage (same order as the copy).
const icons: LucideIcon[] = [Zap, Search, ShieldCheck, SlidersHorizontal];

export default function Why({ index = "04" }: { index?: string }) {
  const { c } = useLanguage();
  const w = c.why;

  return (
    <section className="section bg-mist">
      <div className="shell">
        <SectionLabel index={index} title={w.eyebrow} />

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SplitHeading text={w.title} accent={w.accent} className="display h-section" />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:pt-4">
            <p className="text-lg font-medium leading-snug text-muted md:text-xl">{w.text}</p>
          </Reveal>
        </div>

        <Reveal stagger={0.1} className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-20 md:gap-5 xl:grid-cols-4">
          {w.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article
                key={item.title}
                className="group flex min-h-[17rem] flex-col rounded-[1.5rem] bg-white p-6 transition-[transform,box-shadow] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(60,13,127,0.4)] md:rounded-[1.75rem] md:p-8 lg:min-h-[21rem]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-brand-tint text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                    <Icon className="size-5" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="text-sm font-bold tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-12 md:mt-16 lg:mt-20">
                  <h3 className="display text-[1.6rem] leading-[1.1] md:text-[1.9rem]">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
