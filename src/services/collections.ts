import { and, desc, eq, sql } from "drizzle-orm";
import type { InferSelectModel } from "drizzle-orm";
import { assertDb, db } from "@/database/db";
import { collection, video } from "@/database/schemas";

export type Collection = InferSelectModel<typeof collection>;

export async function getCollections() {
  const database = assertDb();
  return database.select().from(collection).orderBy(desc(collection.createdAt));
}

// Collections for the /collections listing, each with its count of published videos.
export async function getCollectionsWithVideoCount() {
  const database = assertDb();
  return database
    .select({
      id: collection.id,
      name: collection.name,
      description: collection.description,
      thumbnail: collection.thumbnail,
      eventType: collection.event_type,
      date: collection.date,
      videoCount: sql<number>`count(${video.id})::int`,
    })
    .from(collection)
    .leftJoin(
      video,
      and(eq(video.collectionId, collection.id), eq(video.isPublished, true)),
    )
    .groupBy(collection.id)
    .orderBy(desc(collection.createdAt));
}

export type CollectionSummary = Awaited<
  ReturnType<typeof getCollectionsWithVideoCount>
>[number];

export async function getCollectionById(id: string) {
  const database = assertDb();
  const rows = await database.select().from(collection).where(eq(collection.id, id));
  return rows.length > 0 ? rows[0] : null;
}

export async function getCollectionVideos(collectionId: string) {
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
    })
    .from(video)
    .where(and(eq(video.collectionId, collectionId), eq(video.isPublished, true)))
    .orderBy(desc(video.createdAt));
}

export type CollectionVideo = Awaited<
  ReturnType<typeof getCollectionVideos>
>[number];
