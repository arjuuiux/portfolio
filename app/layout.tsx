import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import { FAQ } from "../lib/faq";

const SITE = "https://designerchimp.vercel.app";
const TITLE = "Freelance UI/UX Designer in Kerala, India — Arjun MK";
const DESC =
  "Freelance UI/UX designer in Kerala, India. Arjun MK designs websites, mobile apps and dashboards for clients in Kochi, Kannur, Bangalore and across India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: SITE, siteName: "Designer Chimp", title: TITLE, description: DESC, locale: "en_IN" },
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
      areaServed: [
        { "@type": "City", name: "Kochi" },
        { "@type": "City", name: "Kannur" },
        { "@type": "City", name: "Bangalore" },
        { "@type": "AdministrativeArea", name: "Kerala" },
        { "@type": "Country", name: "India" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": SITE + "/#faq",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    { "@type": "WebSite", "@id": SITE + "/#site", url: SITE, name: "Designer Chimp", description: DESC, inLanguage: "en", author: { "@id": SITE + "/#arjun" } },
  ],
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
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const FAQ_HTML =
  '<section class="sec" id="faq" data-b><div class="w"><div class="hd"><h2 data-d>Quick<br>answers</h2><p class="m" data-d>06 — The things people ask most.</p></div>' +
  FAQ.map((f) => `<div class="fq" data-d="b"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join("") +
  "</div></section>";
const BODY = order.flatMap((f) => (f === "10-connect.html" ? [FAQ_HTML, read(f)] : [read(f)])).join("");
const THEME_INIT = read("theme-init.js");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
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
