"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { Check, Mail, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";
import { getLenis } from "@/lib/lenis";

const DELAY_MS = 6000;
const KEY = "revoq-enquiry-seen";
const QUIET_MS = 24 * 60 * 60 * 1000;

/**
 * Enquiry popup, shown once the visitor has been on the site for 6 seconds.
 * Phones get a bottom sheet that slides up; larger screens get a centred two-panel dialog.
 * It stays away for a day after it is closed or sent, and never shows on the contact page.
 */
export default function EnquiryPopup() {
  const { c, language } = useLanguage();
  const p = c.popup;
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [when, setWhen] = useState("");
  const dialog = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const onContact = /^\/(ar\/)?contact\/?$/.test(pathname ?? "");

  const close = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* storage blocked: it simply may show again next visit */
    }
    window.setTimeout(() => setMounted(false), 500);
  }, []);

  // Show after 6 seconds, unless seen in the last day.
  useEffect(() => {
    if (onContact) return;
    try {
      const seen = Number(localStorage.getItem(KEY) ?? 0);
      if (seen && Date.now() - seen < QUIET_MS) return;
    } catch {
      /* ignore */
    }
    const id = window.setTimeout(() => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      // Two frames so the closed state paints first and the transition can run.
      requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    }, DELAY_MS);
    return () => window.clearTimeout(id);
  }, [onContact]);

  // Lock page scroll, move focus in, close on Escape, keep Tab inside.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLElement>("input")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !dialog.current) return;
      const items = dialog.current.querySelectorAll<HTMLElement>(
        "a[href],button:not([disabled]),input,select,textarea",
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
      lenis?.start();
      lastFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  const lines = [
    p.hello,
    name.trim() ? `${p.imName} ${name.trim()}.` : null,
    service ? `${p.imNeed}: ${service}.` : null,
    when ? `${p.imWhen}: ${when}.` : null,
    phone.trim() ? `${p.imPhone}: ${phone.trim()}` : null,
  ].filter((l): l is string => l !== null);
  const hasInput = Boolean(name.trim() || service || when || phone.trim());
  const body = [...lines, "", p.thanks].join("\n");

  function send(channel: "whatsapp" | "email") {
    if (!name.trim()) {
      setError(p.required);
      dialog.current?.querySelector<HTMLElement>("input")?.focus();
      return;
    }
    if (channel === "whatsapp" && site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} — ${name.trim()}`)}&body=${encodeURIComponent(body)}`;
    }
    close();
  }

  if (!mounted) return null;

  const rise = (d: number) => (open ? { className: "pop-in", style: { "--d": d } as CSSProperties } : { className: "opacity-0" });
  const chip = (active: boolean) =>
    `group relative inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[0.92rem] font-semibold transition-[transform,background-color,color,border-color,box-shadow] duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] active:scale-95 ${
      active
        ? "border-brand bg-brand text-white shadow-[0_10px_24px_-10px_rgba(104,22,191,0.8)] scale-[1.03]"
        : "border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand/50 hover:bg-brand-tint"
    }`;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center md:items-center md:p-6">
      <button
        type="button"
        aria-label={p.close}
        tabIndex={-1}
        onClick={close}
        className={`absolute inset-0 cursor-default bg-brand-deep/55 backdrop-blur-[4px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className={`relative grid max-h-[94svh] w-full overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-white shadow-[0_-30px_80px_-20px_rgba(13,4,60,0.55)] transition-[transform,opacity] duration-[700ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] md:max-h-[90svh] md:max-w-[58rem] md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden md:rounded-[2rem] md:shadow-[0_50px_120px_-30px_rgba(13,4,60,0.6)] ${
          open ? "translate-y-0 opacity-100 md:scale-100" : "translate-y-full opacity-0 md:translate-y-10 md:scale-[0.94]"
        }`}
      >
        <span aria-hidden className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-line md:hidden" />

        <button
          type="button"
          onClick={close}
          aria-label={p.close}
          className="absolute end-3 top-3 z-20 grid size-10 place-items-center rounded-full bg-mist text-ink transition-[background-color,color,transform] duration-300 hover:rotate-90 hover:bg-brand hover:text-white"
        >
          <X className="size-5" aria-hidden />
        </button>

        {/* Live WhatsApp preview (desktop) */}
        <div className="on-dark relative hidden flex-col justify-between overflow-hidden bg-brand-deep p-9 text-white md:flex">
          <div className="orb orb-a" aria-hidden />
          <div className="orb orb-b" aria-hidden />
          <span className="relative z-10 w-fit rounded-full bg-white/12 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] ring-1 ring-white/20">
            {p.badge}
          </span>

          <div className="relative z-10" dir="ltr">
            <p className="mb-3 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white/60">{p.previewTitle}</p>
            <div className="overflow-hidden rounded-[1.4rem] bg-[#0b141a] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
              <div className="flex items-center gap-3 bg-[#1f2c34] px-4 py-3">
                <span className="grid size-9 place-items-center rounded-full bg-white text-[0.8rem] font-extrabold text-brand-deep">R</span>
                <div className="leading-tight">
                  <p className="text-[0.9rem] font-semibold">Revoq Technologies</p>
                  <p className="text-[0.7rem] text-white/60">WhatsApp</p>
                </div>
              </div>
              <div className="min-h-[13rem] bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.04),transparent_60%)] p-4">
                <div
                  key={lines.length}
                  className="ms-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3.5 py-2.5 text-[0.9rem] leading-snug [animation:bubble-in_0.4s_cubic-bezier(0.34,1.56,0.64,1)]"
                  dir={language === "ar" ? "rtl" : "ltr"}
                >
                  {hasInput ? (
                    <>
                      {lines.map((l) => (
                        <p key={l}>{l}</p>
                      ))}
                      <p className="mt-1.5">{p.thanks}</p>
                    </>
                  ) : (
                    <p className="flex items-center gap-1.5 opacity-80">
                      <span className="flex gap-1" aria-hidden>
                        {[0, 1, 2].map((d) => (
                          <span key={d} className="size-1.5 rounded-full bg-white [animation:typing-dot_1.2s_ease-in-out_infinite]" style={{ animationDelay: `${d * 0.15}s` }} />
                        ))}
                      </span>
                      {p.previewTyping}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 pt-4 md:p-10">
          <span {...rise(0)} className={`${rise(0).className} mb-3 inline-block rounded-full bg-brand-tint px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand md:hidden`}>
            {p.badge}
          </span>
          <h2 id="enquiry-title" {...rise(1)} className={`${rise(1).className} display pe-10 text-[1.9rem] leading-[1.05] md:text-[2.4rem]`}>
            {p.title.replace(p.accent, "")}
            <span className="text-brand-gradient">{p.accent}</span>
          </h2>
          <p {...rise(2)} className={`${rise(2).className} mt-3 max-w-md text-[0.98rem] leading-relaxed text-muted`}>{p.text}</p>

          <div className="mt-6 space-y-6">
            <fieldset {...rise(3)} className={rise(3).className}>
              <legend className="mb-3 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-muted">{p.whatLabel}</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={p.whatLabel}>
                {c.services.map((sv) => {
                  const active = service === sv.title;
                  return (
                    <button
                      key={sv.slug}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setService(active ? "" : sv.title)}
                      className={chip(active)}
                    >
                      <Check className={`size-4 transition-[width,opacity,margin] duration-300 ${active ? "-ms-1 w-4 opacity-100" : "-ms-2 w-0 opacity-0"}`} strokeWidth={3} aria-hidden />
                      {sv.title}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset {...rise(4)} className={rise(4).className}>
              <legend className="mb-3 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-muted">{p.whenLabel}</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={p.whenLabel}>
                {p.whens.map((w) => {
                  const active = when === w;
                  return (
                    <button key={w} type="button" role="radio" aria-checked={active} onClick={() => setWhen(active ? "" : w)} className={chip(active)}>
                      {w}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div {...rise(5)} className={`${rise(5).className} grid gap-3 sm:grid-cols-2`}>
              <label className="block">
                <span className="sr-only">{p.name}</span>
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  type="text"
                  autoComplete="name"
                  placeholder={p.namePlaceholder}
                  required
                  aria-invalid={Boolean(error)}
                  className="w-full rounded-2xl border border-line bg-mist px-4 py-3.5 text-[1rem] text-ink transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-[#757188] focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(104,22,191,0.12)] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="sr-only">{p.phone}</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  dir="ltr"
                  placeholder={p.phone}
                  className="w-full rounded-2xl border border-line bg-mist px-4 py-3.5 text-[1rem] text-ink transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-[#757188] focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(104,22,191,0.12)] focus:outline-none"
                />
              </label>
            </div>

            <p role="status" aria-live="polite" className="min-h-5 text-sm font-semibold text-red-600">
              {error}
            </p>

            <div {...rise(6)} className={`${rise(6).className} space-y-3 max-md:sticky max-md:bottom-0 max-md:z-10 max-md:-mx-6 max-md:-mb-6 max-md:bg-white max-md:px-6 max-md:pb-5 max-md:pt-3 max-md:shadow-[0_-14px_22px_-14px_rgba(13,4,60,0.18)]`}>
              <button
                type="button"
                onClick={() => send("whatsapp")}
                className="wa-sheen relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#0f7a40] px-6 py-4 text-[1rem] font-bold text-white shadow-[0_18px_40px_-16px_rgba(18,140,74,0.9)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#0c6a37] active:scale-[0.98]"
              >
                <svg viewBox="0 0 32 32" className="size-6 fill-current" aria-hidden="true" focusable="false">
                  <path d="M16.02 3C8.84 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.72A13 13 0 0 0 16.02 29C23.19 29 29 23.17 29 16S23.19 3 16.02 3Zm0 23.8c-1.95 0-3.86-.53-5.53-1.52l-.4-.24-3.98 1.02 1.06-3.88-.26-.4A10.77 10.77 0 0 1 5.2 16c0-5.96 4.86-10.8 10.82-10.8S26.8 10.04 26.8 16 21.98 26.8 16.02 26.8Zm5.93-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.1-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.21-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62a9.8 9.8 0 0 1-1.82-2.26c-.19-.33 0-.5.14-.67.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.1-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.5 5.56 4.92.78.33 1.38.53 1.85.68.78.25 1.49.21 2.05.13.63-.1 1.92-.78 2.19-1.54.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38Z" />
                </svg>
                {p.whatsapp}
              </button>
              <div className="flex items-center justify-between gap-3 text-[0.9rem] font-semibold">
                <button type="button" onClick={() => send("email")} className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-brand">
                  <Mail className="size-4" aria-hidden />
                  {p.email}
                </button>
                <button type="button" onClick={close} className="text-muted transition-colors hover:text-ink">
                  {p.later}
                </button>
              </div>
              <p className="text-xs text-muted">{p.note}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
