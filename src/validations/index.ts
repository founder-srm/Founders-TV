import { z } from "zod";

export const paginationSchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(12),
  offset: z.coerce.number().int().min(0).default(0),
});

// CMS listing: same pagination as the public API, with a higher page cap and
// an optional case-insensitive title filter.
export const adminVideoListSchema = paginationSchema.extend({
  limit: z.coerce.number().int().min(1).max(100).default(12),
  q: z.string().trim().max(120).optional(),
});

export const videoIdSchema = z.string().uuid();

export const searchSchema = z.object({
  q: z.string().min(1).max(120),
  limit: z.coerce.number().int().min(1).max(30).default(12),
});

export const profileUpdateSchema = z.object({
  name: z.string().min(1).max(80).optional(),
  image: z.string().url().optional().or(z.literal("")),
});

export const createCommentSchema = z.object({
  body: z.string().trim().min(1).max(1000),
});

export const analyticsViewSchema = z.object({
  videoId: z.string().uuid().optional(),
  collectionId: z.string().uuid().optional(),
});

// Video fields without defaults. Kept separate because in Zod 4 `.partial()`
// still applies `.default()`, which would reset omitted fields on PATCH.
const adminVideoFields = z.object({
  youtubeId: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  // null detaches the video from its collection.
  collectionId: z.string().uuid().nullable().optional(),
  publishedAt: z.coerce.date().optional(),
  isPublished: z.boolean().optional(),
});

// POST: create a video. Omitted description is "", omitted isPublished is true.
export const adminVideoSchema = adminVideoFields.extend({
  description: z.string().default(""),
  isPublished: z.boolean().default(true),
});

// PATCH: only the fields sent are updated.
export const adminVideoUpdateSchema = adminVideoFields
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "No fields to update",
  });

export const adminCollectionSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().default(""),
  thumbnail: z.string().url().optional(),
});
