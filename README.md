# Alex's Portfolio

A small, accessible portfolio built with Next.js, React, TypeScript, Tailwind CSS, and a shadcn-compatible component structure. The site is designed for deployment on Vercel and is statically prerendered for fast delivery and reliable indexing.

## Features

- Next.js App Router with static page generation
- Tailwind CSS 4 and shadcn-compatible UI components
- Responsive, keyboard-accessible interface
- Reduced-motion support
- Per-page metadata, canonical URLs, Open Graph, and structured data
- Generated sitemap, robots file, and web app manifest
- Privacy-aware Swetrix analytics with Do Not Track support
- Content Security Policy and baseline security headers
- Vitest, Testing Library, and axe accessibility checks

## Local development

Requirements:

- Node.js 20.19 or newer
- npm

Install and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

Run the complete local verification suite:

```bash
npm run check
```

Individual commands are also available:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Project structure

```text
src/
├── app/
│   ├── contact/       Contact page
│   ├── privacy/       Privacy notice
│   ├── layout.tsx     Shared layout and site metadata
│   ├── not-found.tsx  Custom 404 page
│   └── page.tsx       Home page
├── components/
│   └── ui/             Reusable shadcn-style UI components
└── lib/                Shared component utilities
```

The `@/*` alias resolves to `src/*`, so the standard shadcn component import path
`@/components/ui/...` maps to `src/components/ui/...` in this project. New shadcn
components should be added there.

## Deploying to Vercel

1. Import the repository into Vercel.
2. Keep the detected framework preset as **Next.js**.
3. Use the default build command, `npm run build`.
4. Add the custom domain in the Vercel project settings after the first successful deployment.

No additional Vercel configuration or environment variables are required for the current site.
