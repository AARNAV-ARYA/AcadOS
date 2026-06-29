export const animations = {
  duration: {
    fast: "150ms",
    normal: "200ms",
    slow: "300ms",
  },
  timing: {
    ease: "ease",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  },
  transition: {
    all: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
    colors: "color 200ms, background-color 200ms, border-color 200ms 200ms",
    opacity: "opacity 150ms cubic-bezier(0.4, 0, 0.2, 1)",
    transform: "transform 200ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
} as const;
