# Asset manifest

Static assets under `psychology-quiz/public/`. Paths below are relative to `public/` unless noted. Keep filenames in sync with `prisma/seed.ts` and the components that reference them.

Folder notes: [`public/home/README.md`](../public/home/README.md), [`public/intro/README.md`](../public/intro/README.md), [`public/images/destinations/README.md`](../public/images/destinations/README.md).

---

## 1. Icons

The current UI does not load icon files. The sound toggle is inline SVG in `SoundToggleButton.tsx`. Home uses the **Press to start** text CTA.

---

## 2. Home page (`public/home/`)

Used by `HomePage.tsx`. Current files are WebP.

| File | Used as |
|------|---------|
| `home_background.webp` | Full-screen background |
| `heading.webp` | Main heading art |
| `sticker.webp` | G'Day sticker |
| `polaroid-beach.webp` | Beach polaroid |
| `polaroid-bushland.webp` | Bushland polaroid |
| `stamp.webp` | Koala stamp |
| `sun.webp` | Circle / sun emblem |
| `kangaroo.webp` | Kangaroo |
| `boomerang.webp` | Boomerang |
| `sign.webp` | Wildlife sign |

---

## 3. Intro (`public/intro/`)

| File | Used in | Notes |
|------|---------|--------|
| `visionverse_logo.webp` | Intro page 1 | Logo on the RIASEC screen. Path in code is `intro/visionverse_logo.webp` (relative). |
| `hex.webp` | Intro page 1 | Rotating RIASEC hex |
| `instruct1.webp` | Intro page 2 | How-to illustration |
| `instruct2.webp` | Intro page 2 | How-to illustration |
| `buself.webp` | Intro page 2 | How-to illustration |
| `band.webp` | Intro page 3 | Sample experience image |

---

## 4. Sounds (`public/sounds/`)

| File | Used in | Status |
|------|---------|--------|
| `main-bg.mp3` | `BackgroundAudio.tsx` | Present. Loops after first tap on Home. |
| `question-1.mp3` … `question-5.mp3` | Quiz page | Present |
| `question-6.mp3` … `question-10.mp3` | — | Not used. Questions 6–10 have no spoken clips. |

---

## 5. Images (`public/images/`)

### 5.1 Result heroes (what the UI loads)

`TravelerResult.tsx` loads `/images/results/{type}.webp`:

| Path |
|------|
| `results/realistic.webp` |
| `results/investigative.webp` |
| `results/artistic.webp` |
| `results/social.webp` |
| `results/enterprising.webp` |
| `results/conventional.webp` |

### 5.2 Result loading art

Preloaded on the quiz page and shown while the result is calculated:

| Path |
|------|
| `results/quiz-loading.gif` |
| `results/result-REALISTIC.webp` |
| `results/result-INVESTIGATIVE.webp` |
| `results/result-ARTISTIC.webp` |
| `results/result-SOCIAL.webp` |
| `results/result-ENTERPRISING.webp` |
| `results/result-CONVENTIONAL.webp` |

### 5.3 Seed `imageUrl` for traveler types

`prisma/seed.ts` stores these paths on `TravelerType.imageUrl`. The result screen prefers `results/{type}.webp`, so missing `types/` files do not break the current result hero.

| RIASEC | Seed `imageUrl` | File on disk |
|--------|-----------------|--------------|
| Realistic | `/images/types/REALISTIC.png` | `types/` is empty |
| Investigative | `/images/types/INVESTIGATIVE.png` | `types/` is empty |
| Artistic | `/images/types/ARTISTIC.png` | `types/` is empty |
| Social | `/images/types/SOCIAL.png` | `types/` is empty |
| Enterprising | `/images/results/enterprising.webp` | Present |
| Conventional | `/images/types/CONVENTIONAL.png` | `types/` is empty |

If you add files under `types/`, keep seed paths aligned. The result UI still keys off `results/{type}.webp`.

### 5.4 Share images (one per type)

These WebP files print the site URL at the bottom (currently `australia-call.vision-verse.com.au`). Replace all six if the public URL changes.

| Path | Seed / type |
|------|-------------|
| `share/the_action_adventurer.webp` | Realistic — The Action Adventurer |
| `share/the_curious_investigator.webp` | Investigative — The Curious Investigator |
| `share/the_inspiration_seeker.webp` | Artistic — The Inspiration Seeker |
| `share/the_warm_companion.webp` | Social — The Warm Companion |
| `share/opportunistic_adventurer.webp` | Enterprising — The Opportunistic Adventurer |
| `share/planned_traveler.webp` | Conventional — The Planned Traveler |

### 5.5 Quiz backgrounds

Seed uses `.webp` for every question:

| Path |
|------|
| `backgrounds/question1-bg.webp` |
| `backgrounds/question2-bg.webp` |
| `backgrounds/question3-bg.webp` |
| `backgrounds/question4-bg.webp` |
| `backgrounds/question5-bg.webp` |
| `backgrounds/question6-bg.webp` |
| `backgrounds/question7-bg.webp` |
| `backgrounds/question8-bg.webp` |
| `backgrounds/question9-bg.webp` |
| `backgrounds/question10-bg.webp` |

### 5.6 Answer images

GIF answers need a matching `.webp` still with the same basename. The UI shows the still first and swaps to the GIF on select.

| Question | Files |
|----------|--------|
| Q6 | `answers/q6-1.gif` … `q6-4.gif` and `q6-1.webp` … `q6-4.webp` |
| Q9 | `answers/q9_1.webp` … `q9_5.webp` |
| Q10 | `answers/q10-1.gif` … `q10-4.gif` and `q10-1.webp` … `q10-4.webp` |

Questions 1–5, 7, and 8 use text answers only.

### 5.7 Destination images

Stored in seed as `imageUrl`. Files live in `public/images/destinations/` and are named after the destination, for example `destinations/bondi-beach-surf-lesson.webp`.

Do not number files by personality slot (`r-1.webp`, `i-2.webp`). Adding, removing, or reordering a destination should not require renaming other files. Team steps are in [`public/images/destinations/README.md`](../public/images/destinations/README.md).

| File | Seed use |
|------|----------|
| `destinations/agnsw-mca-seasonal-exhibitions.webp` | Artistic |
| `destinations/aqua-sculpt-floating-pilates-at-park-hyatt-melbourne.webp` | Enterprising |
| `destinations/art-laneway-arcade-and-culture-tour.webp` | Artistic |
| `destinations/australian-national-maritime-museum-ticket.webp` | Conventional |
| `destinations/bellarine-fishing-beer-tasting.webp` | Realistic, Enterprising |
| `destinations/bondi-beach-surf-lesson.webp` | Realistic |
| `destinations/broken-bay-pearl-tour.jpeg` | Investigative |
| `destinations/ceres-community-environment-park.jpeg` | Social |
| `destinations/fitzroy-market.jpg` | Artistic |
| `destinations/grand-canyon-walking-track.webp` | Realistic |
| `destinations/great-ocean-road-2-day-tour.webp` | Conventional |
| `destinations/great-ocean-road-penguin-parade-3-day.webp` | Conventional |
| `destinations/great-ocean-road-skydiving.jpeg` | Realistic |
| `destinations/hunter-valley-day-tour-sydney.webp` | Conventional |
| `destinations/hunter-valley-hot-air-balloon.webp` | Realistic |
| `destinations/hunter-valley-wineries-day-trip.webp` | Investigative |
| `destinations/irukandji-shark-ray-encounters.webp` | Social |
| `destinations/legoland-discovery-centre-melbourne.webp` | Artistic |
| `destinations/marrickville-munch-food-tour.webp` | Enterprising |
| `destinations/melbourne-4-day-fun-tour.webp` | Conventional |
| `destinations/melbourne-connect.jpeg` | Enterprising |
| `destinations/melbourne-foodies-bucket-list.webp` | Artistic |
| `destinations/melbourne-goldfields-city-day-tour.webp` | Conventional |
| `destinations/melbourne-guided-chocolate-walking-tour.webp` | Social |
| `destinations/melbourne-moonlight-kayak.webp` | Realistic |
| `destinations/melbourne-tandem-skydiving.webp` | Realistic |
| `destinations/melbourne-tram-museum.jpeg` | Investigative |
| `destinations/melbourne-zoo-general-admission-ticket.webp` | Conventional |
| `destinations/ngv-triennial-2026.jpg` | Artistic |
| `destinations/old-melbourne-ghost-tour.webp` | Realistic |
| `destinations/phillip-island-penguin-parade.png` | Social |
| `destinations/pokolbin-shiraz-vertical-tasting.jpeg` | Enterprising |
| `destinations/secrets-of-pearling-farm-cruise.webp` | Investigative |
| `destinations/sovereign-hill.webp` | Investigative |
| `destinations/starward-distillery-tour-whisky-tasting.webp` | Enterprising |
| `destinations/sydney-attractions-combo-pass.webp` | Conventional |
| `destinations/sydney-harbour-bridgeclimb.webp` | Realistic |
| `destinations/sydney-harbour-theatrical-pirates-cruise.webp` | Social |
| `destinations/sydney-opera-house-architectural-tour.webp` | Investigative |
| `destinations/sydney-opera-house-backstage-tour.webp` | Investigative |
| `destinations/sydney-opera-house-great-opera-hits.jpeg` | Artistic |
| `destinations/taronga-zoo-harbour-cruise.webp` | Conventional |
| `destinations/torquay-surfing-lesson.webp` | Enterprising |
| `destinations/tribal-warrior-aboriginal-cultural-cruise.webp` | Investigative |
| `destinations/wilsons-promontory-wilderness-tour.webp` | Enterprising |
| `destinations/wollongong-skydiving.jpeg` | Realistic |
| `destinations/yarra-river-2-hour-guided-canoe-nature-tour.webp` | Social |
| `destinations/yarra-valley-wine-tour.webp` | Investigative |
| `destinations/wildlife-wonders-dawn-tour.webp` | Investigative (commented) |
| `destinations/essential-melbourne-walking-tour.webp` | Unused; not in current seed |
| `destinations/grand-canyon-walking-track.jpg` | Unused duplicate; seed uses the `.webp` |
| `destinations/great-ocean-road-grampians-3d2n.webp` | Unused; not in current seed |
| `destinations/hunter-valley-broken-bay-pearl-3d2n.webp` | Unused; not in current seed |
| `destinations/luna-park-melbourne.webp` | Unused; not in current seed |
| `destinations/manly-cove-kayak-tour.webp` | Unused; not in current seed |
| `destinations/ngv-winter-masterpieces-2025.jpeg` | Unused; not in current seed |
| `destinations/paint-and-sip-sydney-tower-eye.jpeg` | Unused; not in current seed |
| `destinations/phillip-island-thundercat-boat-tour.jpeg` | Unused; not in current seed |
| `destinations/stefano-marvello-cooking-class.jpeg` | Unused; not in current seed |
| `destinations/sydney-1-day-tour.webp` | Unused; not in current seed |
| `destinations/sydney-walking-tour.jpeg` | Unused; not in current seed |

Exact paths are in `prisma/seed.ts`. Keep this list in sync when adding or removing destinations.

---

## 6. Checklist

- [ ] `public/sounds/main-bg.mp3` and `question-1.mp3` … `question-5.mp3`
- [ ] Questions 6–10 have no spoken clips; the quiz does not request audio for them
- [ ] Home WebP files listed in section 2
- [ ] Intro files listed in section 3 that the UI references
- [ ] Result heroes: `public/images/results/{type}.webp` for all six types
- [ ] Result loading art: `quiz-loading.gif` and `result-{TYPE}.webp`
- [ ] Share images: all six `public/images/share/*.webp`, printed URL matching the live site
- [ ] Quiz backgrounds: `question1-bg.webp` … `question10-bg.webp`
- [ ] Answer images for Q6, Q9, Q10, including `.webp` stills for GIF questions
- [ ] Destination images referenced in seed

If any path in seed or code changes, update this manifest and the folder README.
