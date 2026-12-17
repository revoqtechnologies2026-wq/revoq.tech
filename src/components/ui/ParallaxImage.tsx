"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type ParallaxImageProps = {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Parallax travel in percent of the image height (each direction). */
  strength?: number;
  /** Optional overlay content (labels etc.). */
  children?: React.ReactNode;
};

/** Rounded image frame: reveals on scroll and drifts slightly inside its frame. */
export default function ParallaxImage({
  src,
  alt = "",
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  strength = 7,
  children,
}: ParallaxImageProps) {
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = frame.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 6% 12% 6% round 1.5rem)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
            opacity: 1,
            duration: 1.3,
            ease: "power4.out",
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
        gsap.fromTo(
          el.querySelector("[data-parallax-img]"),
          { yPercent: -strength },
          {
            yPercent: strength,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: frame },
  );

  return (
    <div
      ref={frame}
      data-reveal
      className={`relative overflow-hidden rounded-[1.25rem] bg-mist md:rounded-[1.75rem] ${className}`}
    >
      <div data-parallax-img className="absolute -inset-y-[9%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      {children}
    </div>
  );
}
