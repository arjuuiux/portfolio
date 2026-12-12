import type { MetadataRoute } from "next";
import { CASES } from "@/lib/cases";

const SITE = "https://designerchimp.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE + "/", changeFrequency: "monthly", priority: 1 },
    ...CASES.map((c) => ({ url: `${SITE}/work/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
