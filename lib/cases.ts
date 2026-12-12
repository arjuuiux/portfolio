// One entry per case study. The slug is the address (/work/<slug>) and matches the old #<slug> link.
// Titles must match the ones in public/js/04-reveal.js, which sets the tab title when a case opens in the page.
export type CaseStudy = { slug: string; name: string; title: string; description: string; kind: string; year: number };

export const CASES: CaseStudy[] = [
  {
    slug: "with-prana",
    name: "With Prana",
    title: "With Prana — Wellness App UI/UX Case Study · Arjun MK",
    description:
      "How Arjun MK designed With Prana, a therapist-led guided audio wellness platform: a mobile app, web app and admin dashboard. UI/UX case study by a freelance designer in Kerala, India.",
    kind: "Mobile app, web app and admin dashboard",
    year: 2026,
  },
  {
    slug: "micro-installment",
    name: "MJK Finance",
    title: "MJK Finance — Installment Management System UI/UX Case Study · Arjun MK",
    description:
      "MJK Finance, a micro-installment management system: a connected desktop app for customers, installment plans, field collections and approvals. UI/UX case study by Arjun MK, Kerala.",
    kind: "Web app",
    year: 2026,
  },
  {
    slug: "multi-industry-crm",
    name: "Multi-Industry CRM",
    title: "Multi-Industry CRM — B2B SaaS UI/UX Case Study · Arjun MK",
    description:
      "Designing a configurable B2B SaaS CRM that adapts to different industries with flexible lead management, role-based dashboards and workflow-driven sales. UI/UX case study by Arjun MK.",
    kind: "Responsive web app",
    year: 2026,
  },
  {
    slug: "creative-marketplace",
    name: "Creative Marketplace",
    title: "Creative Marketplace — Two-Sided Marketplace UI/UX Case Study · Arjun MK",
    description:
      "A two-sided creative marketplace connecting buyers with writers and visual creators through discovery, secure purchasing, community and project work. UI/UX case study by Arjun MK.",
    kind: "Web app",
    year: 2025,
  },
  {
    slug: "chef-cloud",
    name: "Chef Cloud",
    title: "Chef Cloud — Restaurant Reporting Dashboard UI/UX Case Study · Arjun MK",
    description:
      "Chef Cloud, a cloud reporting dashboard that lets restaurant owners track sales, collections, payments and product performance across every branch. UI/UX case study by Arjun MK.",
    kind: "Web app",
    year: 2023,
  },
  {
    slug: "pocket",
    name: "Pocket",
    title: "Pocket — Mobile POS App UI/UX Case Study · Arjun MK",
    description:
      "Pocket, a mobile point-of-sale app for small shops: scan products with the phone camera, split a bill across two payment methods and read business reports. UI/UX case study by Arjun MK.",
    kind: "Mobile app",
    year: 2024,
  },
];

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
