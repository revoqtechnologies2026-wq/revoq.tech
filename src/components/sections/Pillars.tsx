"use client";

import { useRef, type CSSProperties } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";

const ANGLE = 24;

const glows = [
  "radial-gradient(120% 80% at 30% 85%, #ff4fd8 0%, #6816bf 42%, #0d043c 78%)",
  "radial-gradient(120% 80% at 70% 15%, #19b36b 0%, #0b4d3a 40%, #0a0714 78%)",
  "radial-gradient(120% 80% at 25% 20%, #ff6b8a 0%, #8a1f6b 42%, #0d043c 80%)",
  "radial-gradient(120% 80% at 75% 85%, #4f7bff 0%, #2a1a8f 42%, #0a0714 80%)",
];

/**
 * A pinned wheel of cards. While the section is pinned the wheel turns one card at a time
 * (24 degrees each). Below 1024px there is no pin: the cards are a swipeable row.
 */
export default function Pillars({ index = "01" }: { index?: string }) {
  const { c } = useLanguage();
  const w = c.why;
  const root = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section || !wheel.current) return;
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const turns = w.items.length - 1;
        const setScale = () =>
          section.style.setProperty("--ws", String(gsap.utils.clamp(0.6, 1, Math.min(window.innerWidth / 1440, window.innerHeight / 860))));
        setScale();
        window.addEventListener("resize", setScale);

        const length = () => turns * 0.8 * window.innerHeight;
        const pin = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${length()}`,
          pin: true,
          invalidateOnRefresh: true,
        });
        gsap.fromTo(
          wheel.current,
          { rotate: 0 },
          {
            rotate: -ANGLE * turns,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: () => pin.start,
              end: () => pin.end,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
        return () => {
          window.removeEventListener("resize", setScale);
          pin.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [w.items.length] },
  );

  return (
    <section
      ref={root}
      className="on-dark relative overflow-hidden bg-black py-16 text-white lg:h-[100svh] lg:py-0"
      style={{ "--ws": 1 } as CSSProperties}
    >
      <div className="shell relative z-10 lg:pt-[calc(var(--header-h)+1.5rem)]">
        <SectionLabel index={index} title={w.eyebrow} />
        <div className="mt-8 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading
            text={w.title}
            accent={w.accent}
            className="display h-section-sm lg:col-span-7"
          />
          <p className="max-w-xl text-lg font-medium leading-snug opacity-80 lg:col-span-5 lg:justify-self-end">
            {w.text}
          </p>
        </div>
      </div>

      {/* Mobile: swipeable row. Desktop: the wheel, centred far below the cards. */}
      <div
        dir="ltr"
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-0 lg:mt-0 lg:block lg:snap-none lg:overflow-hidden lg:p-0"
      >
        <div
          ref={wheel}
          className="contents lg:absolute lg:left-1/2 lg:top-[calc(42svh_+_(22rem_+_80rem)_*_var(--ws))] lg:block lg:size-0 lg:will-change-transform"
        >
          {w.items.map((item, i) => (
            <div
              key={item.title}
              className="shrink-0 snap-center max-lg:w-[78vw] lg:absolute lg:left-0 lg:top-0 lg:size-0 lg:origin-top-left lg:rotate-[calc(var(--i)*24deg)]"
              style={{ "--i": i } as CSSProperties}
            >
              <article
                className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-white/10 p-6 max-lg:w-full lg:absolute lg:aspect-auto lg:h-[calc(22rem*var(--ws))] lg:w-[calc(19.5rem*var(--ws))] lg:-translate-x-1/2 lg:-translate-y-[calc((22rem+80rem)*var(--ws))] lg:p-6"
                style={{ background: glows[i % glows.length] }}
              >
                <h3 className="display text-[2rem] leading-[1.02] md:text-[2.6rem] lg:text-[calc(2.5rem*var(--ws))]">
                  {item.title}
                </h3>
                <p className="text-[1rem] font-medium leading-snug opacity-90 lg:text-[calc(1rem*var(--ws))]">
                  {item.text}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
