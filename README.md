# Palms Event Center

Luxury editorial venue showcase built with React 19, TypeScript, Tailwind CSS 4, Framer Motion, and Lenis smooth scroll. Ready to deploy directly to Vercel.
![alt text](image.png)
## Deploy to Vercel

`vercel.json` is pre-configured with Vite build settings, SPA fallback rewrites, security headers, and static asset caching.

### Option A — GitHub + Vercel Dashboard
1. Push this repository to GitHub.
2. Open [vercel.com/new](https://vercel.com/new), import the repository, and click **Deploy** (zero configuration needed).
![alt text](<Screenshot (161).png>)
### Option B — Vercel CLI
```bash
npm install
npx vercel --prod
```

## Local Development

```bash
npm install
npm run dev       # http://localhost:5173
npx tsc --noEmit  # Type-check
npm run build     # Production build -> dist/
npm run preview   # Preview dist/ locally
```

## Customising for Your Venue

Edit **`src/venue.config.ts`** — all visible venue data reads from this single file:

- `venue` — name, tagline, phone, `whatsapp` (international digits only, no `+`), email, address, coordinates, hours, and optional `formEndpoint`
- `occasions` — Weddings, Corporate galas, Private celebrations, Exhibitions
- `guarantees` — Four estate standards (power, climate, parking, vendors)
- `livingHours` — Four sensory lighting chapters (`16:00` → `00:10`)
- `journey` & `approachRoutes` — Winding SVG timeline & Lagos directions
- `spaces` & `addOns` — Scroll-driven slideshow photography, capacities, and add-ons
- `collections` & `seasonalCalendar` — Naira package tiers & Saturday availability dots
- `hostLetters` — Host testimonials
- `legalDocs` — Privacy, Terms of hire, Cookies, and Accessibility modals

### Direct Form Submissions
By default, submitting the tour/inquiry drawer formats a clean brief ready to send via **WhatsApp** or **Email**. To receive submissions directly to a backend, set `venue.formEndpoint` in `src/venue.config.ts` to a Formspree, Getform, or custom JSON API URL.

> Note: Replace placeholder contact details, coordinates, Naira rates, availability statuses, host notes, and Pexels stock photographs in `src/venue.config.ts` (and the `og:image` URL in `index.html`) before launching publicly.
