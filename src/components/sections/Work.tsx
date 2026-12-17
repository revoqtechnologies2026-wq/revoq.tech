"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import type { WorkCategory } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, NO_MOTION } from "@/lib/gsap";
import { img } from "@/lib/images";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

type Filter = "all" | WorkCategory;
const filterKeys: Filter[] = ["all", "custom", "dynamic", "ecommerce", "corporate", "landing"];

// Asymmetric 7 / 5 / 5 / 7 rhythm on desktop. The narrow frames are taller, so each row lines up.
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
const aspects = ["lg:aspect-[4/3]", "lg:aspect-[0.935]", "lg:aspect-[0.935]", "lg:aspect-[4/3]"];

export default function Work({ index = "02" }: { index?: string }) {
  const { c } = useLanguage();
  const w = c.work;
  const [filter, setFilter] = useState<Filter>("all");
  const grid = useRef<HTMLDivElement>(null);

  const items = w.items.filter((i) => filter === "all" || i.category === filter);
  const single = items.length === 1;

  // Each card rises in as it scrolls into view (and again when the filter changes);
  // its photo settles from a slight zoom.
  useGSAP(
    () => {
      const el = grid.current;
      if (!el) return;
      const cards = Array.from(el.children) as HTMLElement[];
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set(cards, { opacity: 0, y: 48 });
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          interval: 0.12,
          batchMax: 3,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
              overwrite: "auto",
            });
            gsap.fromTo(
              batch.flatMap((card) => {
                const photo = card.querySelector("[data-card-img]");
                return photo ? [photo] : [];
              }),
              { scale: 1.14 },
              {
                scale: 1,
                duration: 1.6,
                stagger: 0.12,
                ease: "power3.out",
                clearProps: "transform",
                overwrite: "auto",
              },
            );
          },
        });
      });
      mm.add(NO_MOTION, () => {
        gsap.set(cards, { opacity: 1, y: 0 });
      });
      return () => mm.revert();
    },
    { scope: grid, dependencies: [filter] },
  );

  return (
    <section className="section">
      <div className="shell">
        <SectionLabel index={index} title={w.label} />

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SplitHeading text={w.title} accent={w.accent} className="display h-section" />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:pt-4">
            <p className="text-lg font-medium leading-snug text-muted md:text-xl">{w.text}</p>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-wrap gap-2 md:mt-14">
          {filterKeys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-[background-color,color,transform] duration-300 active:scale-95 ${
                filter === key ? "bg-ink text-white" : "bg-mist text-ink hover:bg-brand-tint"
              }`}
            >
              {w.filters[key]}
            </button>
          ))}
        </Reveal>

        <div
          ref={grid}
          className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 md:mt-14 md:gap-x-8 md:gap-y-16 lg:grid-cols-12"
        >
          {items.map((item, i) => (
            <article
              key={`${filter}-${item.title}`}
              data-reveal
              className={`group ${single ? "sm:col-span-2 lg:col-span-12" : spans[i % 4]}`}
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-mist md:rounded-[1.75rem] ${
                  single ? "lg:aspect-[21/9]" : aspects[i % 4]
                }`}
              >
                <div data-card-img className="absolute inset-0">
                  <Image
                    src={img(item.image)}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.05]"
                  />
                </div>
                <span className="absolute start-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink backdrop-blur md:start-5 md:top-5">
                  {w.filters[item.category]}
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-6">
                <h3 className="display text-[1.5rem] leading-tight transition-colors duration-500 group-hover:text-brand md:text-[clamp(1.6rem,0.8rem+1.4vw,2.2rem)]">
                  {item.title}
                </h3>
                <span className="mt-2 shrink-0 text-sm font-bold tabular-nums text-muted">
                  {String(w.items.indexOf(item) + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 max-w-md leading-relaxed text-muted">{item.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-24">
          <ButtonLink href="/contact">{w.cta}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
