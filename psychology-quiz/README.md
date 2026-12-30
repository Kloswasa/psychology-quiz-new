# Travel Personality Quiz (app)

This folder is the Next.js app. The repo root only forwards npm scripts. Run commands from here.

```bash
npm install
cp .env.example .env
# set DATABASE_URL
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Local Next.js server |
| `npm run build` | `prisma generate`, migrate, seed, then `next build` |
| `npm run start` | Production server after `build` |
| `npm run lint` | ESLint |

`DATABASE_URL` is required at runtime and, with the current build script, at build time. Seed wipes and reloads quiz tables.

## Docs

- Local setup and scripts: root [`README.md`](../README.md)
- Deploy, content updates, and maintenance: [`docs/OPERATIONS.md`](./docs/OPERATIONS.md)
- Product/design handoff: [`docs/HANDOFF.md`](./docs/HANDOFF.md)
- Destination recommendation brief: [`docs/DESTINATIONS.md`](./docs/DESTINATIONS.md)
- Assets: [`docs/ASSETS.md`](./docs/ASSETS.md)
- Destination card images: [`public/images/destinations/README.md`](./public/images/destinations/README.md)
- Home, intro, and icon folder notes: [`public/home/README.md`](./public/home/README.md), [`public/intro/README.md`](./public/intro/README.md), [`public/icons/README.md`](./public/icons/README.md)
