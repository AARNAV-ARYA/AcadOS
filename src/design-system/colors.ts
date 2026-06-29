export const colors = {
  // Dark mode colors (defaults)
  dark: {
    background: "#09090B",
    card: "#18181B",
    text: {
      primary: "#F4F4F5",
      secondary: "#A1A1AA",
      muted: "#71717A",
    },
    border: "#27272A",
  },
  // Future light mode colors
  light: {
    background: "#FFFFFF",
    card: "#F4F4F5",
    text: {
      primary: "#09090B",
      secondary: "#4B5563",
      muted: "#9CA3AF",
    },
    border: "#E5E7EB",
  },
  // Global brand and state colors (shared between themes)
  brand: {
    primary: "#2563EB", // Primary: Blue
    accent: "#4F46E5", // Accent: Indigo
    success: "#22C55E", // Success: Green
    warning: "#F59E0B", // Warning: Amber
    danger: "#EF4444", // Danger: Red
  },
} as const;
