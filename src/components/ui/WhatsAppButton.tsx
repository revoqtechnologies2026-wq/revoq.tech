"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";

/** Fixed bottom-right WhatsApp chat button (always on the physical right, in both languages). */
export default function WhatsAppButton() {
  const { c } = useLanguage();
  if (!site.whatsapp) return null;

  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(c.contact.whatsappMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${c.contact.whatsappCta} ${site.phoneDisplay}`}
      className="whatsapp-fab group fixed bottom-4 right-4 z-30 flex h-14 items-center gap-0 rounded-full bg-[#0f7a40] pl-[0.95rem] pr-[0.95rem] text-white shadow-[0_14px_34px_-10px_rgba(18,140,74,0.75)] transition-[background-color,transform,padding] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:bg-[#0c6a37] focus-visible:bg-[#0c6a37] sm:bottom-6 sm:right-6 sm:hover:pr-5"
      dir="ltr"
    >
      <span className="relative grid size-[1.65rem] place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/30 [animation-duration:2.6s]" aria-hidden />
        <svg viewBox="0 0 32 32" className="relative size-[1.65rem] fill-current" aria-hidden="true" focusable="false">
          <path d="M16.02 3C8.84 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.72A13 13 0 0 0 16.02 29C23.19 29 29 23.17 29 16S23.19 3 16.02 3Zm0 23.8c-1.95 0-3.86-.53-5.53-1.52l-.4-.24-3.98 1.02 1.06-3.88-.26-.4A10.77 10.77 0 0 1 5.2 16c0-5.96 4.86-10.8 10.82-10.8S26.8 10.04 26.8 16 21.98 26.8 16.02 26.8Zm5.93-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.1-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.21-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62a9.8 9.8 0 0 1-1.82-2.26c-.19-.33 0-.5.14-.67.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.1-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.5 5.56 4.92.78.33 1.38.53 1.85.68.78.25 1.49.21 2.05.13.63-.1 1.92-.78 2.19-1.54.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[0.92rem] font-semibold opacity-0 transition-[max-width,opacity,margin] duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:ms-2.5 group-hover:max-w-[12rem] group-hover:opacity-100 group-focus-visible:ms-2.5 group-focus-visible:max-w-[12rem] group-focus-visible:opacity-100">
        {c.contact.whatsappCta}
      </span>
    </a>
  );
}
