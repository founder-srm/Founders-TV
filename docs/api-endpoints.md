# API Endpoints

Base URL: `NEXT_PUBLIC_APP_URL`. All responses are JSON.

**Auth levels:** `Public` (none) · `User` (signed-in session) · `CMS key` (`Authorization: Bearer <CMS_API_KEY>`).
Sessions are Neon Auth cookies. `requireAuth` also creates the app `user` row on first call.

## Public

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/videos` | All videos |
| GET | `/api/videos/latest` | Latest 12 |
| GET | `/api/videos/trending` | Top 12 by views, then likes |
| GET | `/api/videos/[id]` | Single video (404 if missing) |
| GET | `/api/videos/[id]/comments` | Comments for a video |
| GET | `/api/collections` | All collections |
| GET | `/api/collections/[slug]` | Collection (looked up by **id**) plus `videos[]` |
| GET | `/api/search?q=&limit=` | `q` 1–120 chars, `limit` 1–30 (default 12) |
| POST | `/api/analytics/view` | Body `{ videoId?: uuid, collectionId?: uuid }`; increments view counts |

## User

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/profile` | Current user (`id,email,name,image,emailVerified`); 401 if signed out |
| GET | `/api/videos/[id]/like` | `{ liked: boolean }` (`false` when signed out) |
| POST | `/api/videos/[id]/like` | Like (idempotent) |
| DELETE | `/api/videos/[id]/like` | Unlike (idempotent) |
| POST | `/api/videos/[id]/comments` | Body `{ body: string 1–1000 }` |
| PATCH | `/api/videos/[id]/comments` | Body `{ body }` — **`[id]` is the comment id** |
| DELETE | `/api/videos/[id]/comments` | **`[id]` is the comment id** |

## CMS (requires `Authorization: Bearer <CMS_API_KEY>`)

Set `CMS_API_KEY` in the environment; if unset, these endpoints reject every request (401). Call them from the CMS backend so the key never reaches browser code.

| Method | Path | Body | Success |
| --- | --- | --- | --- |
| GET | `/api/admin/videos?limit=&offset=&q=` | — | 200 `{ items: AdminVideo[], total: number }` |
| GET | `/api/admin/videos/[id]` | — | 200 `AdminVideo` |
| POST | `/api/admin/videos` | `{ youtubeId, title, description?, collectionId?, publishedAt?, isPublished? }` | 201 `AdminVideo` |
| PATCH | `/api/admin/videos/[id]` | any non-empty subset of the POST fields | 200 `AdminVideo` |
| DELETE | `/api/admin/videos/[id]` | — | 200 `{ ok: true }` |
| POST | `/api/admin/collections` | `{ name, description?, thumbnail? }` | 201 `{ message, data }` |
| PATCH | `/api/admin/collections/[id]` | same schema as POST | 200 `{ message }` |
| DELETE | `/api/admin/collections/[id]` | — | 200 `{ message }` |

`AdminVideo` is `{ id, youtubeId, title, description, publishedAt, isPublished, collectionId, collectionName, viewCount, likeCount, commentCount, createdAt }`. Dates are ISO strings, and `publishedAt`, `collectionId` and `collectionName` can be `null`.

**Listing:** every video, unpublished included, newest first. `limit` is 1–100 (default 12), `offset` ≥ 0, and `q` is an optional case-insensitive substring match on the title. `total` counts all matches, ignoring `limit` and `offset`.

**Video fields:** `youtubeId` and `title` must be non-empty. `description` defaults to `""` on POST, and `""` clears it on PATCH. `collectionId` is a uuid, or `null` to detach the video from its collection. `publishedAt` is any date string `new Date()` accepts. `isPublished` defaults to `true` on POST, and `false` hides the video from every public page and endpoint. PATCH changes only the fields it receives. Unknown fields are ignored.

**Video errors:**

| Status | Body | When |
| --- | --- | --- |
| 400 | `{ error: { formErrors: string[], fieldErrors: { [field]: string[] } } }` | POST/PATCH body fails validation (an empty PATCH gives `formErrors: ["No fields to update"]`) |
| 400 | `{ error: "Bad Request" }` | malformed JSON, `[id]` not a uuid, invalid `limit`/`offset`/`q`, or `collectionId` names no collection |
| 401 | `{ error: "Unauthorized" }` | missing or wrong key, or `CMS_API_KEY` unset |
| 404 | `{ error: "Not Found" }` | GET/PATCH/DELETE with an id that does not exist |
| 409 | `{ error: "Video already exists" }` | POST, or a PATCH of `youtubeId`, with a `youtubeId` another video has |
| 500 | `{ error: "Internal Server Error" }` | anything else |

**Freshness:** the public pages are `force-dynamic` and the watch page fetches with `cache: "no-store"`, so admin writes show up on the next request. No revalidation is needed.

Known gaps: the collection table also has `event_type, date, venue, participants, detailInfo, organizer, edition, theme`, but `adminCollectionSchema` does not accept them. The collection admin endpoints still use the old behaviour: PATCH needs every field and returns 200 for an unknown id, and a failed PATCH or DELETE returns 400 `{ error: "Bad Request" }`.

Video thumbnails are not stored: the site loads them from YouTube (`https://i.ytimg.com/vi/<youtubeId>/hqdefault.jpg`). A `thumbnailUrl` field in a request body is ignored.

## Auth handler

`GET|POST /api/auth/[...path]` — Neon Auth (sign-in, sign-up, session, sign-out). Not covered by CORS.

## Errors

`{ error: string }` with 400 (bad request), 401, 403, 404, 409 (conflict), 500. Admin video validation errors are the exception: see the CMS section.

## CORS

Implemented in `proxy.ts` for `/api/*` except `/api/auth/*`.

- Allowed origin: `https://fc-os.tech` (exact match; edit `allowedOrigins` to add more)
- Methods: `GET, POST, PATCH, DELETE, OPTIONS`
- Headers: `Content-Type, Authorization`
- Preflight cached 24h. Credentials are not allowed (no cookies needed).

CORS only constrains browsers; the API key is what protects the CMS endpoints.
