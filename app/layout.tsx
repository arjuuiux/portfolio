import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Designer Chimp — Arjun MK, UI/UX & Product Designer",
};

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
const BODY = order.map(read).join("");
const THEME_INIT = read("theme-init.js");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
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
