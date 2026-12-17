"use client";

import { useRef } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { bandImages } from "@/lib/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import ButtonLink from "@/components/ui/ButtonLink";

const tilt = [-9, 5, -4, 8, -6, 4];
const lift = [40, -10, 30, -30, 20, -5];

/**
 * Dark showcase: a headline that sharpens word by word, and a row of tilted
 * project cards that straighten and slide sideways as the section scrolls by.
 * Images are never hidden at start, so nothing waits on JavaScript to paint.
 */
export default function Showcase() {
  const { c } = useLanguage();
  const s = c.showcase;
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-sc-word]", {
          opacity: 0,
          y: 24,
          filter: "blur(14px)",
          duration: 1,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-sc-title]", start: "top 82%", once: true },
        });
        gsap.from("[data-sc-play]", {
          scale: 0.7,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "[data-sc-title]", start: "top 70%", once: true },
        });
      });
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        {
          const cards = gsap.utils.toArray<HTMLElement>("[data-sc-card]");
          const scrollTrigger = {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          };
          gsap.fromTo(track.current, { xPercent: 4 }, { xPercent: -14, ease: "none", scrollTrigger });
          cards.forEach((card, i) => {
            gsap.to(card, { rotate: tilt[i] * 0.25, y: lift[i] * -0.5, ease: "none", scrollTrigger });
          });
        }
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="on-dark relative overflow-hidden bg-brand-deep py-20 text-white md:py-28">
      <div className="orb orb-b" aria-hidden />
      <div className="shell relative z-10 flex flex-col items-center text-center">
        <span className="text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-[#b98cff]">
          {s.eyebrow}
        </span>
        <h2
          data-sc-title
          className="display h-section mt-5 max-w-[16ch] [text-wrap:balance] md:max-w-[20ch]"
        >
          {s.title.split(" ").map((w, i) => (
            <span key={i} data-sc-word className="inline-block">
              {w}
              {"\u00A0"}
            </span>
          ))}
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <span data-sc-play className="inline-flex">
            <ButtonLink href="/service" variant="light" arrow={false}>
              <span className="inline-flex items-center gap-2.5">
                <Play className="size-4 fill-current" aria-hidden />
                {s.play}
              </span>
            </ButtonLink>
          </span>
          <ButtonLink href="/service" variant="ghost-light">
            {s.cta}
          </ButtonLink>
        </div>
      </div>

      <div
        dir="ltr"
        className="relative z-10 mt-14 overflow-x-auto px-4 pb-6 [scrollbar-width:none] max-md:snap-x max-md:snap-mandatory md:mt-20 md:overflow-visible md:px-0 md:pb-0"
      >
        <div ref={track} className="flex w-max gap-4 md:gap-8 md:ps-[6vw]">
          {bandImages.map((src, i) => (
            <figure
              key={i}
              data-sc-card
              className="relative aspect-[4/5] w-[68vw] shrink-0 overflow-hidden rounded-[1.4rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] max-md:snap-center sm:w-[44vw] md:w-[24vw] md:max-w-[26rem]"
              style={{ transform: `rotate(${tilt[i]}deg) translateY(${lift[i]}px)` }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 768px) 26vw, 68vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />
              <figcaption
                dir="auto"
                className="absolute inset-x-5 bottom-5 text-lg font-semibold"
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
