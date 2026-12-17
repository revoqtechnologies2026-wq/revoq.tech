# Revoq Technologies website

Website-development studio site: custom, dynamic, e-commerce, corporate and landing-page websites.

Next.js 15 (App Router, fully static) · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis smooth scroll.
Bilingual — English at `/…`, Arabic (RTL) at `/ar/…` — each language has its own crawlable URL.
Fonts: Urbanist (Arial fallback) for English, Readex Pro for Arabic. The header bar is always left-to-right.

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build (every page is prerendered)
npm start        # serve the production build
```

## Where things live

- `src/lib/site.ts` – company details (name, Instagram, optional email / WhatsApp via env vars, see `.env.example`) and the list of website types (service slugs)
- `src/lib/content.ts` – **all copy in English and Arabic**, including SEO titles/descriptions, services, process, FAQ and the Work section
- `src/lib/images.ts` – which photo goes where; photos live in `public/images` (self-hosted, optimized by `next/image`)
- `src/app/[lang]` – all pages; `next.config.js` rewrites unprefixed English URLs (`/about`) to `/en/about`
- `src/lib/seo.ts` – canonical + hreflang metadata helpers · `src/components/seo/JsonLd.tsx` – structured data (Organization, WebSite, Service, FAQ, Breadcrumb)
- `src/components/sections` – page sections · `src/components/views` – page compositions
- `src/components/motion` – GSAP reveal / split-text primitives · `src/components/layout/SmoothScroll.tsx` – Lenis (loaded when the browser is idle)
- `src/app/globals.css` – design tokens (colors from the logo), container padding (65px / 45px / 16px)

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` to the real domain (canonical URLs, sitemap, social previews).
- Replace the sample photos in `public/images` and the example projects in the Work section of `content.ts` with real work.
- Optionally set `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_WHATSAPP` so the contact form and footer show them.
