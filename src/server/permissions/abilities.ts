import { Role } from "./roles";
import { Permission } from "./permissions";

export const ROLE_ABILITIES: Record<Role, Permission[]> = {
  Student: ["resources:read", "subjects:read"],
  Faculty: ["resources:read", "resources:create", "resources:update", "subjects:read"],
  Moderator: [
    "resources:read",
    "resources:create",
    "resources:update",
    "resources:delete",
    "subjects:read",
  ],
  Admin: [
    "resources:read",
    "resources:create",
    "resources:update",
    "resources:delete",
    "subjects:read",
    "subjects:create",
    "subjects:update",
    "subjects:delete",
    "users:read",
    "users:update",
    "admin:access",
  ],
  "Super Admin": [
    "resources:read",
    "resources:create",
    "resources:update",
    "resources:delete",
    "subjects:read",
    "subjects:create",
    "subjects:update",
    "subjects:delete",
    "users:read",
    "users:update",
    "users:delete",
    "admin:access",
  ],
};

/**
 * Checks if a given role possesses a specific permission.
 */
export function hasPermission(role: Role, permission: Permission): boolean {
  const permissions = ROLE_ABILITIES[role];
  return permissions ? permissions.includes(permission) : false;
}
