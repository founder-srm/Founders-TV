import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiKey } from "@/lib/auth/require-api-key";
import { BadRequest } from "@/lib/errors/BadRequest";
import { handleApiError } from "@/lib/errors/error-handler";
import { NotFoundError } from "@/lib/errors/NotFoundError";
import { readJson } from "@/lib/read-json";
import {
  deleteAdminVideo,
  getAdminVideoById,
  updateAdminVideo,
} from "@/services/videos";
import { adminVideoUpdateSchema, videoIdSchema } from "@/validations";

type RouteParams = { params: Promise<{ id: string }> };

// A malformed id would otherwise reach Postgres and fail as a 500.
async function parseId(params: RouteParams["params"]) {
  const { id } = await params;
  if (!videoIdSchema.safeParse(id).success) {
    throw new BadRequest("Invalid video id");
  }
  return id;
}

// Single video for the CMS, unpublished included. 404 if it does not exist.
export async function GET(request: Request, { params }: RouteParams) {
  try {
    await requireApiKey(request);
    const id = await parseId(params);

    const item = await getAdminVideoById(id);
    if (!item) {
      throw new NotFoundError();
    }

    return NextResponse.json(item);
  } catch (error) {
    return handleApiError(error);
  }
}

// Partial update: only the fields sent are changed.
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    await requireApiKey(request);
    const id = await parseId(params);

    const parsed = adminVideoUpdateSchema.safeParse(await readJson(request));
    if (!parsed.success) {
      return NextResponse.json(
        { error: z.flattenError(parsed.error) },
        { status: 400 },
      );
    }

    const updated = await updateAdminVideo(id, parsed.data);
    if (!updated) {
      throw new NotFoundError();
    }

    return NextResponse.json(updated);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    await requireApiKey(request);
    const id = await parseId(params);

    if (!(await deleteAdminVideo(id))) {
      throw new NotFoundError();
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
