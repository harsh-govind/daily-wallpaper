# Daily Wallpaper

[dailywallpaper.xyz](https://dailywallpaper.xyz)

Living iPhone lock screen wallpapers. Pick a template (life calendar, year progress, GitHub streak, moon phase and more), customize it, and copy its link. A daily Shortcuts automation fetches the link and sets a freshly rendered wallpaper every morning.

## Stack

- Next.js 16 (App Router, `src/proxy.ts` for route guards)
- Prisma 7 with Postgres (`@prisma/adapter-pg`, client generated into `prisma/generated`)
- NextAuth with Google sign-in
- Satori `ImageResponse` for rendering wallpapers
- Tailwind CSS 4 and shadcn/ui
- Vitest for unit tests

## Getting started

```bash
pnpm install
cp .env.example .env     # fill in the values below
pnpm db:deploy           # apply migrations
pnpm db:generate         # generate the Prisma client
pnpm dev
```

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string |
| `NEXTAUTH_URL` | Public base URL (`https://dailywallpaper.xyz` in production), also used for metadata, sitemap and robots |
| `NEXTAUTH_SECRET` | Session signing secret (`openssl rand -base64 32`) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth client. Redirect URI: `<NEXTAUTH_URL>/api/auth/callback/google`, i.e. `https://dailywallpaper.xyz/api/auth/callback/google` in production |
| `GITHUB_TOKEN` | Optional. Uses the GraphQL API for GitHub contributions instead of scraping the public page |
| `SHORTCUT_ICLOUD_URL` | iCloud share link of the Daily Wallpaper shortcut, used by the first setup QR code. Without it the QR downloads `/api/shortcut` instead |

Restart `pnpm dev` after changing the Prisma schema. The dev server keeps the old client cached.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | ESLint |
| `pnpm test` | Unit tests (`pnpm test:watch` to watch) |
| `pnpm db:migrate` | Create a migration from schema changes (interactive) |
| `pnpm db:deploy` | Apply pending migrations |
| `pnpm db:generate` | Regenerate the Prisma client |

## How it fits together

- **Templates** live in `src/constants/templates/<slug>/definition.ts` (fields and metadata) and `src/services/templates/<slug>/` (rendering). `src/constants/templates/registry.ts` lists them.
- **Rendering**: `GET /api/templates/<slug>/v1?<options>` renders a wallpaper from query options. The studio preview, gallery thumbnails and downloads all use it.
- **Saved wallpapers** store a template slug, options and time zone. `GET /api/w/<publicId>` renders the saved version for today, records a fetch log entry, and is what a Shortcut calls. The public id is a random UUID that can be regenerated without changing the record.
- **Security**: `src/proxy.ts` blocks signed-out and cross-origin requests to the mutation APIs. Security headers are set in `next.config.ts`. Renders and mutations are rate limited with a Postgres fixed window (`src/services/security/rate-limit.ts`).

## Project layout

```
src/
  app/          routes: (public) pages, (protected) pages, api/
  components/   UI by domain, shadcn primitives in components/ui
  constants/    all constants by domain
  hooks/        React hooks by domain
  lib/          pure helpers by domain
  services/     server-side logic (database, rendering, external sources)
  types/        all types by domain
tests/          Vitest suites mirroring src/
prisma/         schema and migrations
```
