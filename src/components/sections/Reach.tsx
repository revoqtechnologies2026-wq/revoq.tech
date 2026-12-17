"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

/** Industries served, GCC countries and office contacts. */
export default function Reach({ index = "08" }: { index?: string }) {
  const { c } = useLanguage();
  const r = c.reach;
  const head = "text-[0.72rem] font-bold uppercase tracking-[0.12em] text-muted";

  return (
    <section className="section bg-mist">
      <div className="shell">
        <SectionLabel index={index} title={r.eyebrow} />

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SplitHeading text={r.title} accent={r.accent} className="display h-section" />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:pt-4">
            <p className="text-lg font-medium leading-snug text-muted md:text-xl">{r.text}</p>
          </Reveal>
        </div>

        <Reveal stagger={0.1} className="mt-12 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
          <div className="rounded-[1.5rem] bg-white p-6 md:p-8">
            <h3 className={head}>{r.industriesTitle}</h3>
            <ul className="mt-5 space-y-2.5 text-lg font-semibold">
              {r.industries.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.5rem] bg-white p-6 md:p-8">
            <h3 className={head}>{r.locationsTitle}</h3>
            <ul className="mt-5 space-y-2.5 text-lg font-semibold">
              {r.countries.map((x) => (
                <li key={x.code} className="flex items-center gap-3">
                  <span className="w-7 text-xs font-bold text-brand" dir="ltr">
                    {x.code}
                  </span>
                  {x.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.5rem] bg-white p-6 md:p-8">
            <h3 className={head}>{r.officesTitle}</h3>
            <ul className="mt-5 space-y-5">
              {r.offices.map((o) => (
                <li key={o.city}>
                  <p className="text-lg font-semibold">{o.city}</p>
                  <p className="text-sm leading-relaxed text-muted">{o.address}</p>
                  {o.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, "")}`}
                      dir="ltr"
                      className="block w-fit py-0.5 text-sm font-semibold transition-colors hover:text-brand"
                    >
                      {p}
                    </a>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
