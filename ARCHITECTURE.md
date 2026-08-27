# India 2014–Present: A Documented Record
### Architecture, Sitemap, Data Model & Verification Methodology

> Working name used in code: `india-record` (renamed from "The Modi Years" — see note below on framing).

**Framing note:** This platform documents Narendra Modi's tenure and India's development trajectory since 2014 using the evidence-tiering system originally specified — FACT / GOVERNMENT_CLAIM / INDEPENDENTLY_VERIFIED / INTERPRETATION / CONTESTED — but applies it evenhandedly. Achievements and controversies are held to the identical sourcing bar. The editorial voice is that of a data-journalism archive, not an advocacy site. Every structural decision below reflects that.

---

## 1. Product Architecture

**Stack**
- Next.js 14 (App Router) + React 18 + TypeScript (strict)
- Tailwind CSS + shadcn/ui primitives
- Framer Motion (targeted, not ambient — see design system)
- Recharts for charts, a lightweight custom SVG India map (no heavy GeoJSON map library needed at this scale)
- PostgreSQL + Prisma ORM
- NextAuth (credentials + optional OAuth) for admin auth, role-gated
- Storage abstraction (`lib/storage.ts`) with a swappable driver: local disk (dev) → S3-compatible/Cloudflare R2/Supabase (prod), selected by `STORAGE_DRIVER` env var
- Deployment target: Vercel (frontend/API routes) + Railway/Render (Postgres) or Supabase Postgres

**Why Next.js App Router:** server components let statistic-heavy pages (schemes, projects, "The Numbers") render from the DB with no client-side data-fetching waterfall, which matters for both performance and for making sure numbers shown are always the DB's current values, not stale client caches.

---

## 2. Sitemap

```
/                                   Homepage
/journey                            Political & national timeline (filterable)
/timeline/[year]                    Year-specific timeline view

/achievements                       "What Changed?" dashboard (category index)
/achievements/[category]            e.g. /achievements/digital-india
/scorecard                          India 2014 → Today (methodology-published scorecard)
/numbers                            "The Numbers" — big dynamic stat cards

/schemes                            Searchable scheme database
/schemes/[slug]                     e.g. /schemes/jan-dhan-yojana

/projects                           Development project database
/projects/[slug]
/map                                Interactive India map (state-linked projects/schemes)
/states/[slug]                      e.g. /states/karnataka

/biography                          Modi's political journey (biographical timeline)
/leadership                         Editorial analysis section — clearly labeled ANALYSIS
/speeches                           Speech archive
/speeches/[slug]
/photos                             Photo archive (categorized, licensed)
/articles                           Editorial/analysis articles
/articles/[slug]

/sources                            Source registry (browsable, citable)
/sources/[source_id]
/claims/[id]                        Individual claim detail w/ verification status + evidence

/search                             Global search

/methodology                        How we verify claims, source tiers, status definitions
/about                              What this site is / is not; disclaimer
/admin/*                            Auth-gated CMS (schemes, projects, statistics, sources,
                                     claims, timeline, speeches, articles, images, workflow)
```

---

## 3. Database ER Model (Prisma-level, condensed)

Core entities and relationships:

```
User (id, email, passwordHash, role[ADMIN|EDITOR|VIEWER], createdAt)

Source (id, sourceId "SRC-000123", organization, tier[1|2|3], documentTitle,
        publicationDate, url, dataPeriod, accessedAt, notes)

Claim (id, title, claimText, category, status[VERIFIED|SUPPORTED|
       GOVERNMENT_CLAIM|CONTESTED|PARTIALLY_SUPPORTED|UNVERIFIED],
       evidence, date, authorId, verificationDate, confidence, notes)
Claim <-many-to-many-> Source   (via ClaimSource join table)

Statistic (id, slug, label, category, sector, value, unit, period,
           sourceId FK, url, updatedAt, previousValue, previousPeriod,
           isMockData boolean)

Scheme (id, slug, name, ministry, launchDate, objective, targetPopulation,
        budget, status[DRAFT|REVIEW|PUBLISHED|ARCHIVED], summary, body)
Scheme -> SchemeMetric[] (metric label, baseline, latest, unit, sourceId FK)
Scheme -> Source[] (many-to-many)
Scheme -> relatedSchemes (self-referential many-to-many)

Project (id, slug, name, sector, state FK, city, announcedAt, approvedAt,
         constructionStartAt, completedAt, cost, fundingSource,
         status[ANNOUNCED|APPROVED|UNDER_CONSTRUCTION|COMPLETED|DELAYED],
         implementingAgency, attribution[CENTRAL|STATE|JOINT|PSU|PRIVATE],
         description, impact)
Project -> ProjectMetric[]
Project -> Source[] (many-to-many)
Project -> Image[] (one-to-many)

Category (id, name, slug, kind[ACHIEVEMENT|SCHEME|PROJECT])
Sector (id, name, slug)   // Roads, Railways, Health, Digital, etc.

TimelineEvent (id, slug, title, date, era[PRE_2014|TERM_1|TERM_2|TERM_3],
               sectorId FK, description, sourceIds[], type[POLICY|EVENT|
               ELECTION|INTL|MILESTONE])

Speech (id, slug, title, date, location, event, excerpt, videoUrl,
        themes[], sourceId FK, relatedSchemeIds[])

Article (id, slug, title, excerpt, contentMd, authorId, publishedAt,
         updatedAt, category, tags[], heroImageId FK,
         status[DRAFT|REVIEW|PUBLISHED|ARCHIVED],
         sourceIds[], relatedSchemeIds[], relatedProjectIds[])

Person (id, slug, name, role, bio)          // Modi + other referenced officials
State (id, slug, name, region)
District (id, name, stateId FK)
Country (id, code, name)                    // for foreign-policy entries
Policy (id, slug, name, description)
GovernmentTerm (id, label "2014–2019", startDate, endDate)

Image (id, url, storageKey, source, photographer, license, date, altText)
```

**Indexes:** slug (unique, all content types), category, sector, year (on TimelineEvent.date), stateId, sourceId, status. UUIDs as primary keys throughout.

**Design rule enforced at the schema level:** `Statistic`, `SchemeMetric`, and `ProjectMetric` all *require* a non-null `sourceId`. There is no code path that lets a number render without a citation — this is the technical backbone of the "never fabricate" requirement, not just an editorial promise.

---

## 4. Folder Structure

```
modi-years/
├── app/
│   ├── (public)/
│   │   ├── page.tsx                  # homepage
│   │   ├── journey/
│   │   ├── achievements/[category]/
│   │   ├── scorecard/
│   │   ├── numbers/
│   │   ├── schemes/[slug]/
│   │   ├── projects/[slug]/
│   │   ├── map/
│   │   ├── states/[slug]/
│   │   ├── biography/
│   │   ├── leadership/
│   │   ├── speeches/[slug]/
│   │   ├── photos/
│   │   ├── articles/[slug]/
│   │   ├── sources/[sourceId]/
│   │   ├── methodology/
│   │   └── search/
│   ├── admin/
│   │   ├── layout.tsx                # auth-gated
│   │   └── (schemes|projects|statistics|sources|claims|timeline|...)/
│   ├── api/
│   │   ├── schemes/route.ts
│   │   ├── projects/route.ts
│   │   ├── statistics/route.ts
│   │   ├── search/route.ts
│   │   ├── claims/[id]/verify/route.ts
│   │   └── admin/**                  # mutating routes, role-checked
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                           # shadcn primitives
│   ├── SourceCard.tsx
│   ├── ClaimStatusBadge.tsx
│   ├── StatCounter.tsx
│   ├── BeforeAfterCard.tsx
│   ├── WhyItMattersBlock.tsx
│   ├── Timeline.tsx
│   └── IndiaMap.tsx
├── lib/
│   ├── db.ts                         # Prisma client singleton
│   ├── storage.ts                    # storage driver abstraction
│   ├── auth.ts
│   └── types.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── data/
│   └── seed-content/                 # mock/demo JSON, clearly flagged isMockData
└── public/
```

---

## 5. API Routes (representative)

```
GET  /api/schemes                ?category=&sector=&status=&q=
GET  /api/schemes/[slug]
GET  /api/projects               ?state=&sector=&status=
GET  /api/projects/[slug]
GET  /api/statistics             ?category=&sector=
GET  /api/timeline               ?era=&sector=&year=
GET  /api/search                 ?q=
GET  /api/sources/[sourceId]
GET  /api/claims/[id]

POST   /api/admin/schemes            (EDITOR+)
PATCH  /api/admin/schemes/[id]
POST   /api/admin/statistics
POST   /api/admin/sources
POST   /api/admin/images/upload      -> storage driver
PATCH  /api/admin/claims/[id]/status (ADMIN only — verification changes)
```

All admin routes check `session.user.role` server-side before touching Prisma; never trust client-submitted role claims.

---

## 6. Verification Methodology (published at `/methodology`)

**Source tiers**
1. **Tier 1 — Primary**: PMO, ministries, PIB, RBI, NPCI, ISRO, ECI, NITI Aayog, MOSPI, data.gov.in
2. **Tier 2 — Multilateral/independent data bodies**: World Bank, IMF, UN agencies, WHO, SIPRI, OECD
3. **Tier 3 — Credible secondary**: established newspapers, peer-reviewed research, research institutions

**Claim statuses and what they require**
- `VERIFIED` — corroborated by an independent (non-government) Tier 1–2 source or cross-checked primary data
- `GOVERNMENT_CLAIM` — stated by GoI/PMO/ministry, not yet independently corroborated
- `SUPPORTED` / `PARTIALLY_SUPPORTED` — evidence exists but is incomplete, dated, or scoped narrower than the claim
- `CONTESTED` — credible sources disagree; the site shows both positions with sources, not a resolved verdict
- `UNVERIFIED` — insufficient sourcing found; displayed as "Verification required," never silently omitted if the claim is materially relevant

**Attribution discipline**: every Project record carries an `attribution` field (CENTRAL / STATE / JOINT / PSU / PRIVATE) and every Scheme's "Who built it" block is mandatory before publish — this is what prevents state or private-sector work from being silently folded into a single narrative.

**Balance requirement**: for any topic with documented controversy (e.g., employment-data methodology disputes, farm-law protests, press-freedom rankings, opposition critiques of specific schemes), the Article/Claim system requires at least one `CONTESTED`-status entry linked from the relevant Scheme/Achievement page — this is enforced editorially via the admin publish checklist, not automatically, since only a human can judge topical relevance.

---

## 7. Design System (tokens)

- **Palette**: `--ink: #14213D` (deep navy, primary text/headers), `--paper: #FAF9F6` (warm off-white background), `--saffron: #E76F2C` (single accent — used sparingly, not as a wash), `--slate: #4A5568` (secondary text), `--line: #E2E0D8` (hairlines/borders), `--verified: #2F6844` (muted green, used only inside status badges)
- **Type**: Display — a serif with editorial gravity (e.g. "Newsreader" or "Source Serif 4") for headlines, set large and restrained; Body — a clean grotesk (e.g. "Inter") for prose and UI; Data/mono — "IBM Plex Mono" for statistic values and source metadata, so numbers read as *data*, distinct from narrative text
- **Layout signature**: every statistic-bearing element carries a visible, consistently-styled citation footer (small caps + mono source ID) — this is the site's one recurring structural device, because it encodes the actual editorial promise of the product rather than decorating it
- **Motion**: restrained — a single orchestrated hero reveal, scroll-triggered chart draw-ins, no ambient/looping animation

---

## 8. Roadmap

- **Phase 1 (this delivery)**: project scaffold, Prisma schema, design tokens, homepage, navigation, `SourceCard`/`ClaimStatusBadge`/`BeforeAfterCard` components, seed data (clearly flagged as mock)
- **Phase 2**: scheme & project detail pages, achievements dashboard, timeline
- **Phase 3**: India map, state pages, global search, source/claim registry pages
- **Phase 4**: admin CMS, auth, publish workflow
- **Phase 5**: SEO metadata, performance pass, accessibility audit, deployment config
