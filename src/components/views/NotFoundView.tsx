"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import ButtonLink from "@/components/ui/ButtonLink";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

export default function NotFoundView() {
  const { c } = useLanguage();
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-[var(--header-h)]">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="shell relative">
        <Reveal>
          <span className="eyebrow">404</span>
        </Reveal>
        <SplitHeading
          as="h1"
          immediate
          text={c.notFound.title}
          className="display mt-6 text-[2.8rem] sm:text-6xl lg:text-8xl"
        />
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-md text-lg text-muted">{c.notFound.text}</p>
          <div className="mt-9">
            <ButtonLink href="/">{c.notFound.button}</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
