# Founders TV

Founders TV is the video platform for the Founders Club. It shows club videos (events, workshops, highlights) grouped into **collections**. Signed-in members can like and comment on videos. A separate CMS manages the content through a key-protected admin API.

Videos are **not** hosted here. The app stores only YouTube IDs and metadata and plays videos through the YouTube embed player.

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Route Handlers, `proxy.ts`), React 19 |
| Language | TypeScript |
| Package manager / runtime | Bun |
| Database | Neon serverless PostgreSQL |
| ORM / migrations | Drizzle ORM + drizzle-kit |
| Auth | Neon Auth (`@neondatabase/auth`), cookie sessions |
| Validation | Zod 4 |
| UI | shadcn/ui (Radix), Tailwind CSS 4, lucide-react icons |
| Lint / format | Biome |

> **Note:** Next.js 16 has breaking changes compared with earlier versions. Read the guides in `node_modules/next/dist/docs/` before relying on older patterns. For example, middleware now lives in `proxy.ts`.

---

## Getting started

### 1. Prerequisites

- [Bun](https://bun.sh)
- A Neon project with **Neon Auth** enabled

### 2. Install

```bash
bun install
```

### 3. Environment variables

Create a `.env` file in the project root. All `.env*` files are gitignored.

| Variable | Required | Used by | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | `src/database/db.ts`, `drizzle.config.ts` | Neon Postgres connection string |
| `NEON_AUTH_BASE_URL` | Yes | `src/lib/auth/server.ts` | Neon Auth endpoint for the project |
| `NEON_AUTH_COOKIE_SECRET` | Yes | `src/lib/auth/server.ts` | Secret for signing session cookies |
| `NEXT_PUBLIC_APP_URL` | Yes | `src/app/page.tsx`, `src/app/video/[id]/page.tsx` | The app's own base URL, used when pages call `/api/*` (e.g. `http://localhost:3000`) |
| `CMS_API_KEY` | For CMS | `src/lib/auth/require-api-key.ts` | Bearer token for `/api/admin/*`. If unset, every admin request is rejected. |
| `NEXT_PUBLIC_TRUSTED_ORIGINS`, `BASE_URL` | No | — | Present in `.env` but not read by any code yet |

### 4. Database

Drizzle reads the schemas in `src/database/schemas` and writes SQL migrations to `drizzle/`.

```bash
bunx drizzle-kit generate   # create a migration after changing a schema
bunx drizzle-kit migrate    # apply migrations to DATABASE_URL
bunx tsx scripts/seed.ts    # optional: insert a sample admin, collection and video
```

### 5. Run

```bash
bun run dev      # http://localhost:3000
```

---

## Scripts

| Command | Does |
| --- | --- |
| `bun run dev` | Start the dev server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run lint` | `biome check` (lint and format check) |
| `bun run format` | `biome format --write` |

This repo uses **Bun** as the package manager and lockfile source of truth. Do not commit `package-lock.json`, `pnpm-lock.yaml`, or `yarn.lock`.

---

## Project structure

```
.
├── proxy.ts                  # Next 16 proxy: CORS for /api/*, auth middleware for /account/*
├── drizzle.config.ts         # drizzle-kit config
├── drizzle/                  # Generated SQL migrations and snapshots
├── scripts/seed.ts           # Sample data
├── docs/                     # Project docs (see "Further documentation")
└── src/
    ├── app/                  # App Router
    │   ├── page.tsx          # Home: hero and video grid
    │   ├── video/[id]/       # Watch page: player, details, comments
    │   ├── collections/[id]/ # Collection page: hero, metadata, video grid
    │   ├── profile/          # Signed-in user's profile and logout
    │   ├── auth/             # Sign-in / sign-up pages and server actions
    │   └── api/              # Route Handlers (see API section)
    ├── components/
    │   ├── ui/               # shadcn components (avatar, badge, button, dropdown-menu, navigation-menu)
    │   ├── layout/           # Navbar, collections dropdown
    │   ├── hero/ video/ watch/ collections/ profile/
    ├── database/
    │   ├── db.ts             # Drizzle client (neon-http); assertDb() throws if DATABASE_URL is missing
    │   └── schemas/          # Table definitions
    ├── services/             # Business logic and queries (videos, collections, comments, likes, profile, analytics)
    ├── lib/
    │   ├── auth/             # Neon Auth server, getCurrentUser, requireAuth, requireApiKey
    │   ├── errors/           # Typed errors and handleApiError()
    │   └── utils.ts          # cn() helper
    ├── validations/index.ts  # Zod request schemas
    ├── types/                # Shared types (CurrentUser)
    └── styles/globals.css    # Tailwind and theme tokens (do not edit, see Conventions)
```

### Request flow

```
Route Handler (src/app/api/**/route.ts)
  ├─ auth guard   → requireAuth() / requireApiKey()        (src/lib/auth)
  ├─ validation   → Zod schema                             (src/validations)
  ├─ service call → query via Drizzle                      (src/services)
  └─ errors       → handleApiError() → { error } + status  (src/lib/errors)
```

Handlers stay thin, and the logic lives in `src/services`. Some server components, such as the collection and profile pages, call services directly. Others, such as the home and watch pages, fetch from `/api/*`.

---

## Data model

Defined in `src/database/schemas/`. All IDs are UUIDs, and timestamps are `timestamptz`.

| Table | Key columns | Notes |
| --- | --- | --- |
| `user` | `id`, `email` (unique), `name`, `image`, `role` (`USER` / `ADMIN`) | App-side user profile. `id` matches the Neon Auth user ID. The row is created on the first authenticated API call (`ensureApplicationUser`). |
| `collection` | `name`, `description`, `thumbnail`, `event_type`, `date`, `venue`, `participants`, `detail_info`, `organizer`, `edition`, `theme` | An event or series that groups videos |
| `video` | `youtube_id` (unique), `title`, `description`, `published_at`, `collection_id`, `view_count`, `like_count`, `comment_count`, `is_published` | Counters are denormalised for fast listing. Only `is_published = true` videos are returned. Thumbnails come from YouTube (`src/lib/youtube.ts`); the legacy `thumbnail_url` column is no longer read or written. |
| `comment` | `video_id`, `user_id`, `body` | Single level (no threads) |
| `like` | `user_id`, `video_id` | One row per user and video |
| `video_view` / `collection_view` | `*_id`, `user_id` (nullable), `viewed_at` | Raw view events, used for analytics |

Deleting a video cascades to its comments, likes and views. Deleting a collection sets the videos' `collection_id` to null.

**Search** (`GET /api/search`) uses PostgreSQL full-text search (`to_tsvector` / `plainto_tsquery`, ranked by `ts_rank`) over the video title and description and the collection name and description.

---

## Authentication and authorization

There are three levels of access:

1. **Public**: browsing, search, comment lists and view tracking.
2. **User**: a Neon Auth session cookie. `requireAuth()` resolves the session and makes sure a `user` row exists. It is used for likes, comments and the profile.
3. **CMS**: `Authorization: Bearer <CMS_API_KEY>`, compared in constant time and rejected when the key is not set. It guards `/api/admin/*`. Call these endpoints only from the CMS backend, so the key never reaches browser code.

Sign-in and sign-up are server actions in `src/app/auth/*/actions.ts`, and Neon Auth's own handler is mounted at `/api/auth/[...path]`.

---

## API

The full reference, with auth levels, bodies and known gaps, is in **[docs/api-endpoints.md](./docs/api-endpoints.md)**. Summary:

| Area | Endpoints |
| --- | --- |
| Videos | `GET /api/videos`, `/latest`, `/trending`, `/[id]` |
| Collections | `GET /api/collections`, `/api/collections/[slug]` (looks up by id) |
| Search | `GET /api/search?q=&limit=` |
| Likes | `GET / POST / DELETE /api/videos/[id]/like` |
| Comments | `GET / POST /api/videos/[id]/comments`. `PATCH / DELETE` on the same path take a **comment** id. |
| Profile | `GET /api/profile` |
| Analytics | `POST /api/analytics/view` |
| Admin (CMS) | `GET / POST /api/admin/videos` (list includes unpublished, `?limit=&offset=&q=`), `GET / PATCH / DELETE /api/admin/videos/[id]` (PATCH is partial, `isPublished` settable), `POST /api/admin/collections`, `PATCH / DELETE /api/admin/collections/[id]` |

Errors come back as `{ "error": string }` with status 400, 401, 403, 404, 409 or 500. A duplicate `youtubeId` on an admin video write is a 409 `{ "error": "Video already exists" }`.

**CORS** (`proxy.ts`) applies to `/api/*` except `/api/auth/*`. The only allowed origin is `https://fc-os.tech` (the CMS). To allow more, add them to `allowedOrigins`.

---

## Conventions

These rules come from [AGENTS.md](./AGENTS.md):

1. **Use shadcn/ui for all UI.** Add components with `bunx --bun shadcn@latest add <component>`. The project's shadcn skill is in `.agents/skills/shadcn`, and `.vscode/mcp.json` configures the shadcn MCP server. For VS Code, run `bunx --bun shadcn@latest mcp init --client vscode`.
2. Use plenty of white space, and keep the UI minimal and SaaS-like.
3. **Do not edit files in `src/styles/`.** Change the individual shadcn component files in `src/components/ui/` instead.
4. Put business logic in `src/services`, validate input with Zod in `src/validations`, and throw the typed errors from `src/lib/errors`.
5. Run `bun run lint` before committing.

---

## Known gaps

- `adminCollectionSchema` accepts only `name`, `description` and `thumbnail`. The collection's event fields (`event_type`, `venue`, `date`, …) cannot be set through the API yet.
- The collection admin endpoints have not had the video endpoints' rework: their PATCH needs every field, returns 200 for an unknown id and does not return the updated collection.
- `docs/backend-architecture.md` is the original design and describes some routes that do not exist, such as `PATCH /api/profile` and `/api/comments/[id]`. Treat `docs/api-endpoints.md` and the code as the source of truth.
- `components.json` points `tailwind.css` at `src/app/globals.css`, but the stylesheet is at `src/styles/globals.css`.
- There is no test suite yet.

---

## Further documentation

- [API endpoints](./docs/api-endpoints.md)
- [Backend architecture and design decisions](./docs/backend-architecture.md)
- [shadcn guide](./docs/guides/shadcn.md)

---

## License

This project is **source-available but not open source**.

You may view the code for reference only. You may not copy, reuse, modify, distribute,
deploy, or use this project or any part of it for another club, organization, product,
or platform without written permission.

See the [LICENSE](./LICENSE.md) file for details.
