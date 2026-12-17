"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Content, Language } from "@/lib/content";
import { localePath } from "@/lib/seo";

type LanguageContextType = {
  language: Language;
  dir: "ltr" | "rtl";
  /** Copy for the current language (only this language is sent to the browser). */
  c: Content;
  /** Turns a logical path ("/about") into the public URL for the current language. */
  localize: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  language,
  content,
  children,
}: {
  language: Language;
  content: Content;
  children: ReactNode;
}) {
  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      dir: language === "ar" ? "rtl" : "ltr",
      c: content,
      localize: (path) => {
        if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
        const [pathname, hash] = path.split("#");
        return localePath(language, pathname || "/") + (hash ? `#${hash}` : "");
      },
    }),
    [language, content],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
