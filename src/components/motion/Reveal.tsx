"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, NO_MOTION } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  y?: number;
  /** Animate each direct child in sequence instead of the wrapper. */
  stagger?: number;
};

/**
 * Fades + lifts content into view once, on scroll. Quiet by design.
 * With `stagger`, each direct child is revealed one after another.
 */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  y = 28,
  stagger,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger ? Array.from(el.children) : el;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        if (stagger) {
          // Each child is revealed as it reaches the viewport, so tall lists (e.g. service rows)
          // animate while they are actually visible. Children entering together are staggered.
          gsap.set(targets, { opacity: 0, y });
          ScrollTrigger.batch(targets as Element[], {
            start: "top 92%",
            once: true,
            interval: 0.12,
            batchMax: 6,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.95,
                delay,
                stagger,
                ease: "power3.out",
                clearProps: "transform",
                overwrite: "auto",
              }),
          });
          return;
        }
        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });
      mm.add(NO_MOTION, () => {
        gsap.set(targets, { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const attrs = stagger ? { "data-reveal-group": "" } : { "data-reveal": "" };
  return (
    <Tag ref={ref} className={className} {...attrs}>
      {children}
    </Tag>
  );
}
