"use client";

import { Fragment, useRef, type CSSProperties, type ElementType } from "react";
import { gsap, useGSAP, MOTION_OK, NO_MOTION } from "@/lib/gsap";

type SplitHeadingProps = {
  text: string;
  /** A trailing phrase of `text` that gets the brand gradient. */
  accent?: string;
  as?: ElementType;
  className?: string;
  /** Play right away with pure CSS (hero / above the fold) instead of waiting for scroll. */
  immediate?: boolean;
  delay?: number;
};

/**
 * Word-by-word masked reveal. Splits on words (never letters) so Arabic
 * keeps its letter joining intact. Above-the-fold headings animate with CSS only,
 * so the text is painted without waiting for JavaScript.
 */
export default function SplitHeading({
  text,
  accent,
  as: Tag = "h2",
  className = "",
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  const accentStart = accent && text.endsWith(accent) ? text.length - accent.length : -1;
  let cursor = 0;
  const words = text.split(" ").map((word) => {
    const start = cursor;
    cursor += word.length + 1;
    return { word, isAccent: accentStart >= 0 && start >= accentStart };
  });

  useGSAP(
    () => {
      if (immediate) return;
      const el = ref.current;
      if (!el) return;
      const targets = el.querySelectorAll(".split-word");
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          targets,
          { yPercent: 120, autoAlpha: 1 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 1.05,
            delay,
            stagger: 0.07,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
      mm.add(NO_MOTION, () => {
        gsap.set(targets, { yPercent: 0, autoAlpha: 1 });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [text, immediate] },
  );

  return (
    <Tag ref={ref} className={className}>
      {words.map(({ word, isAccent }, i) => (
        <Fragment key={`${text}-${i}`}>
          <span className="split-mask">
            <span
              className={`split-word${immediate ? " split-now" : ""}${isAccent ? " text-brand-gradient" : ""}`}
              style={immediate ? ({ "--i": i, "--d": `${delay}s` } as CSSProperties) : undefined}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
