import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicesView from "@/components/views/ServicesView";
import JsonLd from "@/components/seo/JsonLd";
import { content } from "@/lib/content";
import { absoluteUrl, isLanguage, localePath, pageMetadata } from "@/lib/seo";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  return pageMetadata({ lang, path: "/service", ...content[lang].seo.services });
}

export default async function ServicesPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const c = content[lang];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: c.seo.services.title,
          itemListElement: c.services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.title,
            url: absoluteUrl(localePath(lang, `/service/${s.slug}`)),
          })),
        }}
      />
      <ServicesView />
    </>
  );
}
