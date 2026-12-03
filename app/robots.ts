import type { MetadataRoute } from "next";

// AI search/answer crawlers are allowed on purpose, so ChatGPT, Claude, Perplexity and Google's AI
// features can read and cite the portfolio. Only the API routes are off limits.
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_BOTS, allow: "/", disallow: "/api/" },
    ],
    sitemap: "https://designerchimp.vercel.app/sitemap.xml",
  };
}
