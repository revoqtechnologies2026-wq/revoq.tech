"use client";

import Link from "@/components/ui/LocalLink";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "@/components/motion/Reveal";
import type { ServiceSlug } from "@/lib/site";

type ServiceCardsProps = {
  exclude?: ServiceSlug;
  /** Show deliverables preview inside each card. */
  detailed?: boolean;
};

export default function ServiceCards({ exclude, detailed = false }: ServiceCardsProps) {
  const { c } = useLanguage();
  const list = c.services.filter((s) => s.slug !== exclude);

  return (
    <Reveal stagger={0.1} className="grid gap-4 md:grid-cols-2 lg:gap-5">
      {list.map((s) => {
        const index = c.services.findIndex((x) => x.slug === s.slug) + 1;
        return (
          <Link
            key={s.slug}
            href={`/service/${s.slug}`}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] md:[&:last-child:nth-child(odd)]:col-span-2 border border-line bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_34px_70px_-34px_rgba(60,13,127,0.4)] md:min-h-[17rem] md:p-9"
          >
            <div
              className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-brand-tint opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
              aria-hidden
            />
            <div className="relative flex items-start justify-between">
              <span className="text-sm font-bold tabular-nums text-brand">
                {String(index).padStart(2, "0")}
              </span>
              <span className="grid size-11 place-items-center rounded-full border border-line bg-white transition-colors duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <ArrowUpRight
                  className="size-[1.1rem] transition-transform duration-500 group-hover:rotate-45 rtl:-scale-x-100"
                  aria-hidden
                />
                <span className="sr-only">{c.servicesSection.learnMore}</span>
              </span>
            </div>

            <div className="relative mt-12">
              <h3 className="display text-[1.8rem] md:text-[2.1rem]">{s.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{s.short}</p>
              {detailed && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.deliverables.slice(0, 3).map((d) => (
                    <li
                      key={d}
                      className="rounded-full bg-mist px-3.5 py-1.5 text-[0.8rem] font-semibold text-brand-mid"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Link>
        );
      })}
    </Reveal>
  );
}
