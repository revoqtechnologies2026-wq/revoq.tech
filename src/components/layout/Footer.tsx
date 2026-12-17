"use client";

import Link from "@/components/ui/LocalLink";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";

export default function Footer() {
  const { c } = useLanguage();
  const year = new Date().getFullYear();

  const explore = [
    { href: "/", label: c.nav.home },
    { href: "/service", label: c.nav.services },
    { href: "/about", label: c.nav.about },
    { href: "/contact", label: c.nav.contact },
  ];

  const colTitle = "mb-5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white/65";
  const linkCls =
    "group inline-flex items-center gap-1.5 py-1.5 text-[1.02rem] font-medium text-white/85 transition-colors hover:text-white";

  const mail = site.email ? `mailto:${site.email}` : site.instagram;
  const mailLabel = site.email || site.instagramHandle;

  return (
    <footer className="on-dark relative overflow-hidden bg-[#08021f] text-white">
      <div
        className="pointer-events-none absolute -top-48 end-[-12rem] size-[40rem] rounded-full bg-brand/35 blur-[150px]"
        aria-hidden
      />
      <div className="shell relative pt-16 md:pt-24">
        <Reveal className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a
              href={mail}
              {...(site.email ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex items-center gap-2 border-b-2 border-white pb-1 text-[1.5rem] font-semibold tracking-tight transition-colors hover:border-white/50 hover:text-white/80 md:text-[2rem]"
              dir="ltr"
            >
              {mailLabel}
              <ArrowUpRight className="size-5 md:size-6" aria-hidden />
            </a>
            <p className="mt-8 max-w-sm text-[1.35rem] font-medium leading-snug text-white/65 md:text-[1.6rem]">
              {c.footer.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">{c.footer.offer}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:ps-16">
            <div>
              <h2 className={colTitle}>{c.footer.explore}</h2>
              <ul>
                {explore.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={colTitle}>{c.footer.services}</h2>
              <ul>
                {c.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/service/${s.slug}`} className={linkCls}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className={colTitle}>{c.footer.connect}</h2>
              <ul>
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    {c.contact.instagramLabel}
                    <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
                  </a>
                </li>
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className={linkCls}>
                      {c.contact.emailLabel}
                    </a>
                  </li>
                )}
                {site.whatsapp && (
                  <li>
                    <a
                      href={`https://wa.me/${site.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkCls}
                    >
                      {c.contact.whatsappLabel}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-white/12 pt-10">
          <h2 className={colTitle}>{c.footer.offices}</h2>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.reach.offices.map((o) => (
              <li key={o.city} className="text-white/85">
                <p className="font-semibold text-white">{o.city}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{o.address}</p>
                {o.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s/g, "")}`}
                    dir="ltr"
                    className="block w-fit py-0.5 text-sm font-medium transition-colors hover:text-white"
                  >
                    {p}
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </div>

        {/* Giant wordmark, cropped at the bottom like an editorial sign-off */}
        <div
          className="relative mt-16 select-none md:mt-24"
          aria-hidden
          dir="ltr"
        >
          <p
            className="display translate-y-[14%] whitespace-nowrap text-center font-bold leading-[0.8] tracking-[-0.06em] text-white"
            style={{ fontSize: "clamp(5rem, 26.5vw, 30rem)", fontFamily: "var(--font-urbanist), Arial, sans-serif" }}
          >
            REVOQ
          </p>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#08021f] to-transparent" />
        </div>
      </div>

      <div className="relative border-t border-white/12 bg-[#08021f]">
        <div className="shell flex flex-col gap-4 py-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. {c.footer.rights}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="inline-block py-2 transition-colors hover:text-white">
              {c.footer.privacy}
            </Link>
            <Link href="/terms-of-service" className="inline-block py-2 transition-colors hover:text-white">
              {c.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
