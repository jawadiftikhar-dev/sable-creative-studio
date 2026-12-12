# Sable – Free Next.js Creative Studio Website Template

A premium, fully responsive business portfolio website for a creative studio, agency or consultancy. Built with **Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide**.

This is a **free website template you can download, customise and deploy** for your own studio, agency, freelance practice or client project.

[Live demo](https://jawadiftikhar-dev.github.io/sable-creative-studio/) · [Download the source](https://github.com/jawadiftikhar-dev/sable-creative-studio) · [Hire the developer](https://www.jawadiftikhar.com#contact)

![Sable website preview](./public/og.png)

## Want this website customised for your business?

Based in Islamabad, Pakistan and available worldwide.

If you want a fully customised business portfolio or any website with premium design, full integrations, CMS, booking, payments, CRM or whatever your business needs, I can build it for you.

- **Hire me:** [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 698 7496](https://wa.me/923076987496)
- **All my projects:** [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

You can also make this template yours: replace the content, connect your forms and deploy it wherever you like. The README below explains how.

## What is included

- 17+ page types: home, about, services, portfolio, case studies, industries, team, clients, testimonials, pricing, careers, journal, contact, FAQ, resources and legal pages
- Dynamic service, project, case study, blog, career and resource routes
- Interactive mega navigation with four distinct menu designs
- Off-canvas global search
- Dark and light themes
- Scroll-triggered reveals, animated counters, testimonial slider and interactive work index
- Portfolio filtering and searchable FAQ
- Multi-step contact form with validation
- Downloadable resource PDFs
- Custom 404 and error pages
- Sitemap, robots.txt, RSS feed and structured data
- Accessible focus states, keyboard-friendly interactions and reduced-motion support
- Local imagery, optimized fonts and responsive layouts

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

Or all together:

```bash
npm run check
```

## Deploy to GitHub Pages

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

```bash
npm run build:pages
```

This creates a static export in `out/` using the `/sable-creative-studio` base path. The workflow deploys that export to GitHub Pages whenever `main` is updated.

For a custom domain or a different repository name, update `PAGES_BASE_PATH`, `NEXT_PUBLIC_SITE_URL` and the values in `src/data/site.ts`.

### Static demo vs full integration

GitHub Pages is static hosting. In the Pages demo, contact, newsletter and application forms use a graceful demo fallback. The full Next.js app includes API routes for real submissions; connect your CRM, email provider or automation platform with:

```bash
SABLE_SUBMISSION_WEBHOOK_URL=https://your-crm-or-automation-endpoint.com/intake
```

## Project structure

- `src/app` – routes, metadata, sitemap, robots, RSS, API handlers and error states
- `src/components` – layout, UI, home, work, blog, forms and feature components
- `src/data` – typed content for services, projects, team, journal, resources, pricing, legal and FAQs
- `src/lib` – shared utilities, SEO helpers, asset paths and submission delivery
- `public/images` – local imagery
- `public/resources` – downloadable PDF resources
- `scripts` – asset, OG image, PDF and GitHub Pages build scripts

## Make it yours

1. Update the studio details in `src/data/site.ts`.
2. Replace the imagery in `public/images`.
3. Edit services, projects, team, posts, pricing, jobs and legal content in `src/data`.
4. Update the metadata in `src/app/layout.tsx` and `src/lib/seo.ts`.
5. Connect your form endpoint or `SABLE_SUBMISSION_WEBHOOK_URL`.
6. Replace the Sable brand with yours in the header, footer, data and PDF resources.

## Environment variables

Copy `.env.example` and adjust:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
SABLE_SUBMISSION_WEBHOOK_URL=
```

## Assets and licences

All website imagery, the Open Graph artwork, the site icon and the resource PDFs are included and ready to use. Imagery is original work created for this project by Jawad Iftikhar. See [`ASSET-LICENSES.md`](./ASSET-LICENSES.md) for the complete breakdown of image, font and icon licences.

## SEO

The template includes per-page metadata, canonical URLs, Open Graph and Twitter images, JSON-LD structured data, breadcrumbs, sitemap, robots.txt and an RSS feed. It is ready to be indexed as a studio website or adapted as a free website template.

Search-friendly repo topics and metadata are configured on the GitHub repository. If you fork it, update the canonical URL and repository links to your own.

## Licence

The source code is MIT licensed. Free to use, adapt and build on. A credit is appreciated but not required.

Imagery and downloadable documents are © Jawad Iftikhar. Fonts and icons retain their own open-source licences. See [`ASSET-LICENSES.md`](./ASSET-LICENSES.md) for details.

Designed and developed by **[Jawad Iftikhar](https://www.jawadiftikhar.com)**.
