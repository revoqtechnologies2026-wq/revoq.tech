"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import Header from "./Header";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";
import ScrollProgress from "./ScrollProgress";
import dynamic from "next/dynamic";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const EnquiryPopup = dynamic(() => import("@/components/ui/EnquiryPopup"), { ssr: false });

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Page height changes between pages and languages — re-measure scroll triggers.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => window.clearTimeout(id);
  }, [pathname]);

  // Always start a new page at the top.
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <EnquiryPopup />
    </>
  );
}
