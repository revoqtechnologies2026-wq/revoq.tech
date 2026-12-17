import type { Metadata } from "next";
import LegalView from "@/components/views/LegalView";
import { content } from "@/lib/content";
import { isLanguage, pageMetadata } from "@/lib/seo";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  return pageMetadata({ lang, path: "/terms-of-service", ...content[lang].seo.terms });
}

export default function TermsPage() {
  return <LegalView doc="terms" />;
}
