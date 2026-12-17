"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { processImages } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";

/**
 * Four open steps. As each one scrolls in, its picture opens out of a small window,
 * the text rises, and the highlight on the divider line draws across.
 */
export default function Process({ index = "05" }: { index?: string }) {
  const { c } = useLanguage();
  const p = c.process;
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          const media = step.querySelector("[data-step-media]");
          const img = step.querySelector("[data-step-img]");
          gsap.fromTo(
            media,
            { clipPath: "inset(10% 10% 10% 10% round 24px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              ease: "none",
              scrollTrigger: { trigger: media, start: "top bottom", end: "top 55%", scrub: 0.6 },
            },
          );
          gsap.fromTo(
            img,
            { scale: 1.14 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: media, start: "top bottom", end: "bottom 30%", scrub: true },
            },
          );
          gsap.from(step.querySelectorAll("[data-step-text] > *"), {
            opacity: 0,
            y: 24,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: step, start: "top 80%", once: true },
          });
          gsap.fromTo(
            step.querySelector("[data-step-line]"),
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: step, start: "top 85%", end: "top 45%", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="section">
      <div className="shell">
        <SectionLabel index={index} title={p.eyebrow} />
        <SplitHeading
          text={p.title}
          accent={p.accent}
          className="display h-section mt-10 max-w-6xl md:mt-14"
        />

        <div ref={root} className="mt-12 md:mt-20">
          {p.steps.map((step, i) => (
            <article key={step.title} data-step className="relative pb-12 pt-6 md:pb-20 md:pt-8">
              <div className="absolute inset-x-0 top-0 h-px bg-line" aria-hidden>
                <span
                  data-step-line
                  className="block h-full origin-left bg-brand rtl:origin-right"
                />
              </div>
              <div className="flex items-center justify-between text-[0.75rem] font-bold uppercase tracking-[0.12em]">
                <span>{step.title}</span>
                <span className="text-muted">
                  {p.stepLabel} {String(i + 1).padStart(2, "0")} / {String(p.steps.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div
                  className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}
                  data-step-text
                >
                  <span className="display block text-[clamp(4rem,8vw,8rem)] leading-[0.85] text-brand" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-[1.7rem] font-semibold leading-tight tracking-tight md:text-[2.3rem]">
                    {step.tagline}
                  </h3>
                  <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-muted">{step.text}</p>
                  <ul className="flex flex-wrap gap-2 pt-2">
                    {step.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line px-3.5 py-1.5 text-[0.8rem] font-semibold"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  data-step-media
                  className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem] lg:col-span-7 lg:aspect-[16/9]"
                >
                  <Image
                    data-step-img
                    src={processImages[i % processImages.length]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
