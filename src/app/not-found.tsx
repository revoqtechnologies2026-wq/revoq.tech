import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Page not found",
  robots: { index: false },
};

// Shown for URLs outside /en and /ar (everything inside them uses the localized 404).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="grid min-h-dvh place-items-center px-4 text-center">
          <div>
            <h1 className="display text-[3rem]">Page not found</h1>
            <p className="mt-4 text-muted">The page you are looking for does not exist or has moved.</p>
            <Link href="/" className="btn btn-primary mt-8 inline-flex">
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
