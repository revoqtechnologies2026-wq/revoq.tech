"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type SectionLabelProps = {
  index: string;
  title: string;
  className?: string;
};

/** "(01) ......... SECTION NAME" with a hairline that draws itself in on scroll. */
export default function SectionLabel({ index, title, className = "" }: SectionLabelProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const line = root.current?.querySelector(".label-line");
      if (!line) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: "power3.inOut",
            scrollTrigger: { trigger: root.current, start: "top 92%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`label-row ${className}`}>
      <span>({index})</span>
      <span>{title}</span>
      <span className="label-line" aria-hidden />
    </div>
  );
}
