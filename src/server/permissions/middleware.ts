import { NextRequest, NextResponse } from "next/server";
import { Role } from "./roles";
import { Permission } from "./permissions";
import { assertPermission } from "./guards";
import { AppError } from "@/lib/errors";
import { logger } from "@/lib/logger";

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    id: string;
    role: Role;
  };
}

/**
 * Higher-order helper to wrap Next.js API route handlers with role-based permission verification.
 */
export function withPermission(
  permission: Permission,
  handler: (req: AuthenticatedRequest) => Promise<NextResponse> | NextResponse
) {
  return async (req: NextRequest) => {
    try {
      // Sprint 1 Mock auth resolution: pull user identity from custom request headers.
      // (This will integrate with Supabase Auth session verification in future sprints).
      const userRole = (req.headers.get("x-user-role") as Role) || "Student";
      const userId = req.headers.get("x-user-id") || "mock-student-id";

      const authReq = req as AuthenticatedRequest;
      authReq.user = { id: userId, role: userRole };

      // Assert permission (throws AppError subclasses on failure)
      assertPermission(userRole, permission);

      return await handler(authReq);
    } catch (error) {
      if (error instanceof AppError) {
        logger.warn(
          `Access Denied: ${error.message} (Code: ${error.code})`,
          "PermissionsMiddleware"
        );
        return NextResponse.json(
          { error: error.message, code: error.code },
          { status: error.statusCode }
        );
      }

      logger.error("Unexpected error in permissions middleware", "PermissionsMiddleware", error);
      return NextResponse.json(
        { error: "Internal Server Error", code: "INTERNAL_ERROR" },
        { status: 500 }
      );
    }
  };
}
