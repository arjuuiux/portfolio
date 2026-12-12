import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, getCase } from "@/lib/cases";

// Each case study gets its own address and its own title, description and canonical.
// The page body is the same portfolio markup the root layout renders for every route;
// /js/04-reveal.js reads the address and opens this case study, exactly like the old #slug link did.

const SITE = "https://designerchimp.vercel.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  const url = `/work/${c.slug}`;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url: SITE + url,
      siteName: "Designer Chimp",
      title: c.title,
      description: c.description,
      locale: "en_IN",
      // setting openGraph here replaces the inherited share image, so point at the same one explicitly
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Designer Chimp — Arjun MK" }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [{ url: "/twitter-image.png", width: 1200, height: 630, alt: "Designer Chimp — Arjun MK" }],
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE}/work/${c.slug}#case-study`,
    name: `${c.name} — UI/UX case study`,
    headline: c.title,
    description: c.description,
    url: `${SITE}/work/${c.slug}`,
    genre: "UI/UX design case study",
    about: c.kind,
    dateCreated: String(c.year),
    inLanguage: "en",
    author: { "@id": SITE + "/#arjun" },
    creator: { "@id": SITE + "/#arjun" },
    isPartOf: { "@id": SITE + "/#site" },
  });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />;
}
