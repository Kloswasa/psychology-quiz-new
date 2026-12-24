# Asset manifest

Static assets under `psychology-quiz/public/`. Paths below are relative to `public/` unless noted. Keep filenames in sync with `prisma/seed.ts` and the components that reference them.

Folder notes: [`public/home/README.md`](../public/home/README.md), [`public/intro/README.md`](../public/intro/README.md), [`public/icons/README.md`](../public/icons/README.md).

---

## 1. Icons (`public/icons/`)

The current UI draws the sound toggle as inline SVG in `SoundToggleButton.tsx`. Home uses a text CTA (**Press to start**), not an icon file.

These files are in the repo and unused by current components:

| File | Notes |
|------|--------|
| `swipe-up.svg` | Leftover from an earlier home CTA |
| `swipe-left.svg` | Unused |
| `sound.svg` | Unused; toggle is inline SVG |
| `mute.svg` | Unused; toggle is inline SVG |

---

## 2. Home page (`public/home/`)

Used by `HomePage.tsx`. Current files are PNG.

| File | Used as |
|------|---------|
| `home-background.png` | Full-screen background |
| `heading.png` | Main heading art |
| `sticker.png` | G'Day sticker |
| `polaroid-beach.png` | Beach polaroid |
| `polaroid-bushland.png` | Bushland polaroid |
| `koala-stamp.png` | Koala stamp |
| `emblem-circle.png` | Circle / sun emblem |
| `kangaroo.png` | Kangaroo |
| `boomerang.png` | Boomerang |
| `wildlife-sign.png` | Wildlife sign |

---

## 3. Intro (`public/intro/`)

| File | Used in | Notes |
|------|---------|--------|
| `visionverse-logo.png` | Intro page 1 | Logo on the RIASEC screen. Path in code is `intro/visionverse-logo.png` (relative). |
| `Hex.png` | Intro page 1 | Rotating RIASEC hex |
| `instruct1.png` | Intro page 2 | How-to illustration |
| `instruct2.png` | Intro page 2 | How-to illustration |
| `buself.png` | Intro page 2 | How-to illustration |
| `band.webp` | Intro page 3 | Sample experience image |
| `sample-surf.jpg` | — | Present in the folder; current intro page 3 uses `band.webp` |

---

## 4. Sounds (`public/sounds/`)

| File | Used in | Status |
|------|---------|--------|
| `main-bg.mp3` | `BackgroundAudio.tsx` | Present. Loops after first tap on Home. |
| `question-1.mp3` … `question-5.mp3` | Quiz page | Present |
| `question-6.mp3` … `question-10.mp3` | Quiz page | **Missing.** The quiz still requests these paths. Playback fails quietly. |

---

## 5. Images (`public/images/`)

### 5.1 Result heroes (what the UI loads)

`TravelerResult.tsx` loads `/images/results/{TYPE}.png`:

| Path |
|------|
| `results/REALISTIC.png` |
| `results/INVESTIGATIVE.png` |
| `results/ARTISTIC.png` |
| `results/SOCIAL.png` |
| `results/ENTERPRISING.png` |
| `results/CONVENTIONAL.png` |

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

`prisma/seed.ts` stores these paths on `TravelerType.imageUrl`. The result screen prefers `results/{TYPE}.png`, so missing `types/` files do not break the current result hero.

| RIASEC | Seed `imageUrl` | File on disk |
|--------|-----------------|--------------|
| Realistic | `/images/types/REALISTIC.png` | `types/` is empty |
| Investigative | `/images/types/INVESTIGATIVE.png` | `types/` is empty |
| Artistic | `/images/types/ARTISTIC.png` | `types/` is empty |
| Social | `/images/types/SOCIAL.png` | `types/` is empty |
| Enterprising | `/images/results/ENTERPRISING.png` | Present |
| Conventional | `/images/types/CONVENTIONAL.png` | `types/` is empty |

If you add files under `types/`, keep seed paths aligned. The result UI still keys off `results/{TYPE}.png`.

### 5.4 Share images (one per type)

These PNGs include a QR code. Replace all six if the public URL changes.

| Path | Seed / type |
|------|-------------|
| `share/adventure-seeker.png` | Realistic — The Adventure Seeker |
| `share/cultural-explorer.png` | Investigative — The Cultural Explorer |
| `share/creative-wanderer.png` | Artistic — The Creative Wanderer |
| `share/connection-traveler.png` | Social — The Connection Traveler |
| `share/opportunistic-adventurer.png` | Enterprising — The Opportunistic Adventurer |
| `share/planned-traveler.png` | Conventional — The Planned Traveler |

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
| Q9 | `answers/q9-1.png` … `q9-5.png` |
| Q10 | `answers/q10-1.gif` … `q10-4.gif` and `q10-1.webp` … `q10-4.webp` |

Questions 1–5, 7, and 8 use text answers only.

### 5.7 Destination images

Stored in seed as `imageUrl`. Naming: RIASEC prefix (`r`, `i`, `a`, `s`, `e`, `c`) plus number.

| Type | Files in seed and on disk |
|------|---------------------------|
| Realistic | `destinations/r-1.webp`, `r-2.jpeg`, `r-3.webp` … `r-7.webp`, `r-8.jpeg`, `r-9.webp`, `r-10.jpeg` |
| Investigative | `destinations/i-1.webp` … `i-6.webp`, `i-7.jpeg`, `i-8.webp`, `i-9.jpeg` |
| Artistic | `destinations/a-1.jpg`, `a-2.webp`, `a-3.webp`, `a-4.jpeg` … `a-6.jpeg`, `a-7.webp` |
| Social | `destinations/s-2.webp`, `s-3.png`, `s-4.jpeg` … `s-6.jpeg`, `s-7.webp` (no `s-1`) |
| Enterprising | `destinations/e-1.webp` … `e-4.webp`, `e-5.jpeg`, `e-6.jpeg` |
| Conventional | `destinations/c-1.webp` … `c-10.webp` |

Exact paths are in `prisma/seed.ts`. Keep this list in sync when adding or removing destinations.

---

## 6. Checklist

- [ ] `public/sounds/main-bg.mp3` and `question-1.mp3` … `question-5.mp3`
- [ ] Optional: add `question-6.mp3` … `question-10.mp3` if those questions should speak
- [ ] Home PNGs listed in section 2
- [ ] Intro files listed in section 3 that the UI references
- [ ] Result heroes: `public/images/results/{TYPE}.png` for all six types
- [ ] Result loading art: `quiz-loading.gif` and `result-{TYPE}.webp`
- [ ] Share images: all six `public/images/share/*.png`, QR pointing at the live URL
- [ ] Quiz backgrounds: `question1-bg.webp` … `question10-bg.webp`
- [ ] Answer images for Q6, Q9, Q10, including `.webp` stills for GIF questions
- [ ] Destination images referenced in seed

If any path in seed or code changes, update this manifest and the folder README.
