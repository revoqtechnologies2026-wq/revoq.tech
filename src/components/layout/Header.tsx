"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Instagram } from "lucide-react";
import Link from "@/components/ui/LocalLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { stripLocale } from "@/lib/seo";
import { getLenis } from "@/lib/lenis";
import ButtonLink from "@/components/ui/ButtonLink";
import LanguageSwitch from "./LanguageSwitch";

export default function Header() {
  const { c } = useLanguage();
  const pathname = stripLocale(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  const links = [
    { href: "/", label: c.nav.home },
    { href: "/service", label: c.nav.services },
    { href: "/about", label: c.nav.about },
    { href: "/contact", label: c.nav.contact },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Hairline + blur once the page scrolls; slide away when scrolling down, return on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const delta = y - last;
      setScrolled(y > 12);
      if (y < 120) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6) last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu timeline (built once, played / reversed on toggle).
  useGSAP(
    () => {
      if (!panel.current) return;
      const items = panel.current.querySelectorAll("[data-menu-item]");
      tl.current = gsap
        .timeline({ paused: true })
        .set(panel.current, { visibility: "visible" })
        .fromTo(
          panel.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power4.inOut" },
        )
        .fromTo(
          items,
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power3.out" },
          "-=0.35",
        );
      tl.current.eventCallback("onReverseComplete", () => {
        gsap.set(panel.current, { visibility: "hidden" });
      });
    },
    { scope: root },
  );

  useEffect(() => {
    if (!tl.current) return;
    if (open) {
      tl.current.timeScale(1).play();
    } else {
      tl.current.timeScale(1.7).reverse();
    }
    document.body.style.overflow = open ? "hidden" : "";
    if (open) getLenis()?.stop();
    else getLenis()?.start();

    // Escape closes the menu and returns focus to the toggle button.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, [open]);

  // Close the menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div ref={root}>
      {/* The header bar keeps the same left-to-right layout in English and Arabic. */}
      <header
        dir="ltr"
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,transform] duration-500 [transition-timing-function:var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled && !open
            ? "border-b border-line bg-white/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
        style={{ height: "var(--header-h)" }}
      >
        <div className="shell flex h-full items-center justify-between gap-4">
          <Link href="/" aria-label={c.a11y.homeLink} className="shrink-0">
            <Image
              src="/brand/logo-horizontal.png"
              alt=""
              width={785}
              height={240}
              priority
              sizes="(min-width: 768px) 144px, 131px"
              className="h-10 w-auto md:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={c.a11y.primaryNav}>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className="nav-pill"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitch />

            <div className="hidden lg:block">
              <ButtonLink href="/contact" className="!h-11 !px-5 !text-[0.9rem]">
                {c.nav.cta}
              </ButtonLink>
            </div>

            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? c.nav.close : c.nav.menu}
              className="relative grid size-11 place-items-center rounded-full bg-mist lg:hidden"
            >
              <span
                className={`absolute h-0.5 w-[1.15rem] rounded-full bg-ink transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                  open ? "rotate-45" : "-translate-y-[0.3rem]"
                }`}
              />
              <span
                className={`absolute h-0.5 w-[1.15rem] rounded-full bg-ink transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                  open ? "-rotate-45" : "translate-y-[0.3rem]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        ref={panel}
        id="mobile-menu"
        className="invisible fixed inset-0 z-40 flex flex-col bg-white lg:hidden"
        style={{ paddingTop: "var(--header-h)" }}
      >
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <nav className="shell relative flex flex-1 flex-col justify-center gap-1" aria-label={c.nav.menu}>
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              data-menu-item
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className="group flex items-baseline gap-4 border-b border-line py-5"
            >
              <span className="text-sm font-bold tabular-nums text-brand">0{i + 1}</span>
              <span
                className={`display text-[2.4rem] leading-none ${
                  isActive(l.href) ? "text-brand" : "text-ink"
                }`}
              >
                {l.label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="shell relative flex flex-col gap-4 pb-8 pt-6" data-menu-item>
          <ButtonLink href="/contact" className="w-full" onClick={() => setOpen(false)}>
            {c.nav.cta}
          </ButtonLink>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-muted"
          >
            <Instagram className="size-4" aria-hidden />
            {site.instagramHandle}
          </a>
        </div>
      </div>
    </div>
  );
}
