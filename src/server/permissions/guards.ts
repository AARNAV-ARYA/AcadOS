import { Role } from "./roles";
import { Permission } from "./permissions";
import { hasPermission } from "./abilities";
import { ForbiddenError, UnauthorizedError } from "@/lib/errors";

/**
 * Asserts that a user role is authenticated and possesses the required permission.
 * Throws UnauthorizedError or ForbiddenError if assertions fail.
 */
export function assertPermission(role: Role | undefined, permission: Permission): void {
  if (!role) {
    throw new UnauthorizedError("You must be logged in to perform this action.");
  }

  if (!hasPermission(role, permission)) {
    throw new ForbiddenError(`You do not have the required permission: ${permission}`);
  }
}

/**
 * Asserts that a user possesses one of the allowed roles.
 */
export function assertRole(userRole: Role | undefined, allowedRoles: Role[]): void {
  if (!userRole) {
    throw new UnauthorizedError("You must be logged in to perform this action.");
  }

  if (!allowedRoles.includes(userRole)) {
    throw new ForbiddenError(`Access denied. Allowed roles: ${allowedRoles.join(", ")}`);
  }
}
