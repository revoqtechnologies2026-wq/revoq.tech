import type { Metadata } from "next";
import { content, type Language } from "./content";
import { languages, site } from "./site";

export const isLanguage = (value: string): value is Language =>
  (languages as readonly string[]).includes(value);

/** Public URL path for a logical path ("/about") in a given language. English has no prefix. */
export function localePath(lang: Language, path = "/"): string {
  if (lang === "en") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

/** Removes a leading /en or /ar segment so the remainder is the language-neutral path. */
export function stripLocale(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

type PageMetaInput = {
  lang: Language;
  path: string;
  title: string;
  description: string;
  /** Home uses the full title without the "| Revoq Technologies" suffix. */
  absoluteTitle?: boolean;
};

export function pageMetadata({ lang, path, title, description, absoluteTitle }: PageMetaInput): Metadata {
  const url = localePath(lang, path);
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: localePath("en", path),
        ar: localePath("ar", path),
        "x-default": localePath("en", path),
      },
    },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: lang === "ar" ? "ar_AR" : "en_US",
      alternateLocale: lang === "ar" ? "en_US" : "ar_AR",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

export const absoluteUrl = (path: string) => `${site.url}${path}`;

export const getContent = (lang: Language) => content[lang];
