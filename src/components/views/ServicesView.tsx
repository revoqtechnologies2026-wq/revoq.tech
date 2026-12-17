"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import PageHero from "@/components/sections/PageHero";
import ServiceCards from "@/components/sections/ServiceCards";
import Process from "@/components/sections/Process";
import CtaBand from "@/components/sections/CtaBand";

export default function ServicesView() {
  const { c } = useLanguage();
  const p = c.servicesPage;

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} accent={p.accent} text={p.text} />
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <ServiceCards detailed />
        </div>
      </section>
      <div className="bg-mist">
        <Process />
      </div>
      <CtaBand />
    </>
  );
}
