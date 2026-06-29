export type Role = "Student" | "Faculty" | "Moderator" | "Admin" | "Super Admin";

export const ROLES: Record<string, Role> = {
  STUDENT: "Student",
  FACULTY: "Faculty",
  MODERATOR: "Moderator",
  ADMIN: "Admin",
  SUPER_ADMIN: "Super Admin",
} as const;
