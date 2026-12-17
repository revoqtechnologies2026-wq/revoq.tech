import type { ServiceSlug } from "./site";

/**
 * Self-hosted photography (served from /public/images and optimized by next/image).
 * Replace the files — or point these ids at your own photos — whenever you have real work to show.
 */
export const img = (id: string) => `/images/${id}.jpg`;

export const heroImages = [
  img("1522071820081-009f0129c71c"), // team working together
  img("1517694712202-14dd9538aa97"), // laptop with code
  img("1556742049-0cfed4f6a45d"), // online shop checkout
];

/** Same order as `content.marquee`. */
export const bandImages = [
  img("1461749280684-dccba630e2f6"), // custom
  img("1460925895917-afdab827c52f"), // dynamic
  img("1472851294608-062f824d29cc"), // e-commerce
  img("1504384308090-c894fdcc538d"), // corporate
  img("1512941937669-90a1b58e7e9c"), // responsive
  img("1547658719-da2b51169166"), // landing pages
];

export const serviceImages: Record<ServiceSlug, string> = {
  "custom-websites": img("1498050108023-c5249f4df085"),
  "dynamic-websites": img("1551288049-bebda4e38f71"),
  "ecommerce-websites": img("1563013544-824ae1b704d3"),
  "corporate-websites": img("1504384308090-c894fdcc538d"),
  "landing-pages": img("1559028012-481c04fa702d"),
};

export const processImages = [
  img("1542744173-8e7e53415bb0"), // plan: workshop
  img("1519389950473-47ba0277781c"), // design: laptops & notes
  img("1551434678-e076c223a692"), // build: developers
  img("1600880292203-757bb62b4baf"), // launch: celebrating
];

export const aboutImages = [
  img("1522071820081-009f0129c71c"),
  img("1556761175-5973dc0f32e7"),
  img("1531482615713-2afd69097998"),
];
