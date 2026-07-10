# VIIN — Vietnam Impact Investing Network

The digital home of Vietnam's impact investing ecosystem. Built with Next.js
(App Router), TypeScript and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

```bash
npm run build   # production build (fully statically generated)
npm run lint    # ESLint
```

## Architecture

The site is organized around four core products, each answering one user
question:

- **Ecosystem** (`/ecosystem`) — who is shaping Vietnam's impact ecosystem,
  explored by Focus Area and organization directory.
- **Knowledge** (`/knowledge`) — reports, articles, case studies and data
  insights.
- **Community** (`/community`) — meetups, Communities of Practice, the
  annual Impact Summit and recent activity recaps.
- **About** (`/about`) — mission, vision, delivery pathways, roadmap,
  leadership, members and partners.

### Data model

All content lives in `src/data/*.ts` as typed mock data (see `src/types`),
with cross-entity queries composed in `src/lib/data.ts`. The core entities —
`Organization`, `FocusArea`, `KnowledgeAsset`, `CommunityActivity`,
`Person`, `Location` — reference each other by id/slug, mirroring how a
headless CMS (Contentful, Sanity, Strapi) would model relationships. Swapping
in a real CMS later means replacing the fetchers in `src/data/*.ts` and
`src/lib/data.ts` — page components and UI don't need to change.

**Note:** the organizations, knowledge assets and community activities
included are illustrative sample content demonstrating the platform's data
model. Replace with real VIIN ecosystem data before launch.

### Components

- `src/components/ui` — primitives (Button, Badge, SectionHeading, Monogram, etc.)
- `src/components/layout` — Header, Footer, Container
- `src/components/cards` — reusable entity cards (Organization, FocusArea, Knowledge, Activity)
- `src/components/home`, `src/components/ecosystem`, `src/components/knowledge`, `src/components/about` — page-specific sections

All pages are statically generated at build time (`generateStaticParams`).
