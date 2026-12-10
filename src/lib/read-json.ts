import { BadRequest } from "@/lib/errors/BadRequest";

// Parses a JSON request body, turning malformed JSON into a 400.
export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new BadRequest("Invalid JSON body");
  }
}
