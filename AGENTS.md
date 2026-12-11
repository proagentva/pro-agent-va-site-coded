# AGENTS.md

Marketing site for Pro Agent VA Services (www.proagentva.com): Vite + React + Tailwind, deployed on Vercel from `main`.

## How it is built

- `npm run build` = browser bundle (`vite build`) + server bundle of `src/entry-server.jsx` + `scripts/prerender.mjs`.
- The prerender writes one static HTML file per route in `src/routes.js` (real content, title, meta,
  canonical, JSON-LD), plus `404.html` and `sitemap.xml`. Vercel serves them with `cleanUrls`; unknown
  URLs get `404.html` with a real 404 status. There is no SPA catch-all rewrite.
- Every page must call `usePageMeta({ title, description, path })`; the prerender fails without it.
- Adding a page: create it under `src/pages`, add it to `src/routes.js`. The sitemap updates itself.
- Contact details (phones, email, address, service links) live in `src/lib/contact.js`.

## Environment variables (Vercel)

- `VITE_WEB3FORMS_KEY` — contact form delivery.
- `VITE_GA4_ID`, `VITE_META_PIXEL_ID` — analytics; leave unset to keep tracking off.

## Checks

Run `npm run build` and `npm run lint` before finishing a change.
