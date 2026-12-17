"use client";

import { useRef } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { bandImages } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

const tilt = [-7, 4, -3, 6, -5, 3];
const lift = [36, -8, 26, -24, 16, -4];

/**
 * Light showcase in the same language as the other sections: numbered label, big heading,
 * rounded cards. The photo cards start tilted, straighten and slide sideways as the
 * section scrolls by. Images are never hidden at start, so nothing waits on JavaScript.
 */
export default function Showcase({ index = "02" }: { index?: string }) {
  const { c } = useLanguage();
  const s = c.showcase;
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-sc-card]");
        const scrollTrigger = {
          trigger: track.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        };
        gsap.fromTo(track.current, { xPercent: 3 }, { xPercent: -16, ease: "none", scrollTrigger });
        cards.forEach((card, i) => {
          gsap.to(card, { rotate: tilt[i] * 0.2, y: lift[i] * -0.4, ease: "none", scrollTrigger });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section relative overflow-hidden bg-mist">
      <div className="orb orb-b" aria-hidden />
      <div className="shell relative z-10">
        <SectionLabel index={index} title={s.eyebrow} />

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <SplitHeading text={s.title} accent={s.accent} className="display h-section" />
          </div>
          <Reveal className="flex flex-col gap-6 lg:col-span-4 lg:pb-3">
            <p className="text-lg font-medium leading-snug text-muted md:text-xl">{s.text}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/service" variant="primary" arrow={false}>
                <span className="inline-flex items-center gap-2.5">
                  <Play className="size-4 fill-current" aria-hidden />
                  {s.play}
                </span>
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                {s.cta}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        dir="ltr"
        className="relative z-10 mt-12 overflow-x-auto px-4 pb-8 pt-6 [scrollbar-width:none] max-md:snap-x max-md:snap-mandatory md:mt-16 md:overflow-visible md:px-0 md:pb-4"
      >
        <div ref={track} className="flex w-max gap-4 md:gap-7 md:ps-[65px]">
          {bandImages.map((src, i) => (
            <figure
              key={i}
              data-sc-card
              className="relative aspect-[4/5] w-[72vw] shrink-0 overflow-hidden rounded-[1.5rem] bg-white shadow-[0_34px_70px_-38px_rgba(60,13,127,0.55)] ring-1 ring-line max-md:snap-center sm:w-[46vw] md:w-[22vw] md:max-w-[22rem] md:rounded-[1.9rem]"
              style={{ transform: `rotate(${tilt[i]}deg) translateY(${lift[i]}px)` }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 768px) 22vw, 72vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/10 to-transparent" />
              <span className="absolute start-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.72rem] font-bold tabular-nums text-brand-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <figcaption
                dir="auto"
                className="display absolute inset-x-5 bottom-5 text-[1.45rem] leading-[1.08] text-white md:text-[1.6rem]"
              >
                {c.marquee[i]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
