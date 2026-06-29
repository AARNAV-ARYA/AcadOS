export const motion = {
  variants: {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.2 },
    },
    slideInRight: {
      initial: { x: 50, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: 50, opacity: 0 },
      transition: { type: "spring", stiffness: 300, damping: 30 },
    },
    slideInLeft: {
      initial: { x: -50, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: -50, opacity: 0 },
      transition: { type: "spring", stiffness: 300, damping: 30 },
    },
    sidebarSlide: {
      initial: { width: "4.5rem" },
      animate: { width: "16rem" },
      transition: { duration: 0.2, ease: "easeInOut" },
    },
  },
} as const;
