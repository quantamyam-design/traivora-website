# TRAIVORA — Travel & Mobility Solutions

Built website for TRAIVORA, a travel and mobility service for corporate
clients, business travellers, families and individuals across Delhi NCR.

**Tagline:** Driven by Trust. Defined by Excellence.

## What's in this repository

This repository contains the production build (`dist`) of the site:

- `index.html` — entry page
- `assets/` — bundled JavaScript and CSS (images are embedded in the bundle)
- `favicon.svg`, `robots.txt`, `sitemap.xml`
- `_redirects` — SPA fallback for Netlify / Cloudflare Pages
- `404.html` — SPA fallback for other static hosts

The original source project (Vite + React + TypeScript) is not included here.

## Deploying

Serve this folder from the root of a domain with any static host
(Cloudflare Pages, Netlify, Vercel, etc.). The `_redirects` file makes
client-side routes such as `/services`, `/about` and `/contact` work
on direct visits and refreshes.
