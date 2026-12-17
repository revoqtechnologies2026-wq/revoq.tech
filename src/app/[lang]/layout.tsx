import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Readex_Pro, Urbanist } from "next/font/google";
import LayoutShell from "@/components/layout/LayoutShell";
import JsonLd from "@/components/seo/JsonLd";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { content, type Language } from "@/lib/content";
import { isLanguage, localePath } from "@/lib/seo";
import { languages, site } from "@/lib/site";

// Urbanist is the brand typeface (Arial / sans-serif as fallback). It has no Arabic
// glyphs, so Arabic uses Readex Pro (see globals.css). Readex is only fetched on Arabic pages.
const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

const arabic = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const t = content[lang].seo.home;
  return {
    metadataBase: new URL(site.url),
    title: { default: t.title, template: `%s | ${site.name}` },
    description: t.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: "technology",
    formatDetection: { telephone: false, email: false, address: false },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    icons: {
      icon: [{ url: "/brand/icon-512.png", type: "image/png" }],
      apple: [{ url: "/brand/apple-icon.png", sizes: "180x180" }],
    },
    manifest: "/manifest.webmanifest",
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const language: Language = lang;
  const c = content[language];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/icon-512.png`,
      slogan: site.tagline,
      description: c.seo.home.description,
      sameAs: [site.instagram],
      ...(site.whatsapp && {
        telephone: `+${site.whatsapp}`,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+${site.whatsapp}`,
            contactType: "sales",
            availableLanguage: ["English", "Arabic"],
          },
        ],
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}${localePath(language)}`,
      name: site.name,
      inLanguage: language,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ];

  return (
    <html
      lang={language}
      dir={language === "ar" ? "rtl" : "ltr"}
      className={`${urbanist.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Lets CSS hide scroll-animated elements only when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {c.a11y.skip}
        </a>
        <JsonLd data={jsonLd} />
        <LanguageProvider language={language} content={c}>
          <LayoutShell>{children}</LayoutShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
