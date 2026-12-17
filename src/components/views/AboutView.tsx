"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import PageHero from "@/components/sections/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/motion/Reveal";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { aboutImages } from "@/lib/images";
import Why from "@/components/sections/Why";
import CtaBand from "@/components/sections/CtaBand";

export default function AboutView() {
  const { c } = useLanguage();
  const a = c.about;

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} accent={a.accent} text={a.text} />

      <section className="section !pt-6 md:!pt-10">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow={c.nav.about} title={a.storyTitle} />
          </div>
          <Reveal stagger={0.12} className="space-y-6 lg:col-span-7">
            {a.story.map((p) => (
              <p key={p} className="text-lg leading-relaxed text-muted md:text-[1.35rem] md:leading-relaxed">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="shell pb-3 md:pb-5">
        <div className="grid grid-cols-12 items-start gap-3 md:gap-5">
          <ParallaxImage
            src={aboutImages[0]}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="col-span-12 aspect-[4/3] md:col-span-8 md:aspect-[16/10]"
          />
          <ParallaxImage
            src={aboutImages[1]}
            sizes="(min-width: 768px) 30vw, 50vw"
            className="col-span-6 aspect-[4/5] md:col-span-2 md:mt-16"
          />
          <ParallaxImage
            src={aboutImages[2]}
            sizes="(min-width: 768px) 30vw, 50vw"
            className="col-span-6 aspect-[4/5] md:col-span-2 md:mt-32"
          />
        </div>
      </section>

      <section className="shell section !pb-0 !pt-10 md:!pt-16">
        <Reveal stagger={0.12} className="grid gap-3 md:grid-cols-2 md:gap-5">
          <article className="on-dark relative isolate overflow-hidden rounded-[1.5rem] bg-brand-deep p-8 text-white md:rounded-[2rem] md:p-14">
            <div
              className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_100%_0%,rgba(104,22,191,0.7),transparent_70%)]"
              aria-hidden
            />
            <span className="eyebrow !text-white/70">{a.missionLabel}</span>
            <p className="display mt-6 text-[1.7rem] md:text-[2.2rem]">{a.mission}</p>
          </article>
          <article className="relative overflow-hidden rounded-[1.5rem] bg-brand-tint p-8 md:rounded-[2rem] md:p-14">
            <span className="eyebrow">{a.visionLabel}</span>
            <p className="display mt-6 text-[1.7rem] text-brand-deep md:text-[2.2rem]">{a.vision}</p>
          </article>
        </Reveal>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeader eyebrow={c.nav.about} title={a.valuesTitle} className="max-w-2xl" />
          <Reveal stagger={0.1} className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
            {a.values.map((v, i) => (
              <div key={v.title} className="group bg-white p-7 transition-colors duration-500 hover:bg-mist md:p-9">
                <span className="text-sm font-bold tabular-nums text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-14 text-2xl">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Why />
      <CtaBand />
    </>
  );
}
