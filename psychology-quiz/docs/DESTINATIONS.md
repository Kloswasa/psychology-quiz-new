# Destination recommendation handoff

Use this document when a person or another AI needs to recommend destinations for the Travel Personality Quiz and keep the picks consistent across cities, link sources, and models.

Product context: [`HANDOFF.md`](./HANDOFF.md).  
How to publish seed changes: [`OPERATIONS.md`](./OPERATIONS.md).  
Current destination lists: `prisma/seed.ts`.

The result page shows **3 random destinations** from that type’s seed list. A recommendation is only useful if it can later be stored as:

```ts
{ name: string; reason: string; url?: string; imageUrl?: string }
```

Keep `reason` short. The result card shows about two lines.

---

## 1. What to prepare before asking an AI

Give the model every input below. If one is missing, different models will invent different defaults.

| Input | Required | Allowed values | Default if the requester omits it |
|------|----------|----------------|-----------------------------------|
| City | Yes | `Sydney`, `Melbourne` | Ask. Do not guess. |
| Count | Yes | `1` per personality, or a full seed list | `1` per personality |
| Personalities | Yes | The 6 RIASEC types below | All 6 |
| Link mode | Yes | `kkday` or `official` | Ask. Do not mix modes in one answer. |
| Geography | Yes | `city` or `day-trip` | `day-trip` within about 2.5 hours |
| Check date | Yes | Today’s date | The date of the request |
| Output | Yes | Table + JSON | Both |

Also attach:

1. The 6 personality definitions in section 3
2. The live / expired / sold-out rules in section 5
3. The current `prisma/seed.ts` destination list, so expired quiz links are not recommended again
4. One accepted example and one rejected example from section 8

---

## 2. Copy-paste prompt

Paste this into another AI. Fill the four request fields first.

```text
You are recommending destinations for the Travel Personality Quiz.

Request:
- City: [Sydney | Melbourne]
- Link mode: [kkday | official]
- Geography: [city | day-trip]
- Check date: [YYYY-MM-DD]
- Count: 1 destination per personality

Follow psychology-quiz/docs/DESTINATIONS.md exactly.

Rules:
1. Recommend exactly one unique destination for each of the 6 RIASEC traveler types.
2. Match the destination to that type’s “must fit” rule. Do not reuse a destination across types.
3. If link mode is kkday, return a live KKday product URL.
4. If link mode is official, return the operator or venue’s own website. Do not use KKday, Viator, or other affiliate pages.
5. Open the actual page. A search snippet is not proof that the experience is live.
6. Expired means 404, delisted, or a dated event that has already ended. Sold out is still live.
7. Seasonal exhibitions must match the check date.
8. Keep reason to one short sentence that fits a two-line result card.
9. Return the table and the JSON schema from DESTINATIONS.md.
10. If a candidate fails verification, replace it. Do not keep a broken link.

Personalities:
- REALISTIC / The Action Adventurer: hands-on outdoor or adrenaline
- INVESTIGATIVE / The Curious Investigator: history, science, First Nations, discovery
- ARTISTIC / The Inspiration Seeker: art, design, performance, street art
- SOCIAL / The Warm Companion: group activity, meeting people, and/or family and kids friendly
- ENTERPRISING / The Opportunistic Adventurer: premium, curated, flair, Limited Edition Events
- CONVENTIONAL / The Planned Traveler: timed, bundled, easy to follow, Predictable budget, Self-guided, Structured schedule
```

---

## 3. Personality matching rules

Use the seed titles and descriptions. Pick the strongest fit, not a generic city highlight. Result and share art print the same opening sentence, then add an animal line.

| RIASEC | Title | Description in seed | Must fit | Strong examples | Weak examples |
|--------|-------|---------------------|----------|-----------------|---------------|
| REALISTIC | The Action Adventurer | Hands-on and outdoorsy, you learn by doing and love a challenge. | Physical activity or adrenaline | BridgeClimb, kayak, surf lesson, skydive | Museum ticket, hop-on hop-off bus |
| INVESTIGATIVE | The Curious Investigator | Curious and observant, you love uncovering hidden details. | Learning, culture, First Nations, heritage | Opera House tour, Sovereign Hill, museum, cultural cruise | Dinner cruise, shopping market |
| ARTISTIC | The Inspiration Seeker | Expressive and creative, you travel for beauty and meaning. | Art, performance, design, street art | NGV, AGNSW, laneway art tour, opera concert | Zoo ticket, airport shuttle |
| SOCIAL | The Warm Companion | Empathetic and caring, you travel to connect and belong. | Shared group experience | Food tour, wildlife day tour, cooking class | Solo museum visit |
| ENTERPRISING | The Opportunistic Adventurer | Bold and persuasive, you travel with drive and purpose. | Higher-end or curated experience | Dinner cruise, wine tasting with lunch | Free gallery entry, public tram |
| CONVENTIONAL | The Planned Traveler | Organised and routine-oriented, you travel best with a clear plan. | Timed itinerary or bundled ticket | Hop-on hop-off, zoo + ferry, 3-day package | Unscheduled neighbourhood wander |

---

## 4. Link modes

Do not mix these in one recommendation set.

### `kkday`

- Return a live `https://www.kkday.com/.../product/...` URL.
- Current seed data already uses many `https://kkday.sjv.io/...` affiliate links. Those are optional in the recommendation; a live KKday product URL is enough.
- Confirm the product page loads and still describes the same experience.
- KKday often blocks simple curl with Cloudflare. Open the product page in a browser or fetch tool.

### `official`

- Return the operator or venue website, for example `bridgeclimb.com` or `ngv.vic.gov.au`.
- Do not use KKday, Viator, Booking.com, or other reseller pages.
- Tourism listing pages such as Visit Victoria are acceptable only as a backup if the operator site is down. Prefer the operator.

---

## 5. Live-check rules

Check every URL on the request date.

| Status | Meaning | Use it? |
|--------|---------|---------|
| Live | Page loads and the experience is currently offered | Yes |
| Sold out | Page loads, dates are full | Yes, note sold out |
| Seasonal gap | Page loads, next departure is later | Yes, note the next date |
| Expired | 404, delisted, or dated event already ended | No |
| Stale listing | Page loads but describes a finished exhibition or old year | No |
| Unverified | Only a search snippet or cached copy | No |

Also reject:

- A product whose title year is in the past and has not been updated
- A day trip when geography is `city`
- A duplicate of another type’s pick
- A link that redirects to a different product than the one named

KKday and some official sites may return 403 to scripts. If that happens, retry with a browser-capable fetch. If the page still cannot be opened, mark it unverified and choose another candidate.

---

## 6. Geography

| City | `city` examples | `day-trip` examples already used by this quiz |
|------|-----------------|-----------------------------------------------|
| Sydney | BridgeClimb, Opera House, harbour cruise, Bondi, Taronga Zoo | Hunter Valley, Wollongong skydiving |
| Melbourne | Yarra kayak, NGV, laneway tour, dinner cruise | Sovereign Hill, Great Ocean Road, Phillip Island, Yarra Valley |

If geography is omitted, this quiz has historically treated nearby day trips as Melbourne or Sydney recommendations. Say so in the answer.

---

## 7. Required output

Return this table:

| Personality | Destination | Why it fits | URL | Status |
|---|---|---|---|---|
| Action Adventurer (Realistic) | | | | Live |
| Curious Investigator (Investigative) | | | | Live |
| Inspiration Seeker (Artistic) | | | | Live |
| Warm Companion (Social) | | | | Live |
| Opportunistic Adventurer (Enterprising) | | | | Live |
| Planned Traveler (Conventional) | | | | Live |

Then return JSON for each type:

```json
{
  "city": "Sydney",
  "linkMode": "kkday",
  "geography": "day-trip",
  "checkDate": "2026-12-27",
  "recommendations": [
    {
      "riasecType": "REALISTIC",
      "title": "The Action Adventurer",
      "destination": {
        "name": "Sydney Harbour BridgeClimb",
        "reason": "Guided climb to the summit, 134 m above the harbour",
        "url": "https://www.kkday.com/en-au/product/579427"
      },
      "verification": {
        "pageTitle": "Sydney Harbour Bridge Climb: Day, Twilight, Night & Ultimate - KKday",
        "status": "live",
        "notes": "Day, twilight, and night sessions listed"
      }
    }
  ]
}
```

`imageUrl` is optional at recommendation time. Add it only when a matching file already exists in `public/images/destinations/`, or when a new image will be added before seed.

When an image is added, name the file after the destination in lowercase kebab-case, for example `sydney-harbour-bridgeclimb.webp`. Set `imageUrl` to `/images/destinations/<slug>.<ext>`. Do not use numbered slots such as `r-1.webp`. Team steps: [`public/images/destinations/README.md`](../public/images/destinations/README.md).

---

## 8. Gold examples

These sets were checked on **27 Dec 2026**. Re-verify before publishing. They show the expected matching and link mode. They are a snapshot, not a permanent catalogue.

### Sydney + official

| Personality | Destination | URL |
|---|---|---|
| Action Adventurer | Sydney Harbour BridgeClimb | https://www.bridgeclimb.com/ |
| Curious Investigator | Tribal Warrior Aboriginal Cultural Cruise | https://www.tribalwarrior.org/cultural-cruises |
| Inspiration Seeker | Art Gallery of NSW | https://www.artgallery.nsw.gov.au/ |
| Warm Companion | Secret Food Tours Sydney | https://www.secretfoodtours.com/sydney/food-tours-sydney/ |
| Opportunistic Adventurer | Captain Cook sunset dinner cruise | https://www.captaincook.com.au/dining-experiences/sunset-sydney-harbour-dinner-cruise/ |
| Planned Traveler | Big Bus Sydney | https://www.bigbustours.com/en/sydney/sydney-bus-tours |

### Sydney + KKday

| Personality | Destination | URL |
|---|---|---|
| Action Adventurer | Sydney Harbour BridgeClimb | https://www.kkday.com/en-au/product/579427 |
| Curious Investigator | Aboriginal Cultural Cruise & Clark Island | https://www.kkday.com/en-au/product/926521 |
| Inspiration Seeker | 2026 Great Opera Hits | https://www.kkday.com/en-au/product/20293 |
| Warm Companion | Marrickville Munch food tour | https://www.kkday.com/en-au/product/270349 |
| Opportunistic Adventurer | Captain Cook sunset dinner cruise | https://www.kkday.com/en-au/product/121684-sydney-harbour-sunset-dinner-cruise |
| Planned Traveler | Taronga Zoo + harbour ferry | https://www.kkday.com/en-au/product/136112-taronga-zoo-harbour-hopper-ferry-ticket-sydney |

### Melbourne + official

| Personality | Destination | URL |
|---|---|---|
| Action Adventurer | Kayak Melbourne Moonlight Kayak Tour | https://www.kayakmelbourne.com.au/tours/moonlight-kayak-tour/ |
| Curious Investigator | Melbourne Museum and Bunjilaka First Peoples | https://museumsvictoria.com.au/bunjilaka/whats-on/first-peoples/ |
| Inspiration Seeker | NGV Triennial 2026 | https://www.ngv.vic.gov.au/triennial-2026/home/ |
| Warm Companion | Secret Food Tours Melbourne | https://www.secretfoodtours.com/melbourne/food-tours-melbourne/ |
| Opportunistic Adventurer | Spirit of Melbourne dinner cruise | https://melbournedinnercruises.com.au/ |
| Planned Traveler | The Skippy Bus | https://theskippybus.com.au/ |

### Melbourne + KKday

| Personality | Destination | URL |
|---|---|---|
| Action Adventurer | Great Ocean Road Skydiving | https://www.kkday.com/en-au/product/136533 |
| Curious Investigator | Sovereign Hill Entry Ticket | https://www.kkday.com/en-au/product/24068-sovereign-hill-ticket-melbourne |
| Inspiration Seeker | Art, Laneway, Arcade and Culture Tour | https://www.kkday.com/en/product/926890 |
| Warm Companion | Phillip Island Penguin Parade & Moonlit Sanctuary | https://www.kkday.com/en-au/product/138064-philip-island-penguin-parade-moonlit-sanctuary-wildlife-park-day-tour-melbourne |
| Opportunistic Adventurer | Yarra Valley Wine Tour | https://www.kkday.com/en-au/product/129771-yarra-valley-wine-tour-from-melbourne-victoria |
| Planned Traveler | Great Ocean Road, Penguin Parade & Free City 3-Day Tour | https://www.kkday.com/en-au/product/268898 |

### Rejected examples

Do not recommend these unless a later check proves they are live again:

| Item | Why it failed on 27 Dec 2026 |
|------|------------------------------|
| Melbourne Tandem Skydiving, KKday product 121444 | Product page 404 / delisted |
| NGV Winter Masterpieces 2025 | Exhibition ended 5 Oct 2025; KKday product 404 |
| Paint and Sip at Sydney Tower Eye | Event dated 27 Mar 2022 |
| AGNSW & MCA seasonal exhibitions on KKday product 172939 | Page still described Magritte / Cao Fei / Mehretu, which ended in 2025 |
| Hunter Valley + Broken Bay 3D2N, KKday product 247049 | Product page 404 |

---

## 9. How to publish a recommendation into the quiz

1. Re-check every URL on the publish date.
2. Edit `prisma/seed.ts` under the matching `riasecType`.
3. Keep `name`, `reason`, `url`, and `imageUrl` in the existing destination shape.
4. If adding a new card image, save it as `public/images/destinations/<slug>.<ext>`, set `imageUrl` to that path, and update [`ASSETS.md`](./ASSETS.md) plus [`public/images/destinations/README.md`](../public/images/destinations/README.md).
5. Re-seed using [`OPERATIONS.md`](./OPERATIONS.md). Seed wipes and reloads quiz tables.
6. Open `/result?type=REALISTIC` and the other five types. Confirm the new card can appear and the link opens.

Do not re-seed unless the owner asked to publish the destinations.

---

## 10. Acceptance checklist

- [ ] City, link mode, geography, and check date were stated
- [ ] Exactly 6 destinations, one per RIASEC type
- [ ] No destination is reused across types
- [ ] Each pick matches that type’s must-fit rule
- [ ] Every URL was opened and marked live
- [ ] Link mode was followed for every URL
- [ ] Seasonal events match the check date
- [ ] Reasons are short enough for the result card
- [ ] Table and JSON were both returned
- [ ] Failed candidates were replaced, not kept

---

*Update the gold examples when links, seasons, or partner products change.*
