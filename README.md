# Travel Personality Quiz

A RIASEC-based travel personality quiz (Next.js): home → intro → quiz → result, with shareable outcomes and destination recommendations.

The real app lives in **`psychology-quiz/`**. The repo root only forwards npm scripts. Run install, build, and deploy from `psychology-quiz/`.

GitHub: [Kloswasa/psychology-quiz-new](https://github.com/Kloswasa/psychology-quiz-new)

Live site: [https://australia-call.vision-verse.com.au](https://australia-call.vision-verse.com.au)

## Docs

| Doc | Use it for |
|-----|------------|
| [`psychology-quiz/docs/OPERATIONS.md`](psychology-quiz/docs/OPERATIONS.md) | Deploy, env vars, seed policy, content updates, troubleshooting |
| [`psychology-quiz/docs/HANDOFF.md`](psychology-quiz/docs/HANDOFF.md) | Product flow, design tokens, scoring, share behavior |
| [`psychology-quiz/docs/DESTINATIONS.md`](psychology-quiz/docs/DESTINATIONS.md) | How to recommend Sydney/Melbourne destinations consistently |
| [`psychology-quiz/docs/ASSETS.md`](psychology-quiz/docs/ASSETS.md) | Required images and audio |
| [`psychology-quiz/public/images/destinations/README.md`](psychology-quiz/public/images/destinations/README.md) | How to name and add destination card images |
| [`psychology-quiz/public/home/README.md`](psychology-quiz/public/home/README.md) | Home page art |
| [`psychology-quiz/public/intro/README.md`](psychology-quiz/public/intro/README.md) | Intro carousel art |
| [`psychology-quiz/public/icons/README.md`](psychology-quiz/public/icons/README.md) | Icon folder notes |
| [`psychology-quiz/README.md`](psychology-quiz/README.md) | App-folder quick start |

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4, Framer Motion |
| Data | PostgreSQL + Prisma |
| Language | TypeScript |

## Prerequisites

- **Node.js** 20+ (LTS recommended)
- **PostgreSQL** (local or hosted, e.g. [Neon](https://neon.tech), [Supabase](https://supabase.com), [Vercel Postgres](https://vercel.com/storage/postgres))

## Quick start

All commands below are from the **`psychology-quiz`** app directory.

```bash
cd psychology-quiz
npm install
cp .env.example .env
# Edit .env and set DATABASE_URL to your PostgreSQL connection string
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The quiz and result pages read from the database. Migrate and seed before the first `npm run dev`.

**Note:** The `build` script runs `prisma generate`, `prisma migrate deploy`, and `prisma db seed`. Seed **deletes and reloads** quiz content. The database must be reachable at build time if you deploy with seed-on-build. See [`OPERATIONS.md`](psychology-quiz/docs/OPERATIONS.md).

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string (e.g. `postgresql://user:pass@host:5432/dbname`) |

See `.env.example` in the `psychology-quiz` folder. Do not commit `.env`; it is gitignored.

## Scripts

From the repo root, `npm run dev|build|start|lint` forwards to `psychology-quiz/`. Prefer running scripts inside `psychology-quiz/`:

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Generate Prisma client, run migrations, seed DB, build Next.js |
| `npm run start` | Run production server (after `build`) |
| `npm run lint` | Run ESLint |

## Project structure (app: `psychology-quiz/`)

```
psychology-quiz/
├── app/
│   ├── page.tsx           # Home
│   ├── intro/page.tsx     # Intro carousel
│   ├── quiz/page.tsx      # Quiz flow
│   ├── result/page.tsx    # Result + share (reads DB by ?type=)
│   ├── api/
│   │   ├── questions/     # GET quiz questions
│   │   └── traveler-type/[type]/  # GET result by RIASEC type
│   ├── layout.tsx
│   └── globals.css
├── components/            # UI (Home, Intro, Quiz, Result, Share, audio)
├── docs/                  # HANDOFF, OPERATIONS, DESTINATIONS, ASSETS
├── lib/
│   ├── prisma.ts          # Prisma singleton
│   ├── types.ts           # RiasecType, theme colors
│   └── calculateResult.ts # Scoring and tie-break
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts            # Source of truth for quiz content
└── public/                # Static assets (see docs/ASSETS.md)
```

## Assets and content

- **Media:** Images and sounds live under `public/`. See **`psychology-quiz/docs/ASSETS.md`**.
- **Copy and destinations:** Questions, answers, traveler-type copy, and destination links are in **`prisma/seed.ts`**. Edit the seed and re-run `npx prisma db seed` to publish content. The next seed overwrites manual database edits.

## Deployment

On Vercel (or any host), set the root directory to **`psychology-quiz`**.

1. Provision PostgreSQL and set `DATABASE_URL` in the host environment.
2. Migrate and seed the database (`npx prisma migrate deploy` and `npx prisma db seed` from `psychology-quiz/`).
3. Build and start from `psychology-quiz/` (`npm run build` then `npm run start`), or connect the repo to Vercel.

The current `build` script also migrates and seeds, so the database must be reachable at build time. Preview deployments that share the production database will re-seed production. Full deploy steps, preview-database warnings, and content-update playbooks are in **`psychology-quiz/docs/OPERATIONS.md`**.

## License

Proprietary / as agreed with the company.
