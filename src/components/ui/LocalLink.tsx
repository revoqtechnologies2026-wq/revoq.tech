"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/** next/link that keeps the visitor in their current language (/ar/... for Arabic). */
export default function LocalLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const { localize } = useLanguage();
  return <Link href={localize(href)} {...props} />;
}
