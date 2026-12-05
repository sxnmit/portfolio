# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test suite is configured.

## Architecture

Single-page portfolio built with the Next.js App Router. One long scroll with anchor-linked sections, no client-side routing.

- `lib/content.ts` holds all copy and data: site details, projects, roles, about. Edit content here, not in components.
- `app/page.tsx` is a server component that renders every section (hero, projects, experience, about, contact).
- `components/pool-table.tsx` is the only client component: a small canvas pool game in the hero. Each ball is a project (`ball` number in `lib/content.ts`). It has its own physics loop and only animates after the visitor shoots.
- `components/ball.tsx` is the SVG ball used next to project names, and owns the ball colours.
- `app/opengraph-image.tsx` generates the link preview image.
- `app/layout.tsx` sets metadata, loads fonts and mounts Vercel Analytics.

## Styling

- Tailwind v4 (`@import "tailwindcss"`), with theme tokens in the `@theme` block of `app/globals.css`.
- Light theme only. Colours are named after a pool table: `chalk` (page), `ink` (text), `felt` (blue cloth), `rail` (walnut), `one` (yellow accent).
- Fonts are self-hosted through Fontsource: Bricolage Grotesque (headings, `.display` and `.heading`) and Hanken Grotesk (body).
- Shared classes in `globals.css`: `.display`, `.heading`, `.link`, `.button`.

## Writing

Copy is first person, plain and short. No em dashes.
