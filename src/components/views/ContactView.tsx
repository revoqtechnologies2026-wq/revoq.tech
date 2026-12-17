"use client";

import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import Reveal from "@/components/motion/Reveal";

export default function ContactView() {
  const { c } = useLanguage();
  const t = c.contact;

  const channels = [
    {
      key: "ig",
      label: t.instagramLabel,
      value: site.instagramHandle,
      href: site.instagram,
      Icon: Instagram,
      external: true,
    },
    site.email && {
      key: "mail",
      label: t.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
      Icon: Mail,
      external: false,
    },
    site.whatsapp && {
      key: "wa",
      label: t.whatsappLabel,
      value: site.phoneDisplay,
      href: `https://wa.me/${site.whatsapp}`,
      Icon: MessageCircle,
      external: true,
    },
  ].filter(Boolean) as {
    key: string;
    label: string;
    value: string;
    href: string;
    Icon: typeof Instagram;
    external: boolean;
  }[];

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} accent={t.accent} text={t.text} />

      <section className="pb-20 md:pb-32">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgba(60,13,127,0.35)] sm:p-9 md:p-12">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{t.detailsTitle}</h2>
            <ul className="mt-5 space-y-3">
              {channels.map(({ key, label, value, href, Icon, external }) => (
                <li key={key}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-5 rounded-[1.5rem] border border-line bg-white p-5 transition-[border-color,transform,box-shadow] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_30px_60px_-34px_rgba(60,13,127,0.4)] md:p-6"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-tint text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold uppercase tracking-[0.12em] text-muted">
                        {label}
                      </span>
                      <span className="mt-1 block truncate text-lg font-bold tracking-tight" dir="ltr">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-ink/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-brand rtl:-scale-x-100"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-xs font-bold uppercase tracking-[0.16em] text-muted">
              {c.reach.officesTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {c.reach.offices.map((o) => (
                <li key={o.city} className="rounded-[1.5rem] border border-line bg-white p-5 md:p-6">
                  <p className="text-lg font-bold tracking-tight">{o.city}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{o.address}</p>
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
          </Reveal>
        </div>
      </section>
    </>
  );
}
