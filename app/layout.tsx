import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import { CASES } from "@/lib/cases";

const SITE = "https://designerchimp.vercel.app";
const TITLE = "Freelance UI/UX Designer in Kerala, India — Arjun MK";
const DESC =
  "Freelance UI/UX designer in Kerala, India. Arjun MK designs websites, mobile apps and dashboards for clients in Kochi, Kannur, Bangalore and across India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  applicationName: "Designer Chimp",
  alternates: { canonical: "/" },
  authors: [{ name: "Arjun MK", url: SITE }],
  creator: "Arjun MK",
  publisher: "Arjun MK",
  category: "design",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  other: { "geo.region": "IN-KL", "geo.placename": "Kochi", "content-language": "en-IN" },
  openGraph: { type: "website", url: SITE + "/", siteName: "Designer Chimp", title: TITLE, description: DESC, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": SITE + "/#arjun",
      name: "Arjun MK",
      jobTitle: "Freelance UI/UX & Product Designer",
      url: SITE,
      image: SITE + "/me/about-1b.webp",
      description: "Freelance UI/UX and product designer from Kannur, based in Kochi, Kerala. 3+ years designing websites, mobile apps, web apps and dashboards.",
      address: { "@type": "PostalAddress", addressLocality: "Kochi", addressRegion: "Kerala", addressCountry: "IN" },
      worksFor: { "@type": "Organization", name: "Accolades Integrated" },
      knowsAbout: ["UI design", "UX design", "UI/UX design", "Product design", "Website design", "Mobile app design", "Dashboard design"],
      sameAs: ["https://www.linkedin.com/in/arjun-mk-4b2256248", "https://www.instagram.com/arts_of_ambrozz"],
    },
    {
      "@type": "ProfessionalService",
      "@id": SITE + "/#service",
      name: "Arjun MK — Freelance UI/UX Design",
      url: SITE,
      description: "Freelance UI/UX and product design: websites, mobile apps, web apps and dashboards.",
      provider: { "@id": SITE + "/#arjun" },
      serviceType: ["UI/UX design", "Website design", "Mobile app design", "Dashboard design"],
      image: SITE + "/opengraph-image.png",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "UI/UX design services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website & landing page design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile app UI/UX design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web app & dashboard UI/UX design" } },
        ],
      },
      areaServed: [
        { "@type": "City", name: "Kochi" },
        { "@type": "City", name: "Kannur" },
        { "@type": "City", name: "Bangalore" },
        { "@type": "AdministrativeArea", name: "Kerala" },
        { "@type": "Country", name: "India" },
      ],
    },
  ],
});

// Google picks the name it shows above a result (here it showed "Vercel") from a WebSite block on the
// home page. It reads that best as its own block whose url matches the canonical home address exactly.
const SITE_NAME_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE + "/#site",
  name: "Designer Chimp",
  alternateName: ["DesignerChimp", "Designer Chimp by Arjun MK"],
  url: SITE + "/",
  description: DESC,
  inLanguage: "en",
  author: { "@id": SITE + "/#arjun" },
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/*
 * The page is hand-built with its own DOM-driven animation system (typing, agent cursors,
 * reveals), so its markup is served as-is, in order, from /content/*.html and its scripts
 * from /public/js. Reading happens once at build time (static page).
 */
const read = (f: string) => fs.readFileSync(path.join(process.cwd(), "content", f), "utf8");
const order: string[] = JSON.parse(read("order.json"));
// Image paths in the markup are written relative ("mjk/x.webp"). Making them start with "/" keeps them
// working on the case study addresses (/work/<slug>) too; on the home page they resolve to the same files.
const BODY = order
  .map(read)
  .join("")
  .replace(/(\s(?:src|data-zoom)=")(?=(?:prana|mjk|crm|mkt|chef|pocket|me)\/)/g, "$1/");
const THEME_INIT = read("theme-init.js");
// Old links like /#with-prana: switch the address to /work/with-prana before the page scripts run,
// so the case study opens in place (the page scripts would otherwise drop the # and show the home page).
const OLD_HASH = `(function(){try{var s=location.hash.slice(1);if(location.pathname==="/"&&${JSON.stringify(
  CASES.map((c) => c.slug)
)}.indexOf(s)>-1)history.replaceState(null,"","/work/"+s+location.search)}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: OLD_HASH }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SITE_NAME_LD }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NZZ6N3QW" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});",
          }}
        />
        {/* Served untouched from /public: bundlers rewrite/drop some modern properties (e.g. `scale`) and the design must not change by a pixel */}
        <link rel="stylesheet" href="/styles.css" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Poppins:wght@400;500;600&family=Sniglet:wght@400;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        {/* display:contents keeps this wrapper out of layout, so the markup renders exactly as authored */}
        <div id="app" style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: BODY }} />
        {children}
      </body>
    </html>
  );
}
