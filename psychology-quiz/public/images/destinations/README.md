# Destination card images

Photos for result-page destination cards. Each file is named after the destination, not a personality slot.

Full asset list: [`docs/ASSETS.md`](../../../docs/ASSETS.md).  
How to choose new destinations: [`docs/DESTINATIONS.md`](../../../docs/DESTINATIONS.md).  
How to publish seed changes: [`docs/OPERATIONS.md`](../../../docs/OPERATIONS.md).

---

## Naming

Use a lowercase kebab-case slug of the destination name, plus the real file extension:

```text
sydney-harbour-bridgeclimb.webp
bondi-beach-surf-lesson.webp
phillip-island-penguin-parade.png
```

Then set that destination’s `imageUrl` in `prisma/seed.ts` to:

```ts
imageUrl: '/images/destinations/sydney-harbour-bridgeclimb.webp'
```

Rules:

- Prefer `.webp` for new files. Keep `.jpeg`, `.jpg`, or `.png` when that is the file you already have.
- Do not use numbered names such as `r-1.webp` or `i-2.webp`. Adding, removing, or reordering a destination must not require renaming other files.
- Two destinations may share one file when the photo is the same. Example: Bellarine fishing and beer tasting is used by both Realistic and Enterprising.
- If a destination is commented out in seed, keep its image file so the card still works if the entry is restored.
- If you rename a destination, you may keep the old filename as long as seed `imageUrl` still points at that file.

---

## Team update steps

1. Save the photo in this folder using the slug filename.
2. In `prisma/seed.ts`, set that destination’s `imageUrl` to `/images/destinations/<slug>.<ext>`.
3. Update the file list in [`docs/ASSETS.md`](../../../docs/ASSETS.md).
4. Re-seed only when the owner asks to publish. Seed wipes and reloads quiz tables. Follow [`docs/OPERATIONS.md`](../../../docs/OPERATIONS.md).
5. Open `/result?type=REALISTIC` and the other five types. Confirm the card image loads.

The result page reads `imageUrl` from the database. Changing the file or seed without publishing leaves live cards on the old path.

---

## Current files

Exact paths live in `prisma/seed.ts`. Files are grouped by personality type.

### Realistic — The Adventure Seeker

| File | Notes |
|------|--------|
| `old-melbourne-ghost-tour.webp` | |
| `great-ocean-road-skydiving.jpeg` | |
| `bondi-beach-surf-lesson.webp` | |
| `melbourne-tandem-skydiving.webp` | |
| `melbourne-moonlight-kayak.webp` | |
| `bellarine-fishing-beer-tasting.webp` | Shared with Enterprising |
| `hunter-valley-hot-air-balloon.webp` | |
| `wollongong-skydiving.jpeg` | |
| `sydney-harbour-bridgeclimb.webp` | Referenced in seed; file not on disk yet |
| `manly-cove-kayak-tour.webp` | Removed from current seed; still used by live DB until republish |
| `phillip-island-thundercat-boat-tour.jpeg` | Removed from current seed; still used by live DB until republish |

### Investigative — The Cultural Explorer

| File | Notes |
|------|--------|
| `sovereign-hill.webp` | |
| `wildlife-wonders-dawn-tour.webp` | Commented in seed |
| `yarra-valley-wine-tour.webp` | |
| `sydney-opera-house-backstage-tour.webp` | |
| `hunter-valley-wineries-day-trip.webp` | |
| `secrets-of-pearling-farm-cruise.webp` | |
| `broken-bay-pearl-tour.jpeg` | |
| `sydney-opera-house-architectural-tour.webp` | |
| `melbourne-tram-museum.jpeg` | |
| `tribal-warrior-aboriginal-cultural-cruise.webp` | |

### Artistic — The Creative Wanderer

| File | Notes |
|------|--------|
| `fitzroy-market.jpg` | |
| `melbourne-foodies-bucket-list.webp` | |
| `legoland-discovery-centre-melbourne.webp` | |
| `ngv-winter-masterpieces-2025.jpeg` | Commented in seed |
| `paint-and-sip-sydney-tower-eye.jpeg` | Commented in seed |
| `sydney-opera-house-great-opera-hits.jpeg` | |
| `agnsw-mca-seasonal-exhibitions.webp` | |

### Social — The Connection Traveler

| File | Notes |
|------|--------|
| `luna-park-melbourne.webp` | Commented in seed |
| `phillip-island-penguin-parade.png` | |
| `stefano-marvello-cooking-class.jpeg` | Commented in seed |
| `sydney-walking-tour.jpeg` | Commented in seed |
| `ceres-community-environment-park.jpeg` | |
| `irukandji-shark-ray-encounters.webp` | |

### Enterprising — The Opportunistic Adventurer

| File | Notes |
|------|--------|
| `torquay-surfing-lesson.webp` | |
| `bellarine-fishing-beer-tasting.webp` | Shared with Realistic |
| `wilsons-promontory-wilderness-tour.webp` | |
| `marrickville-munch-food-tour.webp` | |
| `pokolbin-shiraz-vertical-tasting.jpeg` | |
| `melbourne-connect.jpeg` | |

### Conventional — The Planned Traveler

| File | Notes |
|------|--------|
| `great-ocean-road-penguin-parade-3-day.webp` | |
| `great-ocean-road-grampians-3d2n.webp` | Commented in seed |
| `great-ocean-road-2-day-tour.webp` | |
| `melbourne-4-day-fun-tour.webp` | |
| `melbourne-goldfields-city-day-tour.webp` | |
| `essential-melbourne-walking-tour.webp` | Commented in seed |
| `hunter-valley-broken-bay-pearl-3d2n.webp` | Commented in seed |
| `hunter-valley-day-tour-sydney.webp` | |
| `taronga-zoo-harbour-cruise.webp` | |
| `sydney-1-day-tour.webp` | Commented in seed |

Add `sydney-harbour-bridgeclimb.webp` before publishing those Realistic cards.
