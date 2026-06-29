import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { validatePayload } from "@/lib/validation";
import { logger } from "@/lib/logger";
import { ValidationError } from "@/lib/errors";

const searchRequestSchema = z.object({
  q: z.string().min(1, "Search query is required"),
  limit: z.coerce.number().min(1).max(50).default(20),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q");
    const limit = searchParams.get("limit") || undefined;

    // Validate using Zod and our custom validation helper
    const params = validatePayload(searchRequestSchema, { q, limit });

    logger.info(`Executing search query: "${params.q}" (Limit: ${params.limit})`, "ApiV1Search");

    return NextResponse.json({
      status: "success",
      data: {
        query: params.q,
        limit: params.limit,
        results: [],
      },
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      logger.warn(`Search validation failure: ${error.message}`, "ApiV1Search");
      return NextResponse.json(
        { error: error.message, details: error.details, code: error.code },
        { status: error.statusCode }
      );
    }

    logger.error("Search API unexpected failure", "ApiV1Search", error);
    return NextResponse.json(
      { error: "Internal Server Error", code: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
