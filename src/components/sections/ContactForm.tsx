"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

type Status =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "success"; message: string };

/**
 * No backend is required: the enquiry is handed off to the best channel that
 * is configured (WhatsApp → email → Instagram DM).
 */
export default function ContactForm() {
  const { c } = useLanguage();
  const f = c.contact.form;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({ kind: "error", message: f.required });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ kind: "error", message: f.invalidEmail });
      return;
    }

    const body = [
      c.contact.messageIntro,
      "",
      `${f.name}: ${name}`,
      `${f.email}: ${email}`,
      phone ? `${f.phone.replace(/\s*[(（].*$/, "")}: ${phone}` : null,
      service ? `${f.service}: ${service}` : null,
      "",
      message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    setBusy(true);
    try {
      if (site.whatsapp) {
        window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
        setStatus({ kind: "success", message: f.successWhatsapp });
      } else if (site.email) {
        const subject = `${site.name} — ${name}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus({ kind: "success", message: f.successEmail });
      } else {
        try {
          await navigator.clipboard.writeText(body);
        } catch {
          /* clipboard unavailable — user can still message us manually */
        }
        window.open(site.instagram, "_blank", "noopener");
        setStatus({ kind: "success", message: f.successInstagram });
      }
      form.reset();
    } finally {
      setBusy(false);
    }
  }

  const label = "block text-[0.8rem] font-bold uppercase tracking-[0.12em] text-muted";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{f.name}</span>
          <input name="name" type="text" autoComplete="name" placeholder={f.namePlaceholder} className="field" required />
        </label>
        <label className="block">
          <span className={label}>{f.email}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={f.emailPlaceholder}
            className="field"
            dir="ltr"
            required
          />
        </label>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{f.phone}</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={f.phonePlaceholder}
            className="field"
            dir="ltr"
          />
        </label>
        <label className="block">
          <span className={label}>{f.service}</span>
          <select name="service" defaultValue="" className="field appearance-none">
            <option value="">{f.serviceAny}</option>
            {c.services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className={label}>{f.message}</span>
        <textarea name="message" rows={5} placeholder={f.messagePlaceholder} className="field resize-none" required />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          <span>{busy ? f.sending : f.send}</span>
          <ArrowUpRight className="arrow size-[1.05rem]" strokeWidth={2.2} aria-hidden />
        </button>
        <p
          role="status"
          aria-live="polite"
          className={`text-sm font-semibold ${status.kind === "error" ? "text-red-600" : "text-brand"}`}
        >
          {status.kind !== "idle" ? status.message : ""}
        </p>
      </div>
    </form>
  );
}
