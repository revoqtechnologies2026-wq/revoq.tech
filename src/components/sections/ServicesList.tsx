"use client";

import Link from "@/components/ui/LocalLink";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { serviceImages } from "@/lib/images";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

export default function ServicesList({ index = "03" }: { index?: string }) {
  const { c } = useLanguage();
  const s = c.servicesSection;

  return (
    <section className="section">
      <div className="shell">
        <SectionLabel index={index} title={s.eyebrow} />

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-9">
            <SplitHeading text={s.title} accent={s.accent} className="display h-section" />
          </div>
          <Reveal className="flex items-end lg:col-span-3 lg:justify-end">
            <Link href="/service" className="link-underline">
              {s.viewAll}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <Reveal stagger={0.08} className="mt-12 border-t border-line md:mt-20">
          {c.services.map((service, i) => (
            <Link
              key={service.slug}
              href={`/service/${service.slug}`}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-5 border-b border-line py-7 transition-colors duration-500 hover:bg-mist/70 md:grid-cols-12 md:gap-x-6 md:py-10"
            >
              <span className="text-sm font-bold tabular-nums text-muted transition-colors duration-500 group-hover:text-brand md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="display text-[1.7rem] leading-[1.05] transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-2 rtl:group-hover:-translate-x-2 md:col-span-4 md:text-[clamp(1.75rem,0.6rem+1.9vw,2.5rem)]">
                {service.title}
              </h3>

              <span className="col-start-3 row-start-1 grid size-12 place-items-center rounded-full border border-line bg-white transition-colors duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white md:col-span-1 md:col-start-12 md:size-14 md:justify-self-end">
                <ArrowUpRight
                  className="size-5 transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:rotate-45 rtl:-scale-x-100"
                  aria-hidden
                />
                <span className="sr-only">{s.learnMore}</span>
              </span>

              {/* Photo */}
              <div className="relative col-span-3 row-start-2 aspect-[16/10] overflow-hidden rounded-[1.1rem] bg-mist md:col-span-3 md:col-start-9 md:row-start-1 md:aspect-[4/3] md:rounded-[1.25rem]">
                <Image
                  src={serviceImages[service.slug]}
                  alt={service.title}
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.08]"
                />
              </div>

              <div className="col-span-3 row-start-3 md:col-span-3 md:col-start-6 md:row-start-1">
                <p className="max-w-md text-[1rem] font-medium leading-snug text-muted md:text-[1.05rem]">
                  {service.short}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.deliverables.slice(0, 2).map((d) => (
                    <li key={d} className="tag">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
