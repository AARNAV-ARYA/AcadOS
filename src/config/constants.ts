export const APP_KEYS = {
  THEME_STORAGE_KEY: "acados-theme",
  AUTH_TOKEN_KEY: "acados-auth-token",
  SIDEBAR_STATE_KEY: "acados-sidebar-open",
} as const;

export const API_ROUTES = {
  V1: {
    AUTH: "/api/v1/auth",
    RESOURCES: "/api/v1/resources",
    SEARCH: "/api/v1/search",
  },
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

export const CACHE_TIMES = {
  STALE_TIME_DEFAULT: 1000 * 60 * 5, // 5 minutes
  CACHE_TIME_DEFAULT: 1000 * 60 * 30, // 30 minutes
} as const;

export const ROLES = {
  STUDENT: "Student",
  FACULTY: "Faculty",
  MODERATOR: "Moderator",
  ADMIN: "Admin",
  SUPER_ADMIN: "Super Admin",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];
