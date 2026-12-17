"use client";

import Link from "@/components/ui/LocalLink";
import { ArrowLeft, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ServiceSlug } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/motion/Reveal";
import Process from "@/components/sections/Process";
import Faq from "@/components/sections/Faq";
import ServiceCards from "@/components/sections/ServiceCards";
import CtaBand from "@/components/sections/CtaBand";
import ButtonLink from "@/components/ui/ButtonLink";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { serviceImages } from "@/lib/images";

export default function ServiceDetailView({ slug }: { slug: ServiceSlug }) {
  const { c } = useLanguage();
  const service = c.services.find((s) => s.slug === slug);
  if (!service) return null;
  const d = c.serviceDetail;

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.headline}
        text={service.long}
        top={
          <Link
            href="/service"
            className="group inline-flex items-center gap-2 text-sm font-bold text-muted transition-colors hover:text-brand"
          >
            <ArrowLeft
              className="size-4 transition-transform duration-500 group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1"
              aria-hidden
            />
            {d.back}
          </Link>
        }
      >
        <ButtonLink href="/contact">{d.ctaButton}</ButtonLink>
      </PageHero>

      <section className="shell pb-2 md:pb-4">
        <ParallaxImage
          src={serviceImages[slug]}
          alt={service.title}
          priority
          sizes="100vw"
          className="aspect-[16/10] w-full md:aspect-[21/9]"
        />
      </section>

      <section className="section !pt-12 md:!pt-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow={service.title} title={d.deliverablesTitle} />
          </div>
          <Reveal stagger={0.08} className="lg:col-span-7">
            {service.deliverables.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-5 border-b border-line py-6 first:border-t md:py-7"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                  <Check className="size-[1.05rem]" strokeWidth={2.6} aria-hidden />
                </span>
                <span className="text-lg font-semibold tracking-tight md:text-xl">{item}</span>
                <span className="ms-auto hidden text-sm font-bold tabular-nums text-ink/25 sm:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <div className="bg-mist">
        <Process />
      </div>

      <Faq title={d.faqTitle} eyebrow="FAQ" items={service.faqs} />

      <section className="section bg-mist !py-16 md:!py-24">
        <div className="shell">
          <SectionHeader eyebrow={c.nav.services} title={d.otherTitle} className="mb-10 md:mb-14" />
          <ServiceCards exclude={slug} />
        </div>
      </section>

      <CtaBand title={d.ctaTitle} accent="" text={d.ctaText} button={d.ctaButton} />
    </>
  );
}
