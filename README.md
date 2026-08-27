# India 2014–Present: A Documented Record

Phase 1 scaffold. See `ARCHITECTURE.md` for the full sitemap, ER model,
folder structure, API design, and verification methodology.

## What's included in this phase
- Next.js App Router project scaffold (TypeScript strict, Tailwind)
- Prisma schema implementing the full data model (Source, Claim, Statistic,
  Scheme, Project, TimelineEvent, Speech, Article, Image, State, User/Role)
- Design system tokens (colors, type, the recurring source-citation footer)
- Homepage with hero, claim-status legend, sample "What Changed?" cards
  (flagged as mock data), and section links
- `/methodology` page publishing the verification standard
- Core reusable components: `ClaimStatusBadge`, `SourceCard`, `BeforeAfterCard`

## Getting started locally
```bash
npm install
cp .env.example .env      # fill in a real DATABASE_URL
npx prisma db push
npm run dev
```

## Not yet built (see ARCHITECTURE.md roadmap, Phases 2–5)
Scheme/project detail pages, achievements dashboard, India map, state
pages, global search, source/claim registry pages, admin CMS + auth, SEO
metadata generation, and the seeded demo dataset (20 schemes / 20 projects
/ 30 statistics / etc.) called for in the original spec.

## Editorial framing
This project intentionally does not build the "pro-Modi" advocacy site as
originally briefed. It implements the same rigorous sourcing/verification
architecture in service of an evenhanded record — see the framing note at
the top of ARCHITECTURE.md.
