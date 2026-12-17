"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/ui/LocalLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { serviceImages } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { ServiceSlug } from "@/lib/site";
import SectionLabel from "@/components/ui/SectionLabel";
import SiteMock from "@/components/ui/SiteMock";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

const surfaces = [
  "bg-[#f1eff6] text-ink",
  "bg-[#e6dcf8] text-ink",
  "bg-white text-ink ring-1 ring-line",
  "on-dark bg-brand-mid text-white",
  "on-dark bg-ink text-white",
];

/**
 * The five website types as a deck: each card sticks near the top and the next one slides over it.
 * Covered cards shrink slightly from their top edge and dim, so a sliver of every card stays visible.
 */
export default function ServiceStack({ index = "02" }: { index?: string }) {
  const { c } = useLanguage();
  const s = c.servicesSection;
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        cards.forEach((card) => {
          const photo = card.querySelector("[data-stack-photo]");
          if (!photo) return;
          gsap.fromTo(
            photo,
            { clipPath: "inset(14% 14% 14% 14% round 24px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 17px)",
              ease: "none",
              scrollTrigger: { trigger: card, start: "top 90%", end: "top 40%", scrub: 0.6 },
            },
          );
        });
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          const inner = card.querySelector("[data-stack-inner]");
          const shade = card.querySelector("[data-stack-shade]");
          const scrollTrigger = {
            trigger: cards[i + 1],
            start: "top 88%",
            end: "top 18%",
            scrub: true,
          };
          gsap.to(inner, { scale: 0.95, transformOrigin: "50% 0%", ease: "none", scrollTrigger });
          if (shade) gsap.to(shade, { opacity: 0.3, ease: "none", scrollTrigger });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="section">
      <div className="shell">
        <SectionLabel index={index} title={s.eyebrow} />

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-9">
            <SplitHeading text={s.title} accent={s.accent} className="display h-section" />
          </div>
          <Reveal className="flex items-end lg:col-span-3 lg:justify-end">
            <Link href="/service" className="link-underline">
              {s.viewAll}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div ref={root} className="mt-12 md:mt-20">
          {c.services.map((service, i) => {
            const slug = service.slug as ServiceSlug;
            const num = String(i + 1).padStart(2, "0");
            return (
              <article
                key={service.slug}
                data-stack-card
                className="sticky mb-3 top-[calc(4.5rem_+_var(--i)_*_0.9rem)] md:mb-5 md:top-[calc(5rem_+_var(--i)_*_1.6rem)]"
                style={{ "--i": i } as CSSProperties}
              >
                <div
                  data-stack-inner
                  className={`relative isolate flex min-h-[min(30rem,calc(100svh_-_8rem))] flex-col justify-between gap-6 overflow-hidden rounded-[1.5rem] p-5 will-change-transform md:min-h-[min(34rem,calc(100svh_-_11rem))] md:rounded-[2.25rem] md:p-10 ${surfaces[i % surfaces.length]}`}
                >
                  <div className="grid flex-1 gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                      <div>
                        <span className="display text-[2.4rem] text-brand md:text-[clamp(3rem,1rem+4vw,5.5rem)] [.on-dark_&]:text-[#b98cff]">
                          {num}
                        </span>
                        <h3 className="display mt-2 text-[clamp(2.2rem,0.8rem+5vw,5.6rem)] leading-[0.98] md:mt-4">
                          {service.title}
                        </h3>
                      </div>
                      <div className="flex flex-col gap-5">
                        <p className="max-w-md text-[1.02rem] leading-relaxed opacity-80 md:text-[1.1rem]">
                          {service.short}
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {service.deliverables.slice(0, 2).map((d) => (
                            <li
                              key={d}
                              className="rounded-full border border-current/25 px-3.5 py-1.5 text-[0.8rem] font-semibold"
                            >
                              {d}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/service/${service.slug}`}
                          className="group inline-flex w-fit items-center gap-3 text-[0.95rem] font-semibold"
                        >
                          <span className="grid size-11 place-items-center rounded-full bg-current/10 ring-1 ring-current/25 transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                            <ArrowUpRight
                              className="size-5 transition-transform duration-500 group-hover:rotate-45 rtl:-scale-x-100"
                              aria-hidden
                            />
                          </span>
                          {s.learnMore}
                        </Link>
                      </div>
                    </div>

                    <div data-stack-photo className="relative h-44 overflow-hidden rounded-[1.1rem] shadow-[0_30px_60px_-30px_rgba(13,4,60,0.6)] sm:h-56 lg:col-span-5 lg:h-auto lg:min-h-[14rem] lg:self-end lg:rotate-[-2.5deg] lg:rtl:rotate-[2.5deg]">
                      <Image
                        src={serviceImages[slug]}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-brand-deep/50 via-transparent to-transparent" />
                      <SiteMock kind={slug} className="absolute -bottom-[8%] -end-[4%] w-[66%]" />
                    </div>
                  </div>

                  <div
                    data-stack-shade
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-10 bg-brand-deep opacity-0"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
