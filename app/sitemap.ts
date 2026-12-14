import type { MetadataRoute } from "next";
import { CASES } from "@/lib/cases";

const SITE = "https://designerchimp.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE + "/", lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...CASES.map((c) => ({ url: `${SITE}/work/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
