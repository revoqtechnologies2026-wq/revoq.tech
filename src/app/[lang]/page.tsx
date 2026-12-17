import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeView from "@/components/views/HomeView";
import JsonLd from "@/components/seo/JsonLd";
import { content } from "@/lib/content";
import { isLanguage, pageMetadata } from "@/lib/seo";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  return pageMetadata({ lang, path: "/", absoluteTitle: true, ...content[lang].seo.home });
}

export default async function HomePage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content[lang].faq.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <HomeView />
    </>
  );
}
