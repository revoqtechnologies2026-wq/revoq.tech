"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { localePath, stripLocale } from "@/lib/seo";

/**
 * Segmented EN | عربي switch. Real links (one URL per language), so it works without
 * JavaScript and both language versions are crawlable. Always laid out left-to-right.
 */
export default function LanguageSwitch({ className = "" }: { className?: string }) {
  const { language, c } = useLanguage();
  const pathname = usePathname();
  const logical = stripLocale(pathname);
  const isAr = language === "ar";

  const base =
    "relative z-10 grid h-full w-[2.9rem] place-items-center rounded-full text-[0.8rem] font-bold transition-colors duration-300 sm:w-[3.2rem]";

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={c.nav.languageAria}
      className={`relative inline-flex h-11 items-center rounded-full bg-mist p-1 ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-1 left-1 w-[2.9rem] rounded-full bg-ink shadow-[0_6px_16px_-6px_rgba(10,7,20,0.55)] transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] sm:w-[3.2rem] ${
          isAr ? "translate-x-full" : "translate-x-0"
        }`}
      />
      <Link
        href={localePath("en", logical)}
        hrefLang="en"
        lang="en"
        aria-current={!isAr ? "true" : undefined}
        className={`${base} ${!isAr ? "text-white" : "text-ink/70 hover:text-ink"}`}
      >
        EN
      </Link>
      <Link
        href={localePath("ar", logical)}
        hrefLang="ar"
        lang="ar"
        aria-current={isAr ? "true" : undefined}
        className={`${base} ${isAr ? "text-white" : "text-ink/70 hover:text-ink"}`}
        style={{ fontFamily: "var(--font-arabic), sans-serif" }}
      >
        عربي
      </Link>
    </div>
  );
}
