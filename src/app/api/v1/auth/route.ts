import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";

export async function GET() {
  logger.info("Auth info endpoint reached", "ApiV1Auth");
  return NextResponse.json({
    status: "healthy",
    version: "v1",
    module: "auth",
    session: null,
  });
}
