# Daily Wallpaper

[![CI](https://github.com/harsh-govind/daily-wallpaper/actions/workflows/ci.yml/badge.svg)](https://github.com/harsh-govind/daily-wallpaper/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/harsh-govind/daily-wallpaper?style=social)](https://github.com/harsh-govind/daily-wallpaper)

**[dailywallpaper.xyz](https://dailywallpaper.xyz)**

Living iPhone lock screen and desktop wallpapers. Pick a template (life calendar, year progress, GitHub streak, moon phase and more), customize it and save it. A daily Shortcuts automation on iPhone, or a small updater on macOS and Windows, fetches your personal link and sets a freshly rendered wallpaper every day.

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
| `SHORTCUT_ICLOUD_URL` | iCloud share link of the Daily Wallpaper shortcut, (v1, iOS 26 or earlier), opened by the `/iphone/<deviceKey>` setup page. Without it the page downloads `/api/shortcut` instead |
| `SHORTCUT_V2_ICLOUD_URL` | Same for v2 (iOS 27 or later). Without it the page downloads `/api/shortcut/v2` |
| `R2_ENDPOINT`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | Private Cloudflare R2 bucket for people's own photos. Without them photo uploads are off |
| `PHOTO_ENCRYPTION_KEY` | Master key for photo encryption (`openssl rand -base64 32`). Back it up: losing or changing it makes every stored photo unreadable |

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
- **Server memory**: images are drawn through a queue that limits how many pixels are in progress at once (`src/services/templates/render-queue.ts`), gallery samples are shared between visitors, and the `Procfile` sets allocator and heap limits so the server fits in 512 MB.
- **Saved wallpapers** store a template slug, options and time zone. `GET /api/w/<publicId>` renders the saved version for today, records a fetch log entry, and is what a Shortcut calls. The public id is a random UUID that can be regenerated without changing the record.
- **Screens**: every template renders for an iPhone (`screen=iphone`, `model`, `widgets`) or a desktop (`screen=desktop`, `display`, `desktopPosition`, `desktopSize`). iPhone sizes live in `src/constants/devices/iphone.ts`, desktop displays in `src/constants/devices/desktop.ts`. On desktop, `getDesktopRegions` (`src/lib/wallpaper/layout.ts`) places content in a wide area clear of the menu bar and dock, and the shared views read `context.landscape` to use it: grids turn sideways or reflow (`src/lib/wallpaper/landscape.ts`), months and stats sit side by side, and squarish content gets its text beside it. Each template also has a computer background in `src/constants/templates/desktop-looks.ts`.
- **Photos**: people can put a wallpaper on their own photo. The browser shrinks it and drops its metadata, the server re-encodes it and encrypts it with a key of its own, and that key is stored wrapped by `PHOTO_ENCRYPTION_KEY`. A photo only renders for the account that owns it. Deleting one removes its key at once, and `PhotoCleanup` tracks the files still to remove from R2.
- **Shortcut versions**: v1 needs a separate daily automation and stays unchanged for people who installed it. v2, named Daily Wallpaper 2, has a Time of Day trigger inside and needs iOS 27. Both call the same personal link. `pnpm shortcut:build` signs v2 on a Mac (`pnpm shortcut:build v1` for v1).
- **Personal links**: each user has a `deviceKey` UUID. `GET /api/d/<deviceKey>` renders the iPhone wallpaper marked active and `GET /api/d/<deviceKey>/desktop` the desktop one (`PUT /api/wallpapers/<id>/active` sets the slot that matches the wallpaper's screen), each falling back to the most recently updated wallpaper for that screen. The Daily Wallpaper shortcut asks for the iPhone link once, so switching wallpapers never needs a reinstall. `POST /api/profile/device-link` rotates the key for both.
- **Desktop updater**: `GET /api/d/<deviceKey>/desktop/install/<macos|windows>` returns an install script with the desktop link baked in (`curl -fsSL … | bash` or `irm … | iex`). macOS gets a LaunchAgent that sets the picture through NSWorkspace; Windows gets a per-user scheduled task that calls `SystemParametersInfo`. Both run at login and every six hours. Scripts are generated in `src/lib/shortcuts/desktop-scripts.ts`.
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

## Contributing

Issues and pull requests are welcome.

1. Fork the repo and create a branch from `main`.
2. Follow the setup in [Getting started](#getting-started).
3. Keep the existing structure: types in `types/`, constants in `constants/`, one domain folder per feature.
4. Run `pnpm typecheck`, `pnpm lint` and `pnpm test` before opening a pull request.

If you find Daily Wallpaper useful, a ⭐ on GitHub helps others find it.

## License

[MIT](LICENSE) © [Harsh Govind](https://github.com/harsh-govind)

Made with ❤️ in 🇮🇳
