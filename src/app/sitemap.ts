import type { MetadataRoute } from "next";
import { absoluteUrl, localePath } from "@/lib/seo";
import { languages, serviceSlugs } from "@/lib/site";

const pages = ["/", "/service", "/about", "/contact", "/privacy-policy", "/terms-of-service"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [...pages, ...serviceSlugs.map((slug) => `/service/${slug}`)];

  return paths.flatMap((path) =>
    languages.map((lang) => ({
      url: absoluteUrl(localePath(lang, path)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/service/") ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(languages.map((l) => [l, absoluteUrl(localePath(l, path))])),
      },
    })),
  );
}
