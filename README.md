# Akanksha Patil — Portfolio

Personal portfolio website for Akanksha Patil, a Frontend Engineer
specializing in React.js, Next.js, TypeScript, performance
optimization, and technical SEO.

## Live Website

https://akanksha-portfolio-tan.vercel.app/

## Tech Stack

- Next.js (App Router) + React
- TypeScript (strict)
- CSS
- Supabase
- Vercel

## Features

- Statically pre-rendered home page
- SEO via the Next.js Metadata API: canonical URL, Open Graph and Twitter cards,
  JSON-LD `Person` schema, generated `sitemap.xml` and `robots.txt`
- Optimized project images with `next/image` (AVIF/WebP, blur placeholders)
- Self-hosted fonts with `next/font`
- Typed content in `src/data/` (experience, projects, skills, site config)
- Contact form (Formspree)
- Supabase-powered visitor counter with session-based tracking

## Project Structure

```
src/
  app/
    layout.tsx         # metadata, fonts, JSON-LD
    page.tsx           # home page
    globals.css
    sitemap.ts, robots.ts
    api/visits/route.ts
  components/          # section components
  data/                # typed content
  assets/              # project screenshots
public/                # og-image, favicon, resume
```

## Visitor Counter

`/api/visits` is a Next.js route handler backed by a Supabase
PostgreSQL function:

Portfolio → Next.js route handler → Supabase

Required environment variables:

```
SUPABASE_URL=...
SUPABASE_SECRET_KEY=...
# optional, defaults to the Vercel URL
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```
