"use client";

import { useRef, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import SplitHeading from "@/components/motion/SplitHeading";
import ButtonLink from "@/components/ui/ButtonLink";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
  const { c } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const orbs = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // The glows drift a little with the pointer (desktop only).
      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        if (!orbs.current) return;
        const xTo = gsap.quickTo(orbs.current, "x", { duration: 1.4, ease: "power3.out" });
        const yTo = gsap.quickTo(orbs.current, "y", { duration: 1.4, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          xTo((e.clientX / window.innerWidth - 0.5) * 70);
          yTo((e.clientY / window.innerHeight - 0.5) * 50);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      // The headline block eases up and softens as the page scrolls away from it.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        if (!copy.current || !section.current) return;
        gsap.to(copy.current, {
          yPercent: -6,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: "+=80%",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative isolate pb-6 md:pb-10">
      {/* Decorative colour glows */}
      <div ref={orbs} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 overflow-clip">
          <div className="orb orb-a -top-[18%] end-[-12%] size-[34rem] md:size-[48rem]" />
          <div className="orb orb-b start-[-14%] top-[34%] size-[26rem] md:size-[36rem]" />
        </div>
      </div>

      <div className="shell">
        <div
          ref={copy}
          className="flex flex-col pt-[calc(var(--header-h)+1rem)] will-change-transform md:pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[100svh] lg:pb-10"
        >
          {/* Label row */}
          <div
            className="hero-in flex flex-wrap items-center justify-between gap-3"
            style={delay(0.05)}
          >
            <p className="eyebrow !text-[0.72rem] !tracking-[0.1em]">{c.hero.eyebrow}</p>
            <a
              href={site.instagram}
              dir="ltr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] backdrop-blur transition-colors hover:border-brand hover:text-brand"
            >
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              {c.hero.badge}
            </a>
          </div>

          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            text={c.hero.title}
            accent={c.hero.accent}
            className="display hero-title h-hero mt-6 md:mt-12 lg:my-auto lg:py-8"
          />

          <div className="mt-8 grid gap-8 md:mt-12 lg:mt-0 lg:grid-cols-12 lg:items-end">
            <div
              className="hero-in hidden items-center gap-4 text-sm font-bold uppercase tracking-[0.1em] text-muted lg:col-span-5 lg:flex"
              style={delay(0.45)}
            >
              <span
                className="grid size-11 place-items-center rounded-full bg-ink text-white"
                aria-hidden
              >
                <ArrowDown className="nudge size-4" />
              </span>
              {c.hero.scroll}
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <p
                className="hero-in max-w-2xl text-[1.1rem] font-medium leading-snug tracking-tight text-ink md:text-[1.45rem] md:leading-[1.3] xl:text-[1.6rem]"
                style={delay(0.4)}
              >
                {c.hero.text}
              </p>
              <div className="hero-in mt-7 flex flex-col gap-3 sm:flex-row md:mt-8" style={delay(0.55)}>
                <ButtonLink href="/service">{c.hero.secondary}</ButtonLink>
                <ButtonLink href="/contact" variant="outline">
                  {c.hero.primary}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
