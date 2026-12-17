"use client";

import type { ReactNode } from "react";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { site } from "@/lib/site";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  children?: ReactNode;
  /** Content shown above the label row (e.g. a back link). */
  top?: ReactNode;
};

export default function PageHero({ eyebrow, title, accent, text, children, top }: PageHeroProps) {
  return (
    <section className="relative pb-12 pt-[calc(var(--header-h)+1.5rem)] md:pb-20 md:pt-[calc(var(--header-h)+2.5rem)]">
      <div className="shell">
        {top && <Reveal className="mb-6">{top}</Reveal>}
        <Reveal>
          <SectionLabel index={site.shortName} title={eyebrow} />
        </Reveal>
        <SplitHeading
          as="h1"
          immediate
          delay={0.1}
          text={title}
          accent={accent}
          className="display mt-8 max-w-[18ch] text-[clamp(2.7rem,min(8.4vw,15svh),8.4rem)] md:mt-12"
        />
        {(text || children) && (
          <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:col-start-6">
              {text && (
                <Reveal delay={0.4}>
                  <p className="max-w-2xl text-[1.15rem] font-medium leading-snug tracking-tight md:text-[1.55rem] md:leading-[1.3]">
                    {text}
                  </p>
                </Reveal>
              )}
              {children && (
                <Reveal delay={0.5} className="mt-8">
                  {children}
                </Reveal>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
