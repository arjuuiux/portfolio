# Designer Chimp — Arjun MK's portfolio (Next.js)

The portfolio, ported to Next.js (App Router) with **no visual changes**: the original markup, CSS and
scripts are served exactly as designed (the page runs its own DOM-driven animation system, so it is not
re-written as React components).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What |
|---|---|
| `app/layout.tsx` | Page shell: head, fonts, theme-init script, assembles `content/*.html` in order |
| `content/*.html` | The page markup, one file per section / case study (`order.json` = render order) |
| `public/styles.css` | The stylesheet, **served untouched** (bundlers dropped a `scale` property and shifted the hero art) |
| `public/js/*.js` | The page scripts (theme, main animation system, chat, reveal, effects, lightbox, contact form) |
| `public/{prana,mjk,crm,mkt,chef,pocket,me}/` | Images |
| `public/Arjun-Resume.pdf` | Resume (the "Resume" tab) |
| `app/work/[slug]/page.tsx`, `lib/cases.ts` | One address per case study (`/work/<slug>`) with its own title, description, canonical and sitemap entry. Same markup; `public/js/04-reveal.js` opens the case from the address, and old `/#<slug>` links still work |
| `app/api/chat/route.ts` | Chimp chat → Groq's free API (streams the reply). System prompt in `lib/chimp-prompt.ts` |
| `app/api/contact/route.ts` | Contact form → email via Resend |

Edit text in `content/*.html`; edit styles in `public/styles.css`.

## Deploy on Vercel

1. Push this folder to a Git repo and import it in Vercel (framework: Next.js, no settings needed).
2. Add environment variables (see `.env.example`):
   - `GROQ_API_KEY` — free key from console.groq.com; makes the chimp chat answer. Without it the chimp shows its "can't chat right now" line.
   - `RESEND_API_KEY` (+ `CONTACT_TO`) — makes the contact form email you. Without it the form shows
     "Couldn't send" and the WhatsApp fallback. With Resend's free sender (`onboarding@resend.dev`) mail
     only reaches the address your Resend account is registered with; verify your domain to send elsewhere.
3. Add your domain under Project → Domains.

## Still open

- Instagram pill links to `https://www.instagram.com/` until the handle is added (`content/10-connect.html`).
- Websites list opens in a new tab; the in-page popup needs each site to allow embedding.

## Sound and visitor counter
Bottom-left pill: sound effects toggle (off by default, remembered per browser; sounds are synthesized in `public/js/09-sound.js`) and a visitor count from `/api/visits` (Upstash Redis). Without the Upstash env vars the count is hidden.
