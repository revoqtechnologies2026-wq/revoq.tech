"use client";

import { useRef, type CSSProperties } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

const ANGLE = 15;

const glows = [
  "radial-gradient(120% 80% at 30% 85%, #ff4fd8 0%, #6816bf 42%, #0d043c 78%)",
  "radial-gradient(120% 80% at 70% 15%, #19b36b 0%, #0b4d3a 40%, #0a0714 78%)",
  "radial-gradient(120% 80% at 25% 20%, #ff6b8a 0%, #8a1f6b 42%, #0d043c 80%)",
  "radial-gradient(120% 80% at 75% 85%, #4f7bff 0%, #2a1a8f 42%, #0a0714 80%)",
];

/**
 * A pinned wheel of cards with no heading, only the cards. While pinned the wheel turns
 * one card at a time. With reduced motion there is no pin and the cards are a swipeable row.
 */
export default function Pillars() {
  const { c } = useLanguage();
  const items = c.pillars.items;
  const root = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section || !wheel.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const turns = items.length - 1;
        const setScale = () => {
          const w = window.innerWidth;
          const h = window.innerHeight;
          const ws = w < 768 ? Math.min(gsap.utils.clamp(0.62, 1, w / 490), h / 900) : gsap.utils.clamp(0.6, 1.15, Math.min(w / 1440, h / 820));
          section.style.setProperty("--ws", String(ws));
        };
        setScale();
        window.addEventListener("resize", setScale);

        const length = () => turns * 0.5 * window.innerHeight;
        const pin = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${length()}`,
          pin: true,
          invalidateOnRefresh: true,
        });
        gsap.fromTo(
          wheel.current,
          { rotate: ANGLE * turns * 0.5 },
          {
            rotate: -ANGLE * turns * 0.5,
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
    { scope: root, dependencies: [items.length] },
  );

  return (
    <section
      ref={root}
      aria-label={c.pillars.label}
      className="relative overflow-hidden bg-white py-14 text-white motion-safe:h-[100svh] motion-safe:py-0"
      style={{ "--ws": 1 } as CSSProperties}
    >
      <h2 className="sr-only text-ink">{c.pillars.label}</h2>
      {/* Reduced motion: swipeable row. Otherwise: the wheel, centred far below the cards. */}
      <div
        dir="ltr"
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] motion-safe:absolute motion-safe:inset-0 motion-safe:block motion-safe:snap-none motion-safe:overflow-hidden motion-safe:p-0"
      >
        <div
          ref={wheel}
          className="contents motion-safe:absolute motion-safe:left-1/2 motion-safe:top-[calc(50svh_+_96rem_*_var(--ws))] motion-safe:block motion-safe:size-0 motion-safe:will-change-transform"
        >
          {items.map((item, i) => (
            <div
              key={item.title}
              className="shrink-0 snap-center w-[72vw] max-w-[20rem] motion-safe:absolute motion-safe:left-0 motion-safe:top-0 motion-safe:size-0 motion-safe:origin-top-left motion-safe:rotate-[calc((var(--i)_-_3.5)*15deg)]"
              style={{ "--i": i } as CSSProperties}
            >
              <article
                className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-white/10 p-6 w-full motion-safe:absolute motion-safe:aspect-auto motion-safe:h-[calc(24rem*var(--ws))] motion-safe:w-[calc(20.5rem*var(--ws))] motion-safe:-translate-x-1/2 motion-safe:-translate-y-[calc(108rem*var(--ws))] motion-safe:rounded-[calc(1.6rem*var(--ws))] motion-safe:p-[calc(1.6rem*var(--ws))]"
                style={{ background: glows[i % glows.length] }}
              >
                <h3 className="display text-[2rem] leading-[1.02] motion-safe:text-[calc(2.4rem*var(--ws))]">
                  {item.title}
                </h3>
                <p className="text-[1rem] font-medium leading-snug opacity-90 motion-safe:text-[calc(1rem*var(--ws))]">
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
