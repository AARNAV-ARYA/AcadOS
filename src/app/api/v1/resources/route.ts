import { NextResponse } from "next/server";
import { withPermission } from "@/server/permissions";
import { ResourceRepository } from "@/server/repositories";
import { logger } from "@/lib/logger";

const resourceRepository = new ResourceRepository();

export const GET = withPermission("resources:read", async (req) => {
  logger.info(
    `Resource fetch requested by user: ${req.user?.id} (Role: ${req.user?.role})`,
    "ApiV1Resources"
  );

  // Fetch via repository rather than querying database direct
  const resources = await resourceRepository.findBySubjectId("subj-1");

  return NextResponse.json({
    status: "success",
    data: resources,
  });
});
