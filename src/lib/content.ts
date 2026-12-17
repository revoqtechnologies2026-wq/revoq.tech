import type { ServiceSlug } from "./site";

export type Language = "en" | "ar";

export type WorkCategory = "custom" | "dynamic" | "ecommerce" | "corporate" | "landing";

type Faq = { q: string; a: string };

type Service = {
  slug: ServiceSlug;
  title: string;
  short: string;
  headline: string;
  long: string;
  deliverables: string[];
  faqs: Faq[];
};

type PageMeta = { title: string; description: string };

const en = {
  seo: {
    home: {
      title: "Revoq Technologies | Website Development: Custom, Dynamic & E-commerce",
      description:
        "Revoq Technologies builds fast, secure, search-friendly websites — custom websites, dynamic web platforms, e-commerce stores, corporate sites and landing pages. English & Arabic.",
    } as PageMeta,
    services: {
      title: "Website Development Services",
      description:
        "Custom websites, dynamic websites, e-commerce stores, corporate websites and landing pages — every type of website your business needs, built fast, secure and search-ready.",
    } as PageMeta,
    about: {
      title: "About",
      description:
        "Revoq Technologies is a website development studio for ambitious businesses — design, engineering and SEO under one roof.",
    } as PageMeta,
    contact: {
      title: "Contact",
      description:
        "Tell Revoq Technologies about your website project — custom, dynamic, e-commerce or corporate — and get a clear next step.",
    } as PageMeta,
    privacy: {
      title: "Privacy Policy",
      description: "How Revoq Technologies collects, uses and protects information.",
    } as PageMeta,
    terms: {
      title: "Terms of Service",
      description: "The terms that apply when you use the Revoq Technologies website.",
    } as PageMeta,
  },
  a11y: {
    skip: "Skip to main content",
    primaryNav: "Primary",
    footerNav: "Footer",
    homeLink: "Revoq Technologies — home",
  },
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    cta: "Start a project",
    menu: "Menu",
    close: "Close",
    languageAria: "Switch language to Arabic",
  },
  hero: {
    eyebrow: "Website Development Studio",
    badge: "@revoq_technologies",
    title: "Technology That Works. Digital Growth That Matters.",
    accent: "Digital Growth That Matters.",
    text: "Custom software, smarter websites and measurable growth for GCC businesses.",
    primary: "Start a project",
    secondary: "Explore website types",
    scroll: "Scroll to explore",
  },
  intro: {
    label: "About Revoq",
    statement:
      "Revoq Technologies is a website development studio for ambitious businesses. We design and build fast, secure and beautifully crafted websites — from custom-coded brand sites to dynamic web platforms and full online stores.",
    link: "More about us",
    stats: [
      { value: "5", label: "Website types" },
      { value: "4", label: "Step process" },
      { value: "2", label: "Languages · EN & AR" },
      { value: "1", label: "Accountable team" },
    ],
  },
  showcase: {
    eyebrow: "Selected work",
    title: "Websites people remember and customers use.",
    accent: "customers use.",
    text: "From custom brand sites to online stores, every project is built to look sharp, load fast and win business.",
    play: "Play showreel",
    cta: "See our work",
  },
  marquee: [
    "Custom Websites",
    "Dynamic Websites",
    "E-commerce Stores",
    "Corporate Websites",
    "Responsive Design",
    "Landing Pages",
  ],
  servicesSection: {
    eyebrow: "What we build",
    title: "Every kind of website. One team that builds it right.",
    accent: "builds it right.",
    viewAll: "All website types",
    learnMore: "Learn more",
  },
  work: {
    label: "Selected work",
    title: "Work built to perform.",
    accent: "perform.",
    text: "A look at the kinds of websites we build — from custom brand sites to dynamic platforms and online stores.",
    filters: {
      all: "All",
      custom: "Custom",
      dynamic: "Dynamic",
      ecommerce: "E-commerce",
      corporate: "Corporate",
      landing: "Landing page",
    },
    cta: "Start a project like this",
    items: [
      {
        category: "custom" as WorkCategory,
        image: "1487058792275-0ad4aaf24ca7",
        title: "Custom Brand Website",
        text: "A hand-coded, animation-rich website designed from scratch around a single brand.",
        tags: ["Next.js", "Custom design", "Animation"],
      },
      {
        category: "dynamic" as WorkCategory,
        image: "1460925895917-afdab827c52f",
        title: "Business Web Platform",
        text: "A dynamic platform with user accounts, live dashboards and an admin panel to manage everything.",
        tags: ["Dashboard", "Database", "Admin panel"],
      },
      {
        category: "ecommerce" as WorkCategory,
        image: "1441986300917-64674bd600d8",
        title: "Fashion E-commerce Store",
        text: "A fast online store with product filtering, secure checkout and live inventory.",
        tags: ["Catalogue", "Payments", "Inventory"],
      },
      {
        category: "ecommerce" as WorkCategory,
        image: "1556742049-0cfed4f6a45d",
        title: "Local Retail Online Shop",
        text: "Online ordering with delivery and click-and-collect for a neighbourhood retailer.",
        tags: ["Orders", "Delivery", "Payments"],
      },
      {
        category: "corporate" as WorkCategory,
        image: "1522202176988-66273c2fd55f",
        title: "Corporate Company Website",
        text: "A clean multi-page company site, in English and Arabic, with a CMS the team updates on its own.",
        tags: ["CMS", "SEO", "Bilingual"],
      },
      {
        category: "landing" as WorkCategory,
        image: "1496171367470-9ed9a91ea931",
        title: "Campaign Landing Page",
        text: "A focused one-page site built to capture leads and measure every click.",
        tags: ["Lead capture", "Tracking", "A/B ready"],
      },
    ],
  },
  popup: {
    badge: "Free consultation",
    title: "Let's plan your website.",
    accent: "website.",
    text: "Pick what you need. We reply on WhatsApp within one working day.",
    whatLabel: "What do you need?",
    whenLabel: "When do you need it?",
    whens: ["As soon as possible", "Within a month", "Just exploring"],
    name: "Your name",
    namePlaceholder: "Your name",
    phone: "Phone (optional)",
    phonePlaceholder: "+971 50 000 0000",
    whatsapp: "Continue on WhatsApp",
    email: "Email instead",
    later: "Maybe later",
    close: "Close",
    required: "Please add your name.",
    note: "No spam. We only use your details to reply.",
    previewTitle: "Your message",
    previewTyping: "Choose an option to start your message",
    hello: "Hello Revoq Technologies,",
    imName: "My name is",
    imNeed: "I am interested in",
    imWhen: "Timeline",
    imPhone: "Phone",
    thanks: "Thank you.",
  },
  pillars: {
    label: "Why Revoq",
    items: [
      { title: "Speed first", text: "Every website is tuned for Core Web Vitals, so pages load instantly on any device." },
      { title: "Built to be found", text: "Clean semantic code and structured data give you a strong SEO foundation from day one." },
      { title: "Secure and reliable", text: "Modern frameworks, secure hosting and careful testing keep your site and data safe." },
      { title: "Easy to manage", text: "A site your team can update without a developer, and a partner who stays after launch." },
      { title: "Perfect on every screen", text: "Designed mobile-first and tested on phones, tablets, laptops and large displays." },
      { title: "Bilingual by design", text: "English and Arabic with full right-to-left layouts, built in from the start." },
      { title: "A clear, honest process", text: "Four simple steps, regular updates and no surprises from kickoff to launch." },
      { title: "Support after launch", text: "Updates, fixes and improvements from the same team that built your website." },
    ],
  },
  why: {
    eyebrow: "Why Revoq",
    title: "Built with craft. Measured by results.",
    accent: "results.",
    text: "We pair sharp engineering with clear thinking, so your website is fast, secure and genuinely useful to your customers and your team.",
    items: [
      {
        title: "Speed first",
        text: "Speed is a feature. Every website we build is optimized for Core Web Vitals, so pages load instantly on any device.",
      },
      {
        title: "Built to be found",
        text: "Clean semantic code, fast pages and structured data give you a strong SEO foundation from the day you launch.",
      },
      {
        title: "Secure and reliable",
        text: "Modern frameworks, secure hosting setups and careful testing keep your website and your customers' data safe.",
      },
      {
        title: "Easy to manage",
        text: "You get a site your team can update without a developer — and a partner who stays around after launch.",
      },
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "A simple process that keeps projects moving.",
    accent: "moving.",
    stepLabel: "Step",
    steps: [
      {
        title: "Plan",
        tagline: "We listen before we build.",
        text: "We learn your business, audience and goals, then define the pages, features and the smartest path to launch.",
        tags: ["Goals", "Sitemap", "Scope"],
      },
      {
        title: "Design",
        tagline: "Shape it before we code it.",
        text: "Wireframes and visual design for desktop and mobile, shaped around your brand and your customers' journey.",
        tags: ["Wireframes", "UI design", "Prototype"],
      },
      {
        title: "Build",
        tagline: "Engineer it properly.",
        text: "Clean, fast, accessible code with regular previews, so you see your website take shape every step of the way.",
        tags: ["Development", "CMS", "Testing"],
      },
      {
        title: "Launch",
        tagline: "Go live, then keep improving.",
        text: "Launch with SEO and analytics in place, then keep measuring and improving with ongoing support.",
        tags: ["SEO", "Analytics", "Support"],
      },
    ],
  },
  cta: {
    eyebrow: "Let's build",
    title: "Have a website idea? Let's talk.",
    accent: "talk.",
    text: "Tell us what you are working on. We will come back with honest advice and a clear next step.",
    button: "Start a project",
    secondary: "Follow on Instagram",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    items: [
      {
        q: "What types of websites do you build?",
        a: "We build custom websites, dynamic websites and web platforms, e-commerce stores, corporate websites, landing pages and portfolios — all responsive, fast and search-ready.",
      },
      {
        q: "What is the difference between a static and a dynamic website?",
        a: "A static website shows the same fixed pages to every visitor. A dynamic website is driven by a database and can show personalised content, handle user accounts, bookings or orders, and be managed through an admin panel.",
      },
      {
        q: "How much does a website cost?",
        a: "It depends on the type of website, the number of pages and the features you need. After a short discovery conversation we send a clear, itemised proposal so there are no surprises.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A landing page can be ready in days, a corporate website usually takes a few weeks, and custom or e-commerce projects take longer. We agree a timeline with milestones before we start.",
      },
      {
        q: "Will I be able to edit the website myself?",
        a: "Yes. We set up a content management system so your team can update pages, products and posts without a developer.",
      },
      {
        q: "Do you build Arabic and bilingual websites?",
        a: "Yes. We build English, Arabic and bilingual websites with proper right-to-left layouts, Arabic typography and language-specific SEO.",
      },
    ] as Faq[],
  },
  servicesPage: {
    eyebrow: "Services",
    title: "Every type of website your business needs.",
    accent: "needs.",
    text: "From a single landing page to a full online store — five types of website, built by one accountable team.",
  },
  serviceDetail: {
    back: "All website types",
    deliverablesTitle: "What's included",
    faqTitle: "Common questions",
    otherTitle: "Explore other website types",
    ctaTitle: "Ready to start?",
    ctaText: "Share a few details about your website and we will get back to you with next steps.",
    ctaButton: "Talk to us",
  },
  services: [
    {
      slug: "custom-websites",
      title: "Custom Websites",
      short: "Hand-crafted websites designed and coded around your brand.",
      headline: "A website that looks and works like nobody else's.",
      long: "No templates, no compromises. We design and code your website from scratch — unique layouts, smooth animations and clean, fast code — so your brand stands out and your site is easy to grow.",
      deliverables: [
        "Bespoke UI and brand-led design",
        "Hand-coded, modern front-end (Next.js / React)",
        "Smooth animations and interactions",
        "Reusable component system",
        "Core Web Vitals and SEO optimization",
      ],
      faqs: [
        {
          q: "Why choose a custom website over a template?",
          a: "A custom website is built around your brand and goals, loads faster because it carries no unused code, and can grow with your business without hitting a template's limits.",
        },
        {
          q: "Can a custom website still be edited by my team?",
          a: "Yes. We connect it to a content management system so your team can update content without touching the code.",
        },
        {
          q: "Do you handle hosting and launch?",
          a: "We take care of deployment, domain setup, SSL and launch checks, and can recommend and configure fast, secure hosting.",
        },
      ],
    },
    {
      slug: "dynamic-websites",
      title: "Dynamic Websites",
      short: "Data-driven websites with databases, user accounts and admin panels.",
      headline: "Websites that work as hard as you do.",
      long: "When a website needs to do more than show pages — user logins, dashboards, bookings, listings or search — it needs to be dynamic. We build database-driven websites and web platforms, with an admin panel you control.",
      deliverables: [
        "Database-driven pages and content",
        "User accounts, roles and dashboards",
        "Admin panel and content management",
        "Bookings, listings, search and filters",
        "APIs and third-party integrations",
      ],
      faqs: [
        {
          q: "What makes a website dynamic?",
          a: "A dynamic website pulls content from a database and responds to each user — showing personalised pages, saving data, and letting you manage content through an admin panel.",
        },
        {
          q: "Can you add features to my existing website?",
          a: "Yes. We can extend an existing website with logins, forms, dashboards or integrations instead of rebuilding it from scratch.",
        },
        {
          q: "How do you keep a dynamic website secure?",
          a: "Security is part of the architecture — authentication, role-based access, validated input, encrypted data and regular dependency updates.",
        },
      ],
    },
    {
      slug: "ecommerce-websites",
      title: "E-commerce Websites",
      short: "Online stores built to sell: fast, secure and easy to run.",
      headline: "An online store that sells while you sleep.",
      long: "We build e-commerce websites on a proven platform or fully custom — with product catalogues, secure payments, delivery options and a back office that is simple to manage.",
      deliverables: [
        "Product catalogue, search and filtering",
        "Secure cart, checkout and payments",
        "Orders, inventory and shipping setup",
        "Customer accounts, discounts and coupons",
        "Analytics and conversion tracking",
      ],
      faqs: [
        {
          q: "Should my store be custom or on an existing platform?",
          a: "We recommend what fits your catalogue size, budget and growth plans — a proven e-commerce platform for speed to market, or a custom build when you need full control.",
        },
        {
          q: "Which payment methods can you integrate?",
          a: "We integrate the major card, wallet and local payment gateways available in your market, and set up secure, PCI-friendly checkout flows.",
        },
        {
          q: "Will my store be fast and mobile friendly?",
          a: "Yes. Most shoppers browse on their phones, so every store is designed mobile-first and optimized for speed and conversion.",
        },
      ],
    },
    {
      slug: "corporate-websites",
      title: "Corporate Websites",
      short: "Professional company websites that build trust and generate leads.",
      headline: "Make a strong first impression, every time.",
      long: "Your company website is often the first thing a client sees. We build professional, fast and trustworthy corporate websites that explain what you do, showcase your work and make it easy to get in touch.",
      deliverables: [
        "Multi-page company websites",
        "Services, portfolio and team pages",
        "Lead and contact forms",
        "English, Arabic and bilingual (RTL) support",
        "Easy-to-use CMS for your team",
      ],
      faqs: [
        {
          q: "How many pages does a corporate website need?",
          a: "Typically a home page, services, about, portfolio or case studies, and contact — but we scope it to your business, not a fixed formula.",
        },
        {
          q: "Can the website be in English and Arabic?",
          a: "Yes. We build bilingual websites with true right-to-left layouts, Arabic typography and separate, search-friendly URLs for each language.",
        },
        {
          q: "Can you redesign our current website?",
          a: "Absolutely. We audit what you have, keep what works, and redesign the rest — protecting the search rankings you already have.",
        },
      ],
    },
    {
      slug: "landing-pages",
      title: "Landing Pages & Portfolios",
      short: "Focused one-page sites for campaigns, launches and personal brands.",
      headline: "One page. One goal. Real conversions.",
      long: "A great landing page does one thing well. We design and build fast, focused pages for campaigns, product launches and personal or business portfolios — made to capture leads and show your work.",
      deliverables: [
        "Campaign and product landing pages",
        "Personal and business portfolios",
        "Lead capture forms and tracking",
        "A/B-test-ready layouts",
        "Fast turnaround and easy updates",
      ],
      faqs: [
        {
          q: "When should I choose a landing page?",
          a: "When you have one clear goal — a launch, an offer, a campaign or a personal brand — and want a fast, focused page that drives a single action.",
        },
        {
          q: "Can a landing page connect to my CRM or email tool?",
          a: "Yes. We connect forms to your CRM, email marketing or WhatsApp so leads reach you instantly.",
        },
        {
          q: "Can I start with a landing page and grow later?",
          a: "Of course. We build landing pages on a foundation that can grow into a full website when you are ready.",
        },
      ],
    },
  ] as Service[],
  about: {
    eyebrow: "About Revoq",
    title: "A website studio for ambitious businesses.",
    accent: "businesses.",
    text: "Revoq Technologies exists to help businesses grow through better websites. We combine design, engineering and SEO under one roof, so ideas move from concept to launch without friction.",
    storyTitle: "Our approach",
    story: [
      "We believe a website should make business simpler, not more complicated. That is why we start every project by understanding your customers and goals before choosing the tools.",
      "Our team builds with modern, proven technology and a strong eye for detail — from the code underneath to the pixels on screen.",
      "We work as an extension of your team: transparent, responsive and invested in the outcome long after launch.",
    ],
    missionLabel: "Mission",
    mission:
      "To revolutionize the way businesses show up and grow online by delivering fast, reliable and thoughtfully designed websites.",
    visionLabel: "Vision",
    vision:
      "To be the website partner ambitious businesses trust when they are ready to build something that lasts.",
    valuesTitle: "What we stand for",
    values: [
      { title: "Excellence", text: "We sweat the details, because quality shows." },
      { title: "Integrity", text: "Honest advice and transparent work, always." },
      { title: "Innovation", text: "Practical use of new ideas to solve real problems." },
      { title: "Partnership", text: "Your success is how we measure ours." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build your website together.",
    accent: "together.",
    text: "Tell us about your project and we will get back to you with next steps. Prefer a quick chat? Message us on Instagram.",
    form: {
      name: "Your name",
      namePlaceholder: "Jane Doe",
      email: "Email",
      emailPlaceholder: "you@company.com",
      phone: "Phone (optional)",
      phonePlaceholder: "+000 000 000 000",
      service: "Type of website",
      serviceAny: "Select a website type",
      message: "Project details",
      messagePlaceholder: "Tell us about your goals, timeline and anything else we should know…",
      send: "Send message",
      sending: "Opening…",
      required: "Please fill in your name, email and project details.",
      invalidEmail: "Please enter a valid email address.",
      successEmail: "Your email app is opening with the message ready to send.",
      successWhatsapp: "WhatsApp is opening with your message ready to send.",
      successInstagram:
        "Your message was copied. Instagram is opening — paste it into a direct message to us.",
    },
    detailsTitle: "Reach us directly",
    instagramLabel: "Instagram",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Chat on WhatsApp",
    whatsappMessage: "Hello Revoq Technologies, I would like to discuss a website project.",
    messageIntro: "New website enquiry from the Revoq website",
  },
  seoSection: {
    eyebrow: "Revoq Web & SEO",
    title: "SEO-Ready Website Architecture with Smart Keyword & Content Automation",
    text: "We help businesses discover relevant search opportunities, create useful landing pages and maintain SEO content efficiently, with human review of every page before it's published.",
    note: "SEO is a long-term growth channel. We don't promise guaranteed rankings; we deliver a technically sound website and a structured, measurable growth process.",
    button: "Learn more",
    items: [
      { title: "Keyword research", text: "Discover keywords by service, industry, location and intent." },
      { title: "Keyword clustering", text: "Group related keywords into one useful page, not duplicates." },
      { title: "SEO page generation", text: "Drafts with titles, meta descriptions, headings, FAQs and internal links." },
      { title: "Human approval", text: "Every page is reviewed and improved before publishing." },
      { title: "Technical SEO", text: "Clean URLs, canonicals, structured data, XML sitemaps and linking." },
      { title: "Performance monitoring", text: "Track impressions, clicks, rankings, enquiries and conversions." },
    ],
  },
  reach: {
    eyebrow: "Where we work",
    title: "Built for businesses across the GCC.",
    accent: "across the GCC.",
    text: "Custom software, smarter websites and measurable growth for GCC businesses.",
    industriesTitle: "Industries",
    industries: [
      "Real Estate",
      "Trading & Distribution",
      "Healthcare",
      "Retail & Ecommerce",
      "Education",
      "Service Businesses",
    ],
    locationsTitle: "Locations",
    countries: [
      { code: "SA", name: "Saudi Arabia" },
      { code: "AE", name: "United Arab Emirates" },
      { code: "QA", name: "Qatar" },
      { code: "KW", name: "Kuwait" },
      { code: "BH", name: "Bahrain" },
      { code: "OM", name: "Oman" },
    ],
    officesTitle: "Our offices",
    offices: [
      { city: "Dubai", address: "Dubai, United Arab Emirates", phones: ["+971 54 254 5909", "+971 54 487 8929"] },
      { city: "Doha", address: "Doha, Qatar", phones: ["+974 7747 3725"] },
      {
        city: "Valanchery (Delivery Centre)",
        address: "KPM Arcade, Calicut Road, Valanchery, Kerala, India",
        phones: ["+91 99474 00278"],
      },
    ],
  },
  footer: {
    tagline: "Technology That Works. Digital Growth That Matters.",
    offer: "Custom software, smarter websites and measurable growth for GCC businesses.",
    offices: "Offices",
    explore: "Explore",
    services: "Website types",
    connect: "Connect",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  legal: {
    updated: "Last updated",
    privacy: {
      title: "Privacy Policy",
      intro:
        "This policy explains how Revoq Technologies collects, uses and protects information when you use this website or contact us.",
      sections: [
        {
          h: "Information we collect",
          p: "We only collect the information you choose to share with us, such as your name, email address, phone number and project details when you contact us.",
        },
        {
          h: "How we use it",
          p: "We use your information to respond to enquiries, provide and improve our services and communicate about your project. We do not sell your personal information.",
        },
        {
          h: "Third-party services",
          p: "When you choose to contact us through email, WhatsApp or Instagram, your message is handled by those platforms under their own privacy policies.",
        },
        {
          h: "Data protection",
          p: "We take reasonable technical and organizational measures to protect the information you share with us.",
        },
        {
          h: "Your choices",
          p: "You may ask us to access, correct or delete the personal information we hold about you by contacting us.",
        },
        {
          h: "Contact",
          p: "For any privacy-related question, reach out to us through the contact page.",
        },
      ],
    },
    terms: {
      title: "Terms of Service",
      intro:
        "By accessing this website you agree to the following terms. Please read them carefully.",
      sections: [
        {
          h: "Use of this website",
          p: "The content on this website is provided for general information about Revoq Technologies and its services. You agree to use the site lawfully and not to disrupt its operation.",
        },
        {
          h: "Services",
          p: "Specific services are provided under a separate written agreement or proposal that defines scope, timeline and fees. Nothing on this website constitutes a binding offer.",
        },
        {
          h: "Intellectual property",
          p: "The Revoq name, logo, design and content on this website belong to Revoq Technologies and may not be copied or reused without permission.",
        },
        {
          h: "Limitation of liability",
          p: "We make reasonable efforts to keep this website accurate and available, but provide it as is, without warranties of any kind.",
        },
        {
          h: "Changes",
          p: "We may update these terms from time to time. Continued use of the website means you accept the updated terms.",
        },
      ],
    },
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
    button: "Back to home",
  },
};

export type Content = typeof en;

const ar: Content = {
  seo: {
    home: {
      title: "ريفوك تكنولوجيز | تطوير المواقع: مواقع مخصصة وديناميكية ومتاجر إلكترونية",
      description:
        "ريفوك تكنولوجيز تبني مواقع سريعة وآمنة ومهيأة لمحركات البحث — مواقع مخصصة ومنصات ويب ديناميكية ومتاجر إلكترونية ومواقع شركات وصفحات هبوط. بالعربية والإنجليزية.",
    },
    services: {
      title: "خدمات تطوير المواقع",
      description:
        "مواقع مخصصة ومواقع ديناميكية ومتاجر إلكترونية ومواقع شركات وصفحات هبوط — كل أنواع المواقع التي يحتاجها عملك، سريعة وآمنة ومهيأة لمحركات البحث.",
    },
    about: {
      title: "من نحن",
      description:
        "ريفوك تكنولوجيز استوديو لتطوير المواقع للشركات الطموحة — التصميم والهندسة وتحسين محركات البحث تحت سقف واحد.",
    },
    contact: {
      title: "تواصل معنا",
      description:
        "أخبر ريفوك تكنولوجيز عن مشروع موقعك — مخصص أو ديناميكي أو متجر إلكتروني أو موقع شركة — واحصل على خطوة تالية واضحة.",
    },
    privacy: {
      title: "سياسة الخصوصية",
      description: "كيف تجمع ريفوك تكنولوجيز المعلومات وتستخدمها وتحميها.",
    },
    terms: {
      title: "شروط الخدمة",
      description: "الشروط التي تسري عند استخدام موقع ريفوك تكنولوجيز.",
    },
  },
  a11y: {
    skip: "تخطَّ إلى المحتوى الرئيسي",
    primaryNav: "التنقل الرئيسي",
    footerNav: "التذييل",
    homeLink: "ريفوك تكنولوجيز — الرئيسية",
  },
  nav: {
    home: "الرئيسية",
    services: "الخدمات",
    about: "من نحن",
    contact: "تواصل معنا",
    cta: "ابدأ مشروعك",
    menu: "القائمة",
    close: "إغلاق",
    languageAria: "التبديل إلى اللغة الإنجليزية",
  },
  hero: {
    eyebrow: "استوديو تطوير المواقع",
    badge: "@revoq_technologies",
    title: "تقنية تعمل. ونمو رقمي يهم.",
    accent: "ونمو رقمي يهم.",
    text: "برمجيات مخصصة ومواقع أذكى ونمو قابل للقياس لشركات دول الخليج.",
    primary: "ابدأ مشروعك",
    secondary: "استكشف أنواع المواقع",
    scroll: "مرّر للاستكشاف",
  },
  intro: {
    label: "عن ريفوك",
    statement:
      "ريفوك تكنولوجيز استوديو لتطوير المواقع للشركات الطموحة. نصمم ونبني مواقع سريعة وآمنة ومتقنة — من المواقع المخصصة لهوية علامتك إلى منصات الويب الديناميكية والمتاجر الإلكترونية الكاملة.",
    link: "المزيد عنا",
    stats: [
      { value: "5", label: "أنواع مواقع" },
      { value: "4", label: "خطوات عمل" },
      { value: "2", label: "لغتان · عربي وإنجليزي" },
      { value: "1", label: "فريق مسؤول" },
    ],
  },
  showcase: {
    eyebrow: "من أعمالنا",
    title: "مواقع يتذكرها الناس ويستخدمها العملاء.",
    accent: "ويستخدمها العملاء.",
    text: "من المواقع المخصصة إلى المتاجر الإلكترونية، كل مشروع مبني ليبدو متقناً ويعمل بسرعة ويجلب العملاء.",
    play: "شاهد العرض",
    cta: "شاهد أعمالنا",
  },
  marquee: [
    "مواقع مخصصة",
    "مواقع ديناميكية",
    "متاجر إلكترونية",
    "مواقع شركات",
    "تصميم متجاوب",
    "صفحات هبوط",
  ],
  servicesSection: {
    eyebrow: "ما نبنيه",
    title: "كل أنواع المواقع. فريق واحد يبنيها بإتقان.",
    accent: "بإتقان.",
    viewAll: "جميع أنواع المواقع",
    learnMore: "اعرف المزيد",
  },
  work: {
    label: "أعمال مختارة",
    title: "أعمال مبنية لتحقق الأداء.",
    accent: "الأداء.",
    text: "نظرة على أنواع المواقع التي نبنيها — من المواقع المخصصة للعلامات إلى المنصات الديناميكية والمتاجر الإلكترونية.",
    filters: {
      all: "الكل",
      custom: "مخصص",
      dynamic: "ديناميكي",
      ecommerce: "متجر إلكتروني",
      corporate: "شركات",
      landing: "صفحة هبوط",
    },
    cta: "ابدأ مشروعاً مثل هذا",
    items: [
      {
        category: "custom" as WorkCategory,
        image: "1487058792275-0ad4aaf24ca7",
        title: "موقع مخصص لعلامة تجارية",
        text: "موقع مبرمج يدوياً بحركات متقنة، مصمم من الصفر حول علامة واحدة.",
        tags: ["Next.js", "تصميم مخصص", "حركات"],
      },
      {
        category: "dynamic" as WorkCategory,
        image: "1460925895917-afdab827c52f",
        title: "منصة ويب للأعمال",
        text: "منصة ديناميكية بحسابات مستخدمين ولوحات مباشرة ولوحة إدارة لتدير كل شيء.",
        tags: ["لوحة تحكم", "قاعدة بيانات", "لوحة إدارة"],
      },
      {
        category: "ecommerce" as WorkCategory,
        image: "1441986300917-64674bd600d8",
        title: "متجر أزياء إلكتروني",
        text: "متجر إلكتروني سريع بتصفية المنتجات ودفع آمن ومخزون محدّث لحظياً.",
        tags: ["كتالوج", "مدفوعات", "مخزون"],
      },
      {
        category: "ecommerce" as WorkCategory,
        image: "1556742049-0cfed4f6a45d",
        title: "متجر تجزئة محلي أونلاين",
        text: "طلبات عبر الإنترنت مع التوصيل والاستلام من المتجر لتاجر تجزئة محلي.",
        tags: ["طلبات", "توصيل", "مدفوعات"],
      },
      {
        category: "corporate" as WorkCategory,
        image: "1522202176988-66273c2fd55f",
        title: "موقع شركة",
        text: "موقع شركة نظيف متعدد الصفحات بالعربية والإنجليزية، مع نظام إدارة محتوى يحدّثه الفريق بنفسه.",
        tags: ["إدارة المحتوى", "SEO", "ثنائي اللغة"],
      },
      {
        category: "landing" as WorkCategory,
        image: "1496171367470-9ed9a91ea931",
        title: "صفحة هبوط لحملة",
        text: "صفحة واحدة مركّزة لجمع العملاء المحتملين وقياس كل نقرة.",
        tags: ["جمع العملاء", "تتبّع", "جاهزة للاختبار"],
      },
    ],
  },
  popup: {
    badge: "استشارة مجانية",
    title: "لنخطط لموقعك.",
    accent: "لموقعك.",
    text: "اختر ما تحتاجه. نرد عليك عبر واتساب خلال يوم عمل واحد.",
    whatLabel: "ماذا تحتاج؟",
    whenLabel: "متى تحتاجه؟",
    whens: ["في أقرب وقت", "خلال شهر", "أستكشف فقط"],
    name: "اسمك",
    namePlaceholder: "اسمك",
    phone: "الهاتف (اختياري)",
    phonePlaceholder: "+971 50 000 0000",
    whatsapp: "تابع عبر واتساب",
    email: "أرسل بالبريد بدلاً من ذلك",
    later: "ربما لاحقاً",
    close: "إغلاق",
    required: "يرجى إدخال اسمك.",
    note: "لا رسائل مزعجة. نستخدم بياناتك للرد فقط.",
    previewTitle: "رسالتك",
    previewTyping: "اختر خياراً لتبدأ رسالتك",
    hello: "مرحباً ريفوك تكنولوجيز،",
    imName: "اسمي",
    imNeed: "مهتم بـ",
    imWhen: "الموعد",
    imPhone: "الهاتف",
    thanks: "شكراً لكم.",
  },
  pillars: {
    label: "لماذا ريفوك",
    items: [
      { title: "السرعة أولاً", text: "كل موقع مُحسَّن لمؤشرات Core Web Vitals لتُحمَّل الصفحات فوراً على أي جهاز." },
      { title: "مبني ليُكتشف", text: "شيفرة دلالية نظيفة وبيانات منظّمة تمنحك أساساً قوياً لتحسين محركات البحث منذ اليوم الأول." },
      { title: "آمن وموثوق", text: "أطر حديثة واستضافة آمنة واختبارات دقيقة تحمي موقعك وبياناتك." },
      { title: "سهل الإدارة", text: "موقع يستطيع فريقك تحديثه دون مطوّر، وشريك يبقى معك بعد الإطلاق." },
      { title: "مثالي على كل شاشة", text: "تصميم يبدأ من الجوال ويُختبر على الهواتف واللوحيات والحواسيب والشاشات الكبيرة." },
      { title: "ثنائي اللغة بالتصميم", text: "العربية والإنجليزية مع تخطيط كامل من اليمين إلى اليسار منذ البداية." },
      { title: "عملية واضحة وصادقة", text: "أربع خطوات بسيطة وتحديثات منتظمة ولا مفاجآت من البداية حتى الإطلاق." },
      { title: "دعم بعد الإطلاق", text: "تحديثات وإصلاحات وتحسينات من الفريق نفسه الذي بنى موقعك." },
    ],
  },
  why: {
    eyebrow: "لماذا ريفوك",
    title: "نبني بإتقان. ونقيس بالنتائج.",
    accent: "بالنتائج.",
    text: "نجمع بين هندسة دقيقة وتفكير واضح، ليكون موقعك سريعاً وآمناً ومفيداً فعلاً لعملائك وفريقك.",
    items: [
      {
        title: "السرعة أولاً",
        text: "السرعة ميزة أساسية. كل موقع نبنيه مُحسَّن لمؤشرات Core Web Vitals لتُحمَّل الصفحات فوراً على أي جهاز.",
      },
      {
        title: "مبني ليُكتشف",
        text: "شيفرة دلالية نظيفة وصفحات سريعة وبيانات منظّمة تمنحك أساساً قوياً لتحسين محركات البحث منذ يوم الإطلاق.",
      },
      {
        title: "آمن وموثوق",
        text: "أطر حديثة وإعدادات استضافة آمنة واختبارات دقيقة تحمي موقعك وبيانات عملائك.",
      },
      {
        title: "سهل الإدارة",
        text: "موقع يستطيع فريقك تحديثه دون مطوّر — وشريك يبقى معك بعد الإطلاق.",
      },
    ],
  },
  process: {
    eyebrow: "كيف نعمل",
    title: "عملية بسيطة تُبقي مشروعك في تقدّم.",
    accent: "تقدّم.",
    stepLabel: "الخطوة",
    steps: [
      {
        title: "التخطيط",
        tagline: "نصغي قبل أن نبني.",
        text: "نفهم عملك وجمهورك وأهدافك، ثم نحدد الصفحات والميزات وأذكى طريق للإطلاق.",
        tags: ["الأهداف", "خريطة الموقع", "النطاق"],
      },
      {
        title: "التصميم",
        tagline: "نرسم الشكل قبل كتابة الشيفرة.",
        text: "مخططات وتصميم بصري للحاسوب والجوال، مبني على هويتك ورحلة عملائك.",
        tags: ["المخططات", "تصميم الواجهات", "نموذج أولي"],
      },
      {
        title: "البناء",
        tagline: "نهندس بإتقان.",
        text: "شيفرة نظيفة وسريعة وسهلة الوصول مع معاينات دورية، لترى موقعك يتشكل في كل خطوة.",
        tags: ["التطوير", "إدارة المحتوى", "الاختبار"],
      },
      {
        title: "الإطلاق",
        tagline: "نُطلق ثم نواصل التحسين.",
        text: "إطلاق مع تحسين محركات البحث والتحليلات، ثم قياس وتحسين مستمر مع دعم متواصل.",
        tags: ["SEO", "التحليلات", "الدعم"],
      },
    ],
  },
  cta: {
    eyebrow: "لنبدأ البناء",
    title: "لديك فكرة موقع؟ لنتحدث.",
    accent: "لنتحدث.",
    text: "أخبرنا بما تعمل عليه. سنعود إليك بنصيحة صادقة وخطوة تالية واضحة.",
    button: "ابدأ مشروعك",
    secondary: "تابعنا على إنستغرام",
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "أسئلتكم، بإجابات واضحة.",
    items: [
      {
        q: "ما أنواع المواقع التي تبنونها؟",
        a: "نبني مواقع مخصصة، ومواقع ومنصات ويب ديناميكية، ومتاجر إلكترونية، ومواقع شركات، وصفحات هبوط ومعارض أعمال — جميعها متجاوبة وسريعة ومهيأة لمحركات البحث.",
      },
      {
        q: "ما الفرق بين الموقع الثابت والديناميكي؟",
        a: "الموقع الثابت يعرض الصفحات نفسها لكل زائر. أما الموقع الديناميكي فيعتمد على قاعدة بيانات، ويمكنه عرض محتوى مخصص والتعامل مع حسابات المستخدمين والحجوزات والطلبات، ويُدار عبر لوحة إدارة.",
      },
      {
        q: "كم تبلغ تكلفة الموقع؟",
        a: "تعتمد على نوع الموقع وعدد الصفحات والميزات المطلوبة. بعد محادثة استكشافية قصيرة نرسل لك عرضاً واضحاً ومفصّلاً دون مفاجآت.",
      },
      {
        q: "كم يستغرق بناء الموقع؟",
        a: "قد تجهز صفحة الهبوط خلال أيام، ويستغرق موقع الشركة عادةً بضعة أسابيع، أما المشاريع المخصصة والمتاجر فتحتاج وقتاً أطول. نتفق على جدول زمني بمراحل قبل أن نبدأ.",
      },
      {
        q: "هل أستطيع تعديل الموقع بنفسي؟",
        a: "نعم. نجهّز نظاماً لإدارة المحتوى يتيح لفريقك تحديث الصفحات والمنتجات والمقالات دون الحاجة إلى مطوّر.",
      },
      {
        q: "هل تبنون مواقع بالعربية وثنائية اللغة؟",
        a: "نعم. نبني مواقع بالعربية والإنجليزية وثنائية اللغة بتخطيط حقيقي من اليمين إلى اليسار وخطوط عربية وتحسين بحث خاص بكل لغة.",
      },
    ],
  },
  servicesPage: {
    eyebrow: "الخدمات",
    title: "كل نوع موقع يحتاجه عملك.",
    accent: "عملك.",
    text: "من صفحة هبوط واحدة إلى متجر إلكتروني كامل — خمسة أنواع من المواقع يبنيها فريق واحد مسؤول.",
  },
  serviceDetail: {
    back: "جميع أنواع المواقع",
    deliverablesTitle: "ما يتضمنه",
    faqTitle: "أسئلة شائعة",
    otherTitle: "اكتشف أنواعاً أخرى من المواقع",
    ctaTitle: "جاهز للبدء؟",
    ctaText: "شاركنا بعض التفاصيل عن موقعك وسنعود إليك بالخطوات التالية.",
    ctaButton: "تحدث معنا",
  },
  services: [
    {
      slug: "custom-websites",
      title: "مواقع مخصصة",
      short: "مواقع مصممة ومبرمجة يدوياً حول هويتك.",
      headline: "موقع يبدو ويعمل كما لا يفعل أي موقع آخر.",
      long: "بلا قوالب وبلا تنازلات. نصمم موقعك ونبرمجه من الصفر — تخطيطات فريدة وحركات سلسة وشيفرة نظيفة وسريعة — لتتميز علامتك ويسهل تطوير موقعك.",
      deliverables: [
        "تصميم واجهات مخصص مبني على الهوية",
        "واجهة أمامية حديثة مبرمجة يدوياً (Next.js / React)",
        "حركات وتفاعلات سلسة",
        "نظام مكونات قابل لإعادة الاستخدام",
        "تحسين Core Web Vitals ومحركات البحث",
      ],
      faqs: [
        {
          q: "لماذا أختار موقعاً مخصصاً بدل القالب؟",
          a: "الموقع المخصص مبني حول علامتك وأهدافك، ويُحمَّل أسرع لأنه لا يحمل شيفرة غير مستخدمة، ويمكنه النمو مع عملك دون حدود القالب.",
        },
        {
          q: "هل يستطيع فريقي تعديل الموقع المخصص؟",
          a: "نعم. نربطه بنظام لإدارة المحتوى ليحدّث فريقك المحتوى دون لمس الشيفرة.",
        },
        {
          q: "هل تتولون الاستضافة والإطلاق؟",
          a: "نتولى النشر وإعداد النطاق وشهادة SSL وفحوصات الإطلاق، ويمكننا ترشيح استضافة سريعة وآمنة وإعدادها.",
        },
      ],
    },
    {
      slug: "dynamic-websites",
      title: "مواقع ديناميكية",
      short: "مواقع مبنية على البيانات بقواعد بيانات وحسابات مستخدمين ولوحات إدارة.",
      headline: "مواقع تعمل بجد مثلك تماماً.",
      long: "عندما يحتاج موقعك إلى أكثر من عرض الصفحات — تسجيل دخول وأنظمة حجز وقوائم وبحث — يجب أن يكون ديناميكياً. نبني مواقع ومنصات ويب تعتمد على قواعد البيانات مع لوحة إدارة تتحكم بها.",
      deliverables: [
        "صفحات ومحتوى مبنيان على قاعدة بيانات",
        "حسابات مستخدمين وصلاحيات ولوحات تحكم",
        "لوحة إدارة وإدارة المحتوى",
        "حجوزات وقوائم وبحث وتصفية",
        "واجهات برمجية وتكاملات مع أطراف ثالثة",
      ],
      faqs: [
        {
          q: "ما الذي يجعل الموقع ديناميكياً؟",
          a: "الموقع الديناميكي يجلب المحتوى من قاعدة بيانات ويتفاعل مع كل مستخدم — يعرض صفحات مخصصة ويحفظ البيانات ويتيح لك إدارة المحتوى عبر لوحة إدارة.",
        },
        {
          q: "هل يمكنكم إضافة ميزات إلى موقعي الحالي؟",
          a: "نعم. يمكننا توسعة موقعك الحالي بتسجيل الدخول والنماذج ولوحات التحكم والتكاملات بدلاً من إعادة بنائه من الصفر.",
        },
        {
          q: "كيف تحمون الموقع الديناميكي؟",
          a: "الأمان جزء من البنية — مصادقة وصلاحيات بحسب الدور وتحقق من المدخلات وتشفير للبيانات وتحديثات منتظمة للمكتبات.",
        },
      ],
    },
    {
      slug: "ecommerce-websites",
      title: "متاجر إلكترونية",
      short: "متاجر أونلاين مبنية للبيع: سريعة وآمنة وسهلة الإدارة.",
      headline: "متجر إلكتروني يبيع وأنت نائم.",
      long: "نبني متاجر إلكترونية على منصة موثوقة أو بشكل مخصص بالكامل — مع كتالوجات المنتجات ومدفوعات آمنة وخيارات توصيل ولوحة إدارة سهلة.",
      deliverables: [
        "كتالوج المنتجات والبحث والتصفية",
        "سلة وإتمام شراء ومدفوعات آمنة",
        "إعداد الطلبات والمخزون والشحن",
        "حسابات العملاء والخصومات والقسائم",
        "التحليلات وتتبع التحويلات",
      ],
      faqs: [
        {
          q: "هل يكون متجري مخصصاً أم على منصة جاهزة؟",
          a: "نوصي بما يناسب حجم كتالوجك وميزانيتك وخطط نموك — منصة تجارة إلكترونية موثوقة لسرعة الإطلاق، أو بناء مخصص عندما تحتاج تحكماً كاملاً.",
        },
        {
          q: "ما وسائل الدفع التي يمكنكم ربطها؟",
          a: "نربط بوابات الدفع الرئيسية للبطاقات والمحافظ والبوابات المحلية المتاحة في سوقك، ونجهّز مسارات دفع آمنة.",
        },
        {
          q: "هل سيكون متجري سريعاً ومناسباً للجوال؟",
          a: "نعم. معظم المتسوقين يتصفحون من هواتفهم، لذا يُصمم كل متجر للجوال أولاً ويُحسَّن للسرعة والتحويل.",
        },
      ],
    },
    {
      slug: "corporate-websites",
      title: "مواقع شركات",
      short: "مواقع شركات احترافية تبني الثقة وتجلب العملاء المحتملين.",
      headline: "انطباع أول قوي في كل مرة.",
      long: "موقع شركتك هو غالباً أول ما يراه العميل. نبني مواقع شركات احترافية وسريعة وجديرة بالثقة، تشرح ما تقدمه وتعرض أعمالك وتسهّل التواصل معك.",
      deliverables: [
        "مواقع شركات متعددة الصفحات",
        "صفحات الخدمات والأعمال والفريق",
        "نماذج التواصل وجمع العملاء المحتملين",
        "دعم العربية والإنجليزية وثنائية اللغة (RTL)",
        "نظام إدارة محتوى سهل لفريقك",
      ],
      faqs: [
        {
          q: "كم صفحة يحتاج موقع الشركة؟",
          a: "عادةً: رئيسية وخدمات ومن نحن وأعمال أو دراسات حالة وتواصل — لكننا نحدد النطاق حسب عملك وليس بصيغة ثابتة.",
        },
        {
          q: "هل يمكن أن يكون الموقع بالعربية والإنجليزية؟",
          a: "نعم. نبني مواقع ثنائية اللغة بتخطيط حقيقي من اليمين إلى اليسار وخطوط عربية وروابط مستقلة صديقة لمحركات البحث لكل لغة.",
        },
        {
          q: "هل يمكنكم إعادة تصميم موقعنا الحالي؟",
          a: "بالتأكيد. نراجع ما لديك ونُبقي ما ينجح ونعيد تصميم الباقي — مع حماية ترتيبك الحالي في البحث.",
        },
      ],
    },
    {
      slug: "landing-pages",
      title: "صفحات هبوط ومعارض أعمال",
      short: "مواقع مركّزة من صفحة واحدة للحملات والإطلاقات والعلامات الشخصية.",
      headline: "صفحة واحدة. هدف واحد. تحويلات حقيقية.",
      long: "صفحة الهبوط الجيدة تفعل شيئاً واحداً بإتقان. نصمم ونبني صفحات سريعة ومركّزة للحملات وإطلاق المنتجات ومعارض الأعمال الشخصية والتجارية — لجمع العملاء المحتملين وعرض أعمالك.",
      deliverables: [
        "صفحات هبوط للحملات والمنتجات",
        "معارض أعمال شخصية وتجارية",
        "نماذج جمع العملاء المحتملين والتتبع",
        "تخطيطات جاهزة لاختبارات A/B",
        "تسليم سريع وتحديثات سهلة",
      ],
      faqs: [
        {
          q: "متى أختار صفحة هبوط؟",
          a: "عندما يكون لديك هدف واحد واضح — إطلاق أو عرض أو حملة أو علامة شخصية — وتريد صفحة سريعة ومركّزة تدفع إلى إجراء واحد.",
        },
        {
          q: "هل ترتبط صفحة الهبوط بنظام CRM أو البريد لدي؟",
          a: "نعم. نربط النماذج بنظام CRM أو أدوات البريد أو واتساب لتصلك البيانات فوراً.",
        },
        {
          q: "هل أبدأ بصفحة هبوط ثم أتوسع لاحقاً؟",
          a: "بالطبع. نبني صفحات الهبوط على أساس يمكن أن ينمو إلى موقع كامل عندما تكون جاهزاً.",
        },
      ],
    },
  ],
  about: {
    eyebrow: "عن ريفوك",
    title: "استوديو مواقع للشركات الطموحة.",
    accent: "الطموحة.",
    text: "وُجدت ريفوك تكنولوجيز لمساعدة الشركات على النمو عبر مواقع أفضل. نجمع التصميم والهندسة وتحسين محركات البحث تحت سقف واحد، لتنتقل الأفكار من المفهوم إلى الإطلاق دون عوائق.",
    storyTitle: "نهجنا",
    story: [
      "نؤمن بأن الموقع يجب أن يجعل الأعمال أبسط لا أكثر تعقيداً. لذلك نبدأ كل مشروع بفهم عملائك وأهدافك قبل اختيار الأدوات.",
      "يبني فريقنا بتقنيات حديثة ومجرّبة وعين دقيقة للتفاصيل — من الشيفرة الداخلية إلى كل بكسل على الشاشة.",
      "نعمل كامتداد لفريقك: بشفافية وسرعة استجابة واهتمام بالنتيجة بعد الإطلاق بوقت طويل.",
    ],
    missionLabel: "مهمتنا",
    mission:
      "إحداث ثورة في طريقة ظهور الشركات ونموها عبر الإنترنت بمواقع سريعة وموثوقة ومصممة بعناية.",
    visionLabel: "رؤيتنا",
    vision:
      "أن نكون شريك المواقع الذي تثق به الشركات الطموحة عندما تكون مستعدة لبناء شيء يدوم.",
    valuesTitle: "قيمنا",
    values: [
      { title: "التميّز", text: "نهتم بالتفاصيل لأن الجودة تظهر." },
      { title: "النزاهة", text: "نصيحة صادقة وعمل شفاف دائماً." },
      { title: "الابتكار", text: "توظيف عملي للأفكار الجديدة لحل مشكلات حقيقية." },
      { title: "الشراكة", text: "نجاحك هو مقياس نجاحنا." },
    ],
  },
  contact: {
    eyebrow: "تواصل معنا",
    title: "لنبنِ موقعك معاً.",
    accent: "معاً.",
    text: "أخبرنا عن مشروعك وسنعود إليك بالخطوات التالية. تفضّل محادثة سريعة؟ راسلنا على إنستغرام.",
    form: {
      name: "اسمك",
      namePlaceholder: "الاسم الكامل",
      email: "البريد الإلكتروني",
      emailPlaceholder: "you@company.com",
      phone: "الهاتف (اختياري)",
      phonePlaceholder: "+000 000 000 000",
      service: "نوع الموقع",
      serviceAny: "اختر نوع الموقع",
      message: "تفاصيل المشروع",
      messagePlaceholder: "أخبرنا عن أهدافك والجدول الزمني وأي شيء آخر يجب أن نعرفه…",
      send: "إرسال الرسالة",
      sending: "جارٍ الفتح…",
      required: "يرجى إدخال الاسم والبريد الإلكتروني وتفاصيل المشروع.",
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
      successEmail: "يتم فتح تطبيق البريد ورسالتك جاهزة للإرسال.",
      successWhatsapp: "يتم فتح واتساب ورسالتك جاهزة للإرسال.",
      successInstagram:
        "تم نسخ رسالتك. يتم فتح إنستغرام — الصقها في رسالة مباشرة إلينا.",
    },
    detailsTitle: "تواصل معنا مباشرة",
    instagramLabel: "إنستغرام",
    emailLabel: "البريد الإلكتروني",
    whatsappLabel: "واتساب",
    whatsappCta: "تحدث معنا عبر واتساب",
    whatsappMessage: "مرحباً ريفوك تكنولوجيز، أودّ مناقشة مشروع موقع إلكتروني.",
    messageIntro: "استفسار جديد عن موقع من موقع ريفوك",
  },
  seoSection: {
    eyebrow: "ريفوك للويب وتحسين محركات البحث",
    title: "بنية موقع جاهزة لمحركات البحث مع أتمتة ذكية للكلمات المفتاحية والمحتوى",
    text: "نساعد الشركات على اكتشاف فرص البحث المناسبة، وإنشاء صفحات هبوط مفيدة، وصيانة محتوى تحسين محركات البحث بكفاءة، مع مراجعة بشرية لكل صفحة قبل نشرها.",
    note: "تحسين محركات البحث قناة نمو طويلة المدى. لا نَعِد بنتائج مضمونة في الترتيب؛ بل نقدّم موقعاً سليماً تقنياً وعملية نمو منظمة وقابلة للقياس.",
    button: "اعرف المزيد",
    items: [
      { title: "أبحاث الكلمات المفتاحية", text: "اكتشاف الكلمات المفتاحية حسب الخدمة والقطاع والموقع والنية." },
      { title: "تجميع الكلمات المفتاحية", text: "تجميع الكلمات المتقاربة في صفحة واحدة مفيدة بدلاً من صفحات مكررة." },
      { title: "إنشاء صفحات SEO", text: "مسودات بعناوين ووصف تعريفي وعناوين فرعية وأسئلة شائعة وروابط داخلية." },
      { title: "موافقة بشرية", text: "تتم مراجعة كل صفحة وتحسينها قبل النشر." },
      { title: "السيو التقني", text: "روابط نظيفة وكانونيكال وبيانات منظّمة وخرائط موقع XML وربط داخلي." },
      { title: "متابعة الأداء", text: "تتبّع مرات الظهور والنقرات والترتيب والاستفسارات والتحويلات." },
    ],
  },
  reach: {
    eyebrow: "أين نعمل",
    title: "نبني لشركات في أنحاء الخليج.",
    accent: "في أنحاء الخليج.",
    text: "برمجيات مخصصة ومواقع أذكى ونمو قابل للقياس لشركات دول الخليج.",
    industriesTitle: "القطاعات",
    industries: [
      "العقارات",
      "التجارة والتوزيع",
      "الرعاية الصحية",
      "التجزئة والتجارة الإلكترونية",
      "التعليم",
      "الشركات الخدمية",
    ],
    locationsTitle: "المواقع",
    countries: [
      { code: "SA", name: "المملكة العربية السعودية" },
      { code: "AE", name: "الإمارات العربية المتحدة" },
      { code: "QA", name: "قطر" },
      { code: "KW", name: "الكويت" },
      { code: "BH", name: "البحرين" },
      { code: "OM", name: "عُمان" },
    ],
    officesTitle: "مكاتبنا",
    offices: [
      { city: "دبي", address: "دبي، الإمارات العربية المتحدة", phones: ["+971 54 254 5909", "+971 54 487 8929"] },
      { city: "الدوحة", address: "الدوحة، قطر", phones: ["+974 7747 3725"] },
      {
        city: "فالانتشيري (مركز التسليم)",
        address: "KPM Arcade, Calicut Road, Valanchery, Kerala, India",
        phones: ["+91 99474 00278"],
      },
    ],
  },
  footer: {
    tagline: "تقنية تعمل. ونمو رقمي يهم.",
    offer: "برمجيات مخصصة ومواقع أذكى ونمو قابل للقياس لشركات دول الخليج.",
    offices: "المكاتب",
    explore: "استكشف",
    services: "أنواع المواقع",
    connect: "تواصل",
    rights: "جميع الحقوق محفوظة.",
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
  },
  legal: {
    updated: "آخر تحديث",
    privacy: {
      title: "سياسة الخصوصية",
      intro:
        "توضح هذه السياسة كيف تجمع ريفوك تكنولوجيز المعلومات وتستخدمها وتحميها عند استخدامك هذا الموقع أو تواصلك معنا.",
      sections: [
        {
          h: "المعلومات التي نجمعها",
          p: "نجمع فقط المعلومات التي تختار مشاركتها معنا، مثل الاسم والبريد الإلكتروني ورقم الهاتف وتفاصيل المشروع عند التواصل معنا.",
        },
        {
          h: "كيف نستخدمها",
          p: "نستخدم معلوماتك للرد على الاستفسارات وتقديم خدماتنا وتحسينها والتواصل بشأن مشروعك. نحن لا نبيع معلوماتك الشخصية.",
        },
        {
          h: "خدمات الأطراف الثالثة",
          p: "عند اختيارك التواصل عبر البريد الإلكتروني أو واتساب أو إنستغرام، تُعالَج رسالتك عبر تلك المنصات وفق سياسات الخصوصية الخاصة بها.",
        },
        {
          h: "حماية البيانات",
          p: "نتخذ تدابير تقنية وتنظيمية معقولة لحماية المعلومات التي تشاركها معنا.",
        },
        {
          h: "خياراتك",
          p: "يمكنك طلب الاطلاع على المعلومات الشخصية التي نحتفظ بها عنك أو تصحيحها أو حذفها عبر التواصل معنا.",
        },
        {
          h: "التواصل",
          p: "لأي استفسار متعلق بالخصوصية، تواصل معنا عبر صفحة التواصل.",
        },
      ],
    },
    terms: {
      title: "شروط الخدمة",
      intro: "بدخولك إلى هذا الموقع فإنك توافق على الشروط التالية. يرجى قراءتها بعناية.",
      sections: [
        {
          h: "استخدام الموقع",
          p: "المحتوى المنشور على هذا الموقع مقدَّم للمعلومات العامة حول ريفوك تكنولوجيز وخدماتها. توافق على استخدام الموقع بصورة قانونية وعدم تعطيل تشغيله.",
        },
        {
          h: "الخدمات",
          p: "تُقدَّم الخدمات المحددة بموجب اتفاقية أو عرض مكتوب منفصل يحدد النطاق والجدول الزمني والرسوم. لا يُعد أي شيء على هذا الموقع عرضاً ملزماً.",
        },
        {
          h: "الملكية الفكرية",
          p: "اسم ريفوك وشعارها وتصميمها ومحتوى هذا الموقع ملك لريفوك تكنولوجيز ولا يجوز نسخها أو إعادة استخدامها دون إذن.",
        },
        {
          h: "حدود المسؤولية",
          p: "نبذل جهداً معقولاً لإبقاء هذا الموقع دقيقاً ومتاحاً، لكننا نقدمه كما هو ودون أي ضمانات.",
        },
        {
          h: "التغييرات",
          p: "قد نحدّث هذه الشروط من وقت لآخر. استمرارك في استخدام الموقع يعني قبولك للشروط المحدّثة.",
        },
      ],
    },
  },
  notFound: {
    title: "الصفحة غير موجودة",
    text: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    button: "العودة إلى الرئيسية",
  },
};

export const content: Record<Language, Content> = { en, ar };
