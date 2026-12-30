# Operations, deployment, and maintenance

This is the runbook for the team that owns the Travel Personality Quiz after handoff. Use it to deploy, update content, and keep the app running without the original builders.

Related docs:

- Product and design: [`HANDOFF.md`](./HANDOFF.md)
- Asset file list: [`ASSETS.md`](./ASSETS.md)
- Destination recommendation brief: [`DESTINATIONS.md`](./DESTINATIONS.md)
- Local setup overview: root [`README.md`](../../README.md)
- App-folder quick start: [`../README.md`](../README.md)

---

## 1. What you are running

A mobile-first Next.js quiz:

1. Home (`/`)
2. Intro carousel (`/intro`)
3. Ten-question quiz (`/quiz`)
4. Result page (`/result?type=REALISTIC` and the other five RIASEC types), with Save and Share

Questions, answers, traveler-type copy, tips, trivia, and destination links live in **PostgreSQL**. Images and audio live in `public/`.

There is no CMS, login, or analytics in this repo. Content changes currently go through `prisma/seed.ts` plus a re-seed.

### Repo layout (important)

The Git repo root is **not** the app.

| Path | What it is |
|------|------------|
| Repo root | npm script wrapper only. Do **not** deploy this. |
| `psychology-quiz/` | The real app. Install, build, and deploy from here. |
| Root `package.json` | Convenience scripts that call into `psychology-quiz/`. |

GitHub: `https://github.com/Kloswasa/psychology-quiz-new`

Live site: `https://australia-call.vision-verse.com.au`

Always set the host’s **root directory** to `psychology-quiz`.

---

## 2. Stack and requirements

| Item | Value |
|------|--------|
| Node.js | 20 or newer (LTS recommended) |
| Package manager | npm (`package-lock.json` is committed) |
| Framework | Next.js 16 App Router, React 19 |
| Database | PostgreSQL via Prisma 6 |
| Required env | `DATABASE_URL` only |
| Hosting that fits | Vercel + Neon / Supabase / any managed Postgres |

The database must be reachable:

- at **build time**, because the current `build` script migrates and seeds
- at **runtime**, because `/api/questions`, `/api/traveler-type/[type]`, and `/result` all query Postgres (`/result` reads Prisma directly)

---

## 3. Environment variables

Copy the example and fill in a real connection string:

```bash
cd psychology-quiz
cp .env.example .env
```

| Variable | Required | Where it is used |
|----------|----------|------------------|
| `DATABASE_URL` | Yes | Prisma, API routes, result page, seed, migrations |

`.env` is gitignored. Put the production value in the host’s environment settings, not in the repo.

Typical hosted strings:

```text
# Neon
postgresql://USER:PASSWORD@HOST/DB?sslmode=require

# Supabase pooler (Prisma often needs pgbouncer=true)
postgresql://postgres.PROJECT:PASSWORD@HOST:6543/postgres?pgbouncer=true
```

For serverless hosts, prefer a **pooled** connection string. Direct connections can run out under traffic.

---

## 4. First local run

From the repo root:

```bash
cd psychology-quiz
npm install
cp .env.example .env
# edit .env and set DATABASE_URL
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands, all from `psychology-quiz/`:

| Command | What it does |
|---------|----------------|
| `npm run dev` | Local Next.js server |
| `npm run lint` | ESLint |
| `npx prisma migrate deploy` | Apply committed SQL migrations |
| `npx prisma db seed` | Wipe quiz tables and reload from `prisma/seed.ts` |
| `npx prisma studio` | Browse/edit DB rows in a GUI |
| `npm run build` | Generate client, migrate, seed, then `next build` |
| `npm run start` | Serve the production build |

---

## 5. Deploy to production (Vercel)

This is the recommended path. Other Node hosts work if they can run `next start` and reach Postgres.

### 5.1 Create the database

1. Create a PostgreSQL database (Neon, Supabase, RDS, etc.).
2. Copy the connection string.
3. Confirm it allows connections from the host (Vercel IPs / public internet) and uses SSL if required.

### 5.2 Create the Vercel project

1. Import `Kloswasa/psychology-quiz-new`.
2. Set **Root Directory** to `psychology-quiz`.
3. Framework preset: Next.js.
4. Node.js version: 20.x or 22.x.
5. Add environment variable `DATABASE_URL` for Production, Preview, and Development.
6. Leave Install Command as `npm install`.
7. Build Command: keep `npm run build` **only if** the build environment can reach the database. See section 5.3.
8. Output: default Next.js.

Deploy. Then open the production URL and walk the full flow: Home → Intro → Quiz → Result → Share.

### 5.3 Build vs release (read this before the first production deploy)

Current `psychology-quiz/package.json` build script:

```text
prisma generate && prisma migrate deploy && prisma db seed && next build
```

That means **every production build**:

1. Applies migrations
2. **Deletes all questions, answers, and traveler types**
3. Recreates them from `prisma/seed.ts`
4. Builds Next.js

Implications:

- The build **fails** if `DATABASE_URL` is missing or the DB is unreachable.
- Preview deployments that share the production database will **re-seed production** on every preview build.
- Any manual DB edits are wiped on the next seed.
- Question and answer IDs change after every seed (new `cuid()`s). That is fine for this app, because the quiz scores by RIASEC type, not by stored answer IDs.

**Safer production pipeline** (recommended once the first deploy works):

1. Change the build script to:

   ```json
   "build": "prisma generate && next build"
   ```

2. Run migrations as a release/ops step, not on every preview:

   ```bash
   npx prisma migrate deploy
   ```

3. Run seed only when content in `prisma/seed.ts` actually changed:

   ```bash
   npx prisma db seed
   ```

Until that split is in place, use a **separate database for Preview** so preview builds cannot wipe production content.

### 5.4 Custom domain and share cards

Share images in `public/images/share/` print the site URL at the bottom (currently `australia-call.vision-verse.com.au`). If the public URL or domain changes:

1. Update the printed URL on all six share images.
2. Replace the files in `public/images/share/`.
3. Redeploy.

Result pages already set Open Graph and Twitter metadata from the traveler type. On the live host, previews currently resolve to absolute `https://australia-call.vision-verse.com.au/images/share/...` URLs. Set the production site URL as the metadata base in `app/layout.tsx` if you want that locked independently of the request host.

### 5.5 Other hosts

Any host that can run Node 20+ and `next start` works:

```bash
cd psychology-quiz
npm ci
npx prisma migrate deploy
npx prisma db seed          # first provision, or when content changes
npm run build               # after splitting seed out of build, this is generate + next build
npm run start               # listens on port 3000 by default
```

Put a reverse proxy (HTTPS) in front. Keep `DATABASE_URL` in the process environment.

---

## 6. How content is stored and published

Source of truth for quiz content is **`psychology-quiz/prisma/seed.ts`**, not the live database.

The seed script:

1. `deleteMany` on answers, questions, and traveler types
2. Recreates six traveler types
3. Recreates questions in array order (`order` = 1…n)

To publish content:

```bash
cd psychology-quiz
# edit prisma/seed.ts
npx prisma db seed
```

If production still seeds on every build, committing the seed change and redeploying is enough. If seed is no longer part of the build, run the seed command against production after deploy.

Do not treat Prisma Studio edits as permanent. The next seed overwrites them.

### 6.1 Update question or answer copy

1. Edit the `questions` array in `prisma/seed.ts`.
2. Keep each answer’s `riasecType` as one of: `REALISTIC`, `INVESTIGATIVE`, `ARTISTIC`, `SOCIAL`, `ENTERPRISING`, `CONVENTIONAL`.
3. If a question uses images, set `imageUrl` and add the file under `public/images/`.
4. Re-seed.
5. Take the quiz and confirm the new copy appears in order.

The quiz UI currently assumes **10 questions** in a few places (progress defaults, answer array length starts at 10, then resizes after fetch). Adding or removing questions is possible, but retest the full flow.

### 6.2 Update traveler types, tips, trivia, destinations

Each type in `travelerTypes` has:

- `title`, `description` — Open Graph uses seed `description`; result and share art print the same opening sentence, then add an animal line
- `imageUrl`, `shareImageUrl` — `imageUrl` currently points at `/images/results/{type}.webp`
- `destinations[]` with `name`, `reason`, optional `url`, optional `imageUrl`
- `tips[]`, `trivia[]`

The result page picks **3 random destinations**, **3 random tips**, and **3 random trivia** from that type’s lists on each load. The traveler **type** itself is deterministic for a given set of answers.

The current seed mixes KKday product URLs, `kkday.sjv.io` affiliate links, and official venue or operator sites. The owning team should:

- replace or keep those links
- add affiliate/tracking parameters if required
- check that every URL still resolves

For a consistent way to choose replacement destinations, including KKday vs official links and live-check rules, use [`DESTINATIONS.md`](./DESTINATIONS.md).

Destination card images use slug filenames, not numbered slots. Save the photo as `public/images/destinations/<slug>.<ext>` and set `imageUrl` to `/images/destinations/<slug>.<ext>`. Adding or removing a destination does not require renaming other files. Team steps: [`public/images/destinations/README.md`](../public/images/destinations/README.md).

### 6.3 Scoring (do not change casually)

Scoring lives in `lib/calculateResult.ts`:

- each selected answer adds 1 to that answer’s RIASEC type
- the type with the highest score wins
- ties keep the earlier type in this order: Realistic, Investigative, Artistic, Social, Enterprising, Conventional

The result URL is `/result?type=REALISTIC` (uppercase type key). Shared links depend on that query param.

---

## 7. How to update assets

Static files are served from `psychology-quiz/public/`. After replacing a file, keep the **same path** unless you also update seed/code.

| What | Where | Notes |
|------|--------|------|
| Home art | `public/home/` | See `public/home/README.md` |
| Intro art | `public/intro/` | See `public/intro/README.md` |
| Quiz backgrounds | `public/images/backgrounds/questionN-bg.webp` | Paths are in seed |
| Answer images | `public/images/answers/` | Q6 and Q10 use `.gif` plus a matching `.webp` still |
| Destination photos | `public/images/destinations/` | Slug filenames must match seed `imageUrl`s. See `public/images/destinations/README.md` |
| Result heroes | `public/images/results/{type}.webp` | Result UI loads these by type |
| Result loading art | `public/images/results/result-{TYPE}.webp`, `quiz-loading.gif` | Preloaded during the quiz. Separate from the full result heroes |
| Share cards | `public/images/share/*.webp` | Print the site URL; update if the domain changes |
| Background music | `public/sounds/main-bg.mp3` | Starts after first tap on Home |
| Per-question audio | `public/sounds/question-N.mp3` | Quiz plays `question-1` … `question-5` |

Full checklist: [`ASSETS.md`](./ASSETS.md).

Known gaps to be aware of:

- `public/sounds/` has `question-1.mp3` through `question-5.mp3`. Questions 6–10 have no spoken clips.
- Share cards print the site URL. Update all six WebP files if the public domain changes.

The current file inventory is in [`ASSETS.md`](./ASSETS.md).

After asset changes, hard-refresh on a phone-sized viewport. The quiz preloads backgrounds, answer images, and result loading images before showing question 1.

---

## 8. Schema changes

Tables: `Question`, `Answer`, `TravelerType`. JSON for destinations/tips/trivia is stored as strings and parsed in the API and result page.

To change the schema:

```bash
cd psychology-quiz
# edit prisma/schema.prisma
npx prisma migrate dev --name describe_the_change
# commit prisma/migrations/<new_folder>/
```

On production, apply with `npx prisma migrate deploy`. Never edit old migration SQL that has already been applied.

Existing migrations:

- `prisma/migrations/0_init`
- `prisma/migrations/1_add_images`

---

## 9. Day-to-day maintenance playbooks

### Change copy or destinations

1. Branch from `main`.
2. Edit `prisma/seed.ts` and any new images.
3. Run locally: migrate, seed, `npm run dev`, complete the quiz.
4. Open a PR, merge, deploy.
5. If seed is not part of the production build, run `npx prisma db seed` against production.

### Change UI or animation

Most UI lives in `psychology-quiz/components/` and `psychology-quiz/app/`. Theme colors are in `lib/types.ts`. Fonts are loaded in `app/layout.tsx`. Global CSS is `app/globals.css`.

Retest on a narrow mobile width. Home, intro, and quiz are capped at 430px wide. The result page uses `max-w-lg`.

### Rotate database credentials

1. Create a new DB password / connection string.
2. Update `DATABASE_URL` in the host.
3. Redeploy so serverless functions pick up the new value.
4. Revoke the old credential.

### Roll back a bad deploy

On Vercel: open the project → Deployments → promote the last good deployment.

If a bad seed already ran, restore content by checking out the previous `prisma/seed.ts` and seeding again, or restore the database from the provider’s backup.

### Add a teammate

Give them:

- GitHub access to the repo
- Vercel (or host) access
- Database dashboard access
- This doc, `HANDOFF.md`, and `ASSETS.md`

They do **not** need a committed `.env`. They copy `.env.example` locally.

---

## 10. Troubleshooting

| Symptom | Likely cause | What to do |
|---------|----------------|------------|
| Build fails on Prisma | `DATABASE_URL` missing at build, or DB blocked | Set the env var on the host; allow the host to connect |
| Home loads, quiz stuck on “Loading questions…” | `/api/questions` failed | Check runtime `DATABASE_URL`, migrations, and that seed has been run |
| Result page says “Result not found” | Type missing in DB, or bad `?type=` | Re-seed; confirm URL uses `REALISTIC` etc. |
| Broken images | Path in seed/code does not match `public/` | Compare seed paths with files on disk |
| Share preview has no image | Crawler cannot reach the site, or share image path is wrong | Confirm the live share image URL; set `metadataBase` if previews need a fixed host |
| Printed URL on share card is wrong | Domain changed after share images were made | Replace the six share images |
| Audio missing on later questions | Questions 6–10 have no spoken clips | Expected. Add files and include those question numbers in `QUESTIONS_WITH_AUDIO` if they should speak |
| Preview deploy changed live quiz copy | Preview used the production DB and seed-on-build | Separate preview DB; stop seeding on every build |
| `prisma` / seed cannot find env | `.env` not in `psychology-quiz/` | Put `.env` next to `prisma/schema.prisma` |

Logs: Vercel function logs for API/result errors; `npm run dev` terminal locally.

---

## 11. Production checklist

Before calling a deploy done:

- [ ] Host root directory is `psychology-quiz`
- [ ] `DATABASE_URL` is set for Production (and Preview, if previews are enabled)
- [ ] Preview does **not** share the production database, or seed-on-build has been turned off
- [ ] Migrations applied
- [ ] Database seeded with current `prisma/seed.ts`
- [ ] Home, intro, all 10 questions, and a result page work on a phone
- [ ] Destination links open
- [ ] Save downloads the share image
- [ ] Share works on iOS and Android (native share or copy-link fallback)
- [ ] Share-card printed URL matches the live URL
- [ ] Sound toggle works on home, intro, quiz, and result
- [ ] HTTPS custom domain (if used) matches the printed URL on the share cards
- [ ] `.env` is not in git

Recommended follow-ups the current repo does not include:

- Analytics and error tracking
- CI that runs `lint` and a build
- Splitting migrate/seed out of `npm run build`
- CMS or admin UI if non-developers need to edit copy
- `metadataBase` for Open Graph, if previews should not depend on the request host
- Missing question audio for Q6–Q10

---

## 12. Ownership map

| Concern | Owner action | Location |
|---------|----------------|----------|
| Quiz questions and scoring types | Edit seed, re-seed | `prisma/seed.ts`, `lib/calculateResult.ts` |
| Result copy, tips, trivia, destinations | Edit seed, re-seed | `prisma/seed.ts`, `docs/DESTINATIONS.md` |
| Partner / affiliate URLs | Edit seed, re-seed, legal check | `prisma/seed.ts`, `docs/DESTINATIONS.md` |
| Images, audio, share cards | Replace files, keep paths | `public/`, `docs/ASSETS.md` |
| Theme colors and fonts | Code change | `lib/types.ts`, `app/layout.tsx`, `app/globals.css` |
| Database schema | Prisma migration | `prisma/schema.prisma` |
| Secrets | Host env only | `DATABASE_URL` |
| Domain / printed share URL | DNS + share images | Host settings, `public/images/share/` |

Keep this document updated when the deploy pipeline, env vars, or content workflow changes.
