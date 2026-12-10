import {
  and,
  count,
  desc,
  eq,
  type InferSelectModel,
  ilike,
  type SQL,
  sql,
} from "drizzle-orm";
import type { z } from "zod";
import { assertDb } from "@/database/db";
import { collection, video } from "@/database/schemas";
import { BadRequest } from "@/lib/errors/BadRequest";
import { ConflictError } from "@/lib/errors/ConflictError";
import {
  hasPgErrorCode,
  PG_FOREIGN_KEY_VIOLATION,
  PG_UNIQUE_VIOLATION,
} from "@/lib/errors/postgres";
import type { adminVideoSchema, adminVideoUpdateSchema } from "@/validations";

export type Video = InferSelectModel<typeof video>;

export async function getVideosByCollection(collectionId: string) {
  const database = assertDb();
  return database
    .select({
      id: video.id,
      youtubeId: video.youtubeId,
      title: video.title,
      description: video.description,
      publishedAt: video.publishedAt,
      createdAt: video.createdAt,
      viewCount: video.viewCount,
      likeCount: video.likeCount,
      commentCount: video.commentCount,
      collectionId: video.collectionId,
      collectionName: collection.name,
    })
    .from(video)
    .leftJoin(collection, eq(video.collectionId, collection.id))
    .where(
      and(eq(video.collectionId, collectionId), eq(video.isPublished, true)),
    )
    .orderBy(desc(video.createdAt));
}

export async function getLatestVideos(limit = 12) {
  const database = assertDb();
  return database
    .select({
      id: video.id,
      youtubeId: video.youtubeId,
      title: video.title,
      description: video.description,
      publishedAt: video.publishedAt,
      createdAt: video.createdAt,
      viewCount: video.viewCount,
      likeCount: video.likeCount,
      commentCount: video.commentCount,
      collectionId: video.collectionId,
      collectionName: collection.name,
    })
    .from(video)
    .leftJoin(collection, eq(video.collectionId, collection.id))
    .where(eq(video.isPublished, true))
    .orderBy(desc(video.createdAt))
    .limit(limit);
}

export async function getTrendingVideos(limit = 12) {
  const database = assertDb();
  return database
    .select({
      id: video.id,
      youtubeId: video.youtubeId,
      title: video.title,
      description: video.description,
      publishedAt: video.publishedAt,
      createdAt: video.createdAt,
      viewCount: video.viewCount,
      likeCount: video.likeCount,
      commentCount: video.commentCount,
      collectionId: video.collectionId,
      collectionName: collection.name,
    })
    .from(video)
    .leftJoin(collection, eq(video.collectionId, collection.id))
    .where(eq(video.isPublished, true))
    .orderBy(desc(video.viewCount), desc(video.likeCount))
    .limit(limit);
}

export async function getVideoById(id: string) {
  const database = assertDb();
  const rows = await database
    .select({
      id: video.id,
      youtubeId: video.youtubeId,
      title: video.title,
      description: video.description,
      publishedAt: video.publishedAt,
      createdAt: video.createdAt,
      viewCount: video.viewCount,
      likeCount: video.likeCount,
      commentCount: video.commentCount,
      collectionId: video.collectionId,
      collectionName: collection.name,
    })
    .from(video)
    .leftJoin(collection, eq(video.collectionId, collection.id))
    .where(and(eq(video.id, id), eq(video.isPublished, true)));

  return rows[0] ?? null;
}

export async function searchVideos(query: string, limit = 12) {
  const database = assertDb();
  const normalized = query.trim();
  if (!normalized) {
    return [];
  }

  const searchTerm = sql`plainto_tsquery('english', ${normalized})`;

  return database
    .select({
      id: video.id,
      youtubeId: video.youtubeId,
      title: video.title,
      description: video.description,
      publishedAt: video.publishedAt,
      createdAt: video.createdAt,
      viewCount: video.viewCount,
      likeCount: video.likeCount,
      commentCount: video.commentCount,
      collectionId: video.collectionId,
      collectionName: collection.name,
      rank: sql<number>`ts_rank(to_tsvector('english', coalesce(${video.title}, '') || ' ' || coalesce(${video.description}, '') || ' ' || coalesce(${collection.name}, '') || ' ' || coalesce(${collection.description}, '')), ${searchTerm})`,
    })
    .from(video)
    .leftJoin(collection, eq(video.collectionId, collection.id))
    .where(
      and(
        eq(video.isPublished, true),
        sql`to_tsvector('english', coalesce(${video.title}, '') || ' ' || coalesce(${video.description}, '') || ' ' || coalesce(${collection.name}, '') || ' ' || coalesce(${collection.description}, '')) @@ ${searchTerm}`,
      ),
    )
    .orderBy(sql`rank DESC`)
    .limit(limit);
}

// CMS (admin) reads: unlike the public queries above, these include
// unpublished videos.
const adminVideoFields = {
  id: video.id,
  youtubeId: video.youtubeId,
  title: video.title,
  description: video.description,
  publishedAt: video.publishedAt,
  isPublished: video.isPublished,
  collectionId: video.collectionId,
  collectionName: collection.name,
  viewCount: video.viewCount,
  likeCount: video.likeCount,
  commentCount: video.commentCount,
  createdAt: video.createdAt,
};

// Escape LIKE wildcards so `q` matches literally.
function escapeLike(value: string) {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

export async function listAdminVideos({
  limit,
  offset,
  q,
}: {
  limit: number;
  offset: number;
  q?: string;
}) {
  const database = assertDb();
  const where: SQL | undefined = q
    ? ilike(video.title, `%${escapeLike(q)}%`)
    : undefined;

  const [items, totals] = await Promise.all([
    database
      .select(adminVideoFields)
      .from(video)
      .leftJoin(collection, eq(video.collectionId, collection.id))
      .where(where)
      .orderBy(desc(video.createdAt), desc(video.id))
      .limit(limit)
      .offset(offset),
    database.select({ total: count() }).from(video).where(where),
  ]);

  return { items, total: totals[0]?.total ?? 0 };
}

export async function getAdminVideoById(id: string) {
  const database = assertDb();
  const rows = await database
    .select(adminVideoFields)
    .from(video)
    .leftJoin(collection, eq(video.collectionId, collection.id))
    .where(eq(video.id, id));

  return rows[0] ?? null;
}

type AdminVideoInput = z.infer<typeof adminVideoSchema>;
type AdminVideoUpdate = z.infer<typeof adminVideoUpdateSchema>;

// Turns constraint violations into typed client errors; rethrows the rest.
function mapWriteError(error: unknown): never {
  if (hasPgErrorCode(error, PG_UNIQUE_VIOLATION)) {
    throw new ConflictError("Video already exists");
  }
  if (hasPgErrorCode(error, PG_FOREIGN_KEY_VIOLATION)) {
    throw new BadRequest("Collection does not exist");
  }
  throw error;
}

export async function createAdminVideo(data: AdminVideoInput) {
  const database = assertDb();
  const [created] = await database
    .insert(video)
    .values(data)
    .returning({ id: video.id })
    .catch(mapWriteError);

  return getAdminVideoById(created.id);
}

// Updates only the fields present in `data`. Returns null if the id is unknown.
export async function updateAdminVideo(id: string, data: AdminVideoUpdate) {
  const database = assertDb();
  const updated = await database
    .update(video)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(video.id, id))
    .returning({ id: video.id })
    .catch(mapWriteError);

  if (updated.length === 0) {
    return null;
  }
  return getAdminVideoById(id);
}

// Returns false if the id is unknown.
export async function deleteAdminVideo(id: string) {
  const database = assertDb();
  const deleted = await database
    .delete(video)
    .where(eq(video.id, id))
    .returning({ id: video.id });

  return deleted.length > 0;
}
