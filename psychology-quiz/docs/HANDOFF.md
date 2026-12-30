# Product and design handoff

This document supports handoff from design/product to the company (engineering, product, or design team). Use it for onboarding, design consistency, and future iterations.

Deploy and day-to-day maintenance: [`OPERATIONS.md`](./OPERATIONS.md).  
Asset file list: [`ASSETS.md`](./ASSETS.md).  
Destination recommendation brief for people or other AIs: [`DESTINATIONS.md`](./DESTINATIONS.md).

---

## 1. Product overview

**Travel Personality Quiz** — A short, mobile-first quiz that assigns users one of six RIASEC-based traveler types and shows a result page with personality copy, destination recommendations (with external links), and a shareable card.

**Goal:** Engage users with a fun, shareable experience and drive traffic to partner destinations (for example KKday links in seed data).

### Scope (what is included)

- **Core flow:** Home → Intro → Quiz (10 questions) → Result (1 of 6 types)
- **Data source:** PostgreSQL via Prisma (questions, answers, traveler types)
- **Share and save:** Result screen can save the share image and share via the Web Share API, with a copy-link fallback
- **Sound:** Background music and per-question audio, with a mute toggle
- **Brand feel:** Mobile-first, animation-forward UI with type-specific theming

### Non-goals (not included)

- **Auth/accounts**
- **CMS/editor UI** for updating content (content is currently seeded)
- **Analytics, A/B testing, attribution** (recommended for the company to add)
- **Accessibility audit** beyond baseline semantics (recommended follow-up)

---

## 2. User flow

```
Home (/) → Intro (/intro) → Quiz (/quiz) → Result (/result?type=REALISTIC)
                ↑                  ↑              ↑
         3-screen             10 questions    One of 6 types
         carousel             (RIASEC)        + save/share + destinations
```

- **Home:** Australia-themed collage. CTA is **Press to start**. A left swipe in the bottom zone also continues. Background audio can start after the first tap. Sound toggle is in the top-right.
- **Intro:** Three screens (RIASEC explainer, how to play, what you will get). Swipe or pagination to move; **Start** on the last screen.
- **Quiz:** One question per screen. Answers map to RIASEC dimensions. Progress bar, back button, and sound toggle. Questions 6, 9, and 10 use image answers. All questions use full-bleed backgrounds. After the last answer, a short loading screen plays, then the result route opens.
- **Result:** Type-specific hero image (animal name, title, and personality copy are printed on the art), three destination cards, tips, and trivia. **Save** downloads the share image. **Share** uses the native share sheet when available. Seed `title` is used in share text and Open Graph. Seed `description` is used in Open Graph and matches the opening sentence printed on the result and share art.

Result URLs look like `/result?type=REALISTIC`. Shared links depend on that query param.

### Key behaviors (product requirements)

- **Quiz scoring:** Each selected answer adds 1 to a RIASEC dimension. The highest score wins. Implemented in `lib/calculateResult.ts`.
- **Tie-break:** If scores tie, the earlier type in this order wins: Realistic, Investigative, Artistic, Social, Enterprising, Conventional.
- **Data integrity:** Questions render in `order` sequence. Answers belong to their question.
- **Result type:** The same answers always produce the same type.
- **Destinations:** The result page shows **3 random destinations** from that type’s seed list on each load. Tips and trivia carousels also show **3 random items** from that type’s seeded lists.
- **Layout:** Home, intro, and quiz are capped at 430px wide. The result page uses `max-w-lg`. The quiz is meant to be used on a phone.

---

## 3. Design decisions (for consistency)

- **RIASEC model:** Six types — Realistic, Investigative, Artistic, Social, Enterprising, Conventional. Each type has a dedicated color (see `lib/types.ts` for `PERSONALITY_THEME_COLORS`). Result heroes load from `public/images/results/{type}.webp`.
- **Traveler type names in product copy:**

  | RIASEC | Title in seed |
  |--------|----------------|
  | Realistic | The Action Adventurer |
  | Investigative | The Curious Investigator |
  | Artistic | The Inspiration Seeker |
  | Social | The Warm Companion |
  | Enterprising | The Opportunistic Adventurer |
  | Conventional | The Planned Traveler |

- **Mobile-first:** Viewport is locked (`maximumScale: 1`, `userScalable: false`). Safe-area insets are used (`pb-safe`, `env(safe-area-inset-bottom)`).
- **Background audio:** `public/sounds/main-bg.mp3` starts after the first interaction on Home and continues across routes. Per-question clips are `/sounds/question-1.mp3` … `/sounds/question-5.mp3`. Questions 6–10 have no spoken clips. The sound toggle is already in the UI (`SoundToggleButton.tsx`).
- **Share cards:** One WebP per type in `public/images/share/`. Each card prints the site URL at the bottom (currently `australia-call.vision-verse.com.au`). If the public domain changes, replace all six files.

### Share behavior (as implemented)

- **Save:** Downloads the type’s share image.
- **Share:** Tries Web Share with the share image file when the browser supports it. Otherwise shares the result URL. If native share is unavailable or fails, copies the link.
- **Open Graph:** `app/result/page.tsx` sets title, description, Open Graph, and Twitter card metadata from the traveler type. Image paths in code are relative (`/images/share/...`). On the live host, previews currently resolve to `https://australia-call.vision-verse.com.au/images/share/...`. Set an absolute production site URL as the metadata base if you want that locked independently of the request host.
- **Tracking:** Outbound destination links and shares do not add attribution parameters. Add those if the company needs them.

---

## 4. Design tokens (implementation reference)

**Fonts** (loaded in `app/layout.tsx`):

| Purpose | Variable | Font |
|--------|----------|------|
| Sans / UI / body | `--font-inter` | Inter |
| Display / titles | `--font-permanent-marker` | Permanent Marker |
| Body / readable | `--font-bitter` | Bitter |

**Personality theme colors** (hex, in `lib/types.ts`):

| Type | Hex |
|------|-----|
| Realistic | `#0CB6FF` |
| Investigative | `#0055FF` |
| Artistic | `#8800FF` |
| Social | `#52DFC8` |
| Enterprising | `#FFA600` |
| Conventional | `#A0D951` |

**Global CSS:** `app/globals.css` defines `--background`, `--foreground`, Tailwind theme, safe-area spacing, and animation keyframes. A `prefers-color-scheme: dark` block exists, but the quiz screens use their own illustrated backgrounds and type colors.

---

## 5. Engineering overview (how it works)

### Runtime architecture

- **Next.js App Router** pages: `app/page.tsx`, `app/intro/page.tsx`, `app/quiz/page.tsx`, `app/result/page.tsx`
- **API routes (server):**
  - `GET /api/questions` returns questions + answers ordered by `order`
  - `GET /api/traveler-type/[type]` returns the traveler type payload for a valid RIASEC type
- **Result page:** Loads the traveler type **directly from Prisma** (and uses the same data for metadata). It does not have to go through the API route.
- **DB access:** Prisma client singleton in `lib/prisma.ts`
- **Scoring:** Client-side in `lib/calculateResult.ts` after the last answer

### Data model (Prisma)

Core tables (see `prisma/schema.prisma`):

- `Question`: `{ id, text, order, backgroundImage }`
- `Answer`: `{ id, text, questionId, riasecType, imageUrl? }`
- `TravelerType`: `{ riasecType (unique), title, description, imageUrl, shareImageUrl, destinations, tips, trivia }`

`TravelerType.destinations`, `tips`, and `trivia` are stored as JSON strings and parsed before render.

### Content updates

Current content is seeded via `prisma/seed.ts`. Updating content means:

- edit seed data
- re-run `npx prisma db seed`

Seed **deletes** existing questions, answers, and traveler types, then recreates them. Manual database edits are overwritten on the next seed. Full publish steps are in [`OPERATIONS.md`](./OPERATIONS.md).

If the company wants non-technical editing, plan a CMS or admin UI (future work).

---

## 6. Content and copy ownership

- **In code/DB:** Quiz questions, answer options, traveler type titles/descriptions, destination names/links, tips, and trivia live in **`prisma/seed.ts`**. Changing copy or links means editing the seed and re-seeding.
- **Partner links:** Seed data currently mixes KKday product URLs, `kkday.sjv.io` affiliate links, and official venue or operator sites. The company owns link validation, affiliate tagging, and legal/compliance.
- **Destination recommendations:** Use [`DESTINATIONS.md`](./DESTINATIONS.md) when asking a person or another AI for new Sydney or Melbourne picks. It locks personality matching, KKday vs official links, live-check rules, and the output format.
- **Destination images:** Name card photos after the destination, for example `public/images/destinations/bondi-beach-surf-lesson.webp`, and set seed `imageUrl` to that path. Do not number files by personality slot. Team steps: [`public/images/destinations/README.md`](../public/images/destinations/README.md).
- **Share URL:** The live URL is printed on the share images. Domain changes require new share images.

---

## 7. What to hand off to the company

| Item | Location / notes |
|------|-------------------|
| Repo + README | Root README and `psychology-quiz/` app; env via `.env.example` |
| Deploy and maintain | [`docs/OPERATIONS.md`](./OPERATIONS.md) |
| Database | PostgreSQL; schema, migrations, and seed in `prisma/` |
| Required assets | [`docs/ASSETS.md`](./ASSETS.md) |
| Destination recommendation brief | [`docs/DESTINATIONS.md`](./DESTINATIONS.md) |
| Design tokens | This doc + `lib/types.ts` + `app/globals.css` |
| Folder asset notes | `public/home/README.md`, `public/intro/README.md`, `public/icons/README.md`, `public/images/destinations/README.md` |
| Known limitations | Section 11 below |

---

## 8. Deployment and operations notes

Full runbook: **[`OPERATIONS.md`](./OPERATIONS.md)** (Vercel setup, env vars, seed policy, content updates, troubleshooting).

### Environment variables

- `DATABASE_URL` (required): PostgreSQL connection string.

### Build/seed behavior (important)

The app’s build script currently runs database steps (`prisma migrate deploy` and `prisma db seed`) before `next build`. Seed **deletes and recreates** all questions, answers, and traveler types.

- If the company deploys to an environment where **build runs without DB access**, change the pipeline to:
  - **Build:** `prisma generate && next build`
  - **Release step:** `prisma migrate deploy && prisma db seed` (or a one-time seed)
- Preview deployments must not share the production database while seed-on-build is enabled.

### Production safety

- Seeding on every deploy reloads content from `prisma/seed.ts`.
- Decide whether seed runs only on first provision, or becomes a controlled content-publish step.
- Share-card images print the site URL. If the public domain changes, replace the six files in `public/images/share/`.

---

## 9. QA checklist / acceptance criteria

Functional:

- [ ] Home loads on mobile; **Press to start** or swipe-left continues to intro
- [ ] Intro carousel works (swipe, pagination, Start)
- [ ] Quiz loads all 10 questions in order and renders all answers
- [ ] Selecting an answer advances as expected (no double-submits)
- [ ] Image answers on Q6 and Q10 show the still, then the GIF on select
- [ ] Image answers on Q9 show the five photo options
- [ ] Progress UI updates correctly across 10 questions
- [ ] Result page shows the correct traveler type for a known answer path
- [ ] Result URL `/result?type=REALISTIC` (and the other five keys) loads
- [ ] Three destination cards appear; links open (with tracking if required)
- [ ] Save downloads the share image
- [ ] Share works on iOS/Android/desktop (native share or copy-link fallback)
- [ ] Share-card printed URL matches the live site

Media:

- [ ] Sound toggle mutes and unmutes background and question audio
- [ ] Background audio respects browser autoplay policies (starts after a tap)
- [ ] All required assets exist (see `docs/ASSETS.md`)
- [ ] Question audio: Q1–Q5 play clips; Q6–Q10 have no spoken clips

Performance and stability:

- [ ] No server errors from `/api/questions`, `/api/traveler-type/[type]`, or `/result`
- [ ] Cold load is acceptable on a mobile network (company to define budget)

---

## 10. Suggested next steps for the company

1. Clone the repo, set `DATABASE_URL`, run migrations + seed, confirm the flow end-to-end. Follow [`OPERATIONS.md`](./OPERATIONS.md) to deploy.
2. Confirm assets in [`ASSETS.md`](./ASSETS.md). Questions 6–10 have no spoken clips.
3. Review copy and partner links in `prisma/seed.ts`. Add affiliate/tracking parameters if required.
4. Configure production (Vercel root directory `psychology-quiz`), add analytics/error tracking, and set an absolute site URL for Open Graph.
5. If the public domain changes, replace the six share-card images so the printed URL matches.
6. Optional: split seed out of `npm run build`, add tests/CI, and plan a CMS if non-developers need to edit copy.

---

## 11. Known limitations

- No CMS, auth, analytics, or automated tests.
- Seed-on-build wipes quiz tables on every production build.
- Per-question audio plays only for questions 1–5. Questions 6–10 have no spoken clips.
- Open Graph image paths in code are relative. The live host currently resolves them to absolute URLs.
- Destination recommendations, tips, and trivia are randomized (3 of the type’s list) on each result load.

---

*Document maintained for handoff. Update when flows, tokens, assets, or ownership change.*
