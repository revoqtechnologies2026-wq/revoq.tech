import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";
import { content } from "@/lib/content";
import { isLanguage, pageMetadata } from "@/lib/seo";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  return pageMetadata({ lang, path: "/contact", ...content[lang].seo.contact });
}

export default function ContactPage() {
  return <ContactView />;
}
