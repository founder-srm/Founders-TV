import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiKey } from "@/lib/auth/require-api-key";
import { BadRequest } from "@/lib/errors/BadRequest";
import { handleApiError } from "@/lib/errors/error-handler";
import { readJson } from "@/lib/read-json";
import { createAdminVideo, listAdminVideos } from "@/services/videos";
import { adminVideoListSchema, adminVideoSchema } from "@/validations";

// Lists every video for the CMS, unpublished ones included, newest first.
export async function GET(request: Request) {
  try {
    await requireApiKey(request);

    const { searchParams } = new URL(request.url);
    const parsed = adminVideoListSchema.safeParse({
      limit: searchParams.get("limit") ?? undefined,
      offset: searchParams.get("offset") ?? undefined,
      q: searchParams.get("q") ?? undefined,
    });

    if (!parsed.success) {
      throw new BadRequest("Invalid query parameters");
    }

    return NextResponse.json(await listAdminVideos(parsed.data));
  } catch (error) {
    return handleApiError(error);
  }
}

// Creates a video and returns it in the admin item shape.
export async function POST(request: Request) {
  try {
    await requireApiKey(request);

    const parsed = adminVideoSchema.safeParse(await readJson(request));
    if (!parsed.success) {
      return NextResponse.json(
        { error: z.flattenError(parsed.error) },
        { status: 400 },
      );
    }

    const created = await createAdminVideo(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
