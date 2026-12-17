import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/views/ServiceDetailView";
import JsonLd from "@/components/seo/JsonLd";
import { content } from "@/lib/content";
import { absoluteUrl, isLanguage, localePath, pageMetadata } from "@/lib/seo";
import { languages, serviceSlugs, site, type ServiceSlug } from "@/lib/site";

type Params = Promise<{ lang: string; slug: string }>;

const isSlug = (slug: string): slug is ServiceSlug =>
  (serviceSlugs as readonly string[]).includes(slug);

export function generateStaticParams() {
  return languages.flatMap((lang) => serviceSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLanguage(lang)) return {};
  const service = content[lang].services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    lang,
    path: `/service/${slug}`,
    title: service.title,
    description: service.short + " " + service.long.split(". ")[0] + ".",
  });
}

export default async function ServicePage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (!isLanguage(lang) || !isSlug(slug)) notFound();
  const c = content[lang];
  const service = c.services.find((s) => s.slug === slug);
  if (!service) notFound();
  const url = absoluteUrl(localePath(lang, `/service/${slug}`));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.long,
            url,
            serviceType: service.title,
            inLanguage: lang,
            provider: { "@type": "Organization", name: site.name, url: site.url },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: c.nav.home, item: absoluteUrl(localePath(lang)) },
              {
                "@type": "ListItem",
                position: 2,
                name: c.nav.services,
                item: absoluteUrl(localePath(lang, "/service")),
              },
              { "@type": "ListItem", position: 3, name: service.title, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <ServiceDetailView slug={slug} />
    </>
  );
}
