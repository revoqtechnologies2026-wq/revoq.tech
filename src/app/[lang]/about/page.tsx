import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";
import { content } from "@/lib/content";
import { isLanguage, pageMetadata } from "@/lib/seo";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  return pageMetadata({ lang, path: "/about", ...content[lang].seo.about });
}

export default function AboutPage() {
  return <AboutView />;
}
