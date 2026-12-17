"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

type FaqProps = {
  title?: string;
  eyebrow?: string;
  items?: { q: string; a: string }[];
  /** Render on the tinted background variant. */
  tinted?: boolean;
  index?: string;
};

export default function Faq({ title, eyebrow, items, tinted = false, index = "06" }: FaqProps) {
  const { c } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);
  const list = items ?? c.faq.items;

  return (
    <section className={`section ${tinted ? "bg-mist" : ""}`}>
      <div className="shell">
        <SectionLabel index={index} title={eyebrow ?? c.faq.eyebrow} />
        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-5 lg:self-start">
            <SplitHeading text={title ?? c.faq.title} className="display h-section-sm" />
          </div>
        <Reveal stagger={0.07} className="lg:col-span-7">
          {list.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-line first:border-t">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-start text-[1.1rem] font-bold tracking-tight transition-colors hover:text-brand md:py-7 md:text-xl"
                  >
                    {item.q}
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                        isOpen
                          ? "rotate-45 border-brand bg-brand text-white"
                          : "border-line bg-white text-ink"
                      }`}
                    >
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 leading-relaxed text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
        </div>
      </div>
    </section>
  );
}
