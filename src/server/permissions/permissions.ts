export type Permission =
  | "resources:read"
  | "resources:create"
  | "resources:update"
  | "resources:delete"
  | "subjects:read"
  | "subjects:create"
  | "subjects:update"
  | "subjects:delete"
  | "users:read"
  | "users:update"
  | "users:delete"
  | "admin:access";

export const PERMISSIONS: Record<string, Permission> = {
  RESOURCES_READ: "resources:read",
  RESOURCES_CREATE: "resources:create",
  RESOURCES_UPDATE: "resources:update",
  RESOURCES_DELETE: "resources:delete",
  SUBJECTS_READ: "subjects:read",
  SUBJECTS_CREATE: "subjects:create",
  SUBJECTS_UPDATE: "subjects:update",
  SUBJECTS_DELETE: "subjects:delete",
  USERS_READ: "users:read",
  USERS_UPDATE: "users:update",
  USERS_DELETE: "users:delete",
  ADMIN_ACCESS: "admin:access",
} as const;
