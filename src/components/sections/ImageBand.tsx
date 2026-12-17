"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { bandImages } from "@/lib/images";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Endlessly drifting strip of photos, each tagged with one of the disciplines.
 * It drifts on its own (CSS), and with motion allowed GSAP takes over so it can
 * speed up a little with scroll velocity and rest while off-screen.
 */
export default function ImageBand() {
  const { c } = useLanguage();
  const labels = c.marquee;
  const items = [...bandImages, ...bandImages];
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el || !root.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rtl = document.documentElement.dir === "rtl";
        el.style.animation = "none";
        const drift = gsap.fromTo(
          el,
          { xPercent: rtl ? -50 : 0 },
          { xPercent: rtl ? 0 : -50, ease: "none", duration: 55, repeat: -1 },
        );
        drift.pause();

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? drift.play() : drift.pause()),
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 500, 4);
            gsap.to(drift, { timeScale: boost, duration: 0.25, overwrite: true });
            gsap.to(drift, { timeScale: 1, duration: 1.4, delay: 0.25 });
          },
        });

        const slow = () => gsap.to(drift, { timeScale: 0, duration: 0.6, overwrite: true });
        const resume = () => gsap.to(drift, { timeScale: 1, duration: 0.8, overwrite: true });
        root.current?.addEventListener("pointerenter", slow);
        root.current?.addEventListener("pointerleave", resume);

        return () => {
          trigger.kill();
          drift.kill();
          el.style.animation = "";
          gsap.set(el, { clearProps: "transform" });
          root.current?.removeEventListener("pointerenter", slow);
          root.current?.removeEventListener("pointerleave", resume);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="marquee overflow-hidden py-10 md:py-16" aria-hidden="true" dir="ltr">
      <div ref={track} className="marquee-track" style={{ animationDuration: "55s" }}>
        {items.map((src, i) => (
          <figure
            key={`${src}-${i}`}
            className="relative me-3 aspect-[4/3] w-[15.5rem] shrink-0 md:me-5 overflow-hidden rounded-[1.1rem] bg-mist sm:w-[19rem] md:w-[26rem] md:rounded-[1.5rem]"
          >
            <Image src={src} alt="" fill sizes="(min-width: 768px) 26rem, 18rem" className="object-cover" />
            <figcaption className="absolute start-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-ink backdrop-blur md:start-4 md:top-4">
              {labels[i % labels.length]}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
