import type { Metadata } from "next";
import LegalView from "@/components/views/LegalView";
import { content } from "@/lib/content";
import { isLanguage, pageMetadata } from "@/lib/seo";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  return pageMetadata({ lang, path: "/privacy-policy", ...content[lang].seo.privacy });
}

export default function PrivacyPage() {
  return <LegalView doc="privacy" />;
}
