"use client";

import Image from "next/image";
import { Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

type CtaBandProps = {
  title?: string;
  accent?: string;
  text?: string;
  button?: string;
};

export default function CtaBand({ title, accent, text, button }: CtaBandProps) {
  const { c } = useLanguage();

  return (
    <section className="shell pb-4 pt-6 md:pb-6 md:pt-10">
      <div className="on-dark relative isolate overflow-hidden rounded-[1.5rem] bg-brand-deep text-white md:rounded-[2rem]">
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_85%_0%,rgba(104,22,191,0.75),transparent_70%),radial-gradient(50%_70%_at_0%_100%,rgba(60,13,127,0.8),transparent_70%)]"
          aria-hidden
        />
        <div
          className="orb orb-a -top-1/3 start-1/4 -z-10 size-[28rem] opacity-70 md:size-[40rem]"
          aria-hidden
        />
        <Image
          src="/brand/mark.png"
          alt=""
          width={516}
          height={550}
          aria-hidden
          className="pointer-events-none absolute -bottom-16 end-[-4rem] -z-10 h-[24rem] w-auto opacity-[0.07] brightness-0 invert md:-bottom-24 md:end-8 md:h-[34rem]"
        />

        <div className="px-6 py-16 md:px-12 md:py-28 lg:px-16">
          <Reveal>
            <span className="eyebrow !text-white/70">{c.cta.eyebrow}</span>
          </Reveal>
          <SplitHeading
            text={title ?? c.cta.title}
            accent={accent === undefined ? c.cta.accent : accent}
            className="display h-cta mt-5 max-w-4xl"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{text ?? c.cta.text}</p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="light">
              {button ?? c.cta.button}
            </ButtonLink>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light"
            >
              <Instagram className="size-[1.05rem]" aria-hidden />
              <span>{c.cta.secondary}</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
