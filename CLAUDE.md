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
- `app/page.tsx` is a server component that renders every section. The hero holds the name, intro and the experience table side by side, so the key facts fit on the first screen. Projects, about and contact follow in compact bands.
- `components/experience-table.tsx` is the only client component: a small canvas pool game where each ball is a role (`ball` number in `lib/content.ts`), plus the role tabs and the panel for the selected role. Sinking a ball selects that role.
- `components/ball.tsx` is the SVG ball used on the role tabs, and owns the ball colours.
- `components/logo.tsx` is the site mark (a felt-blue pool ball with an S). The same drawing is the favicon in `app/icon.svg`, with `app/apple-icon.png` for phones.
- `app/opengraph-image.png` is the link preview image shown by LinkedIn, iMessage and others (1200 by 630, with alt text in `opengraph-image.alt.txt`). It is a static file, so re-export it if the name or titles change.
- `app/layout.tsx` sets metadata, loads fonts and mounts Vercel Analytics.

## Styling

- Tailwind v4 (`@import "tailwindcss"`), with theme tokens in the `@theme` block of `app/globals.css`.
- Light theme only. Colours are named after a pool table: `chalk` (page), `ink` (text), `felt` (blue cloth), `rail` (walnut), `one` (yellow accent).
- Fonts are self-hosted through Fontsource: Bricolage Grotesque (headings, `.display` and `.heading`) and Hanken Grotesk (body).
- Shared classes in `globals.css`: `.display`, `.heading`, `.link`, `.button`.

## Motion

Defined at the bottom of `globals.css`: `.enter` (staggered page-load rise, ordered by `--i`), `.reveal` (scroll-driven rise where the browser supports it), `.swap` (role panel fade). The table racks its balls with a short pop-in. Everything is off under `prefers-reduced-motion`.

## Writing

Copy is first person, plain and short. No em dashes.
