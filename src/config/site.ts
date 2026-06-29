export const siteConfig = {
  name: "AcadOS",
  shortName: "AcadOS",
  description:
    "The stateful, production-grade operating system for academics, SaaS tools, and resource discovery.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://acados.vercel.app",
  ogImage: "https://acados.vercel.app/og.png",
  links: {
    github: "https://github.com/acados/acados",
    docs: "/docs",
  },
  creator: "AcadOS Team",
} as const;

export type SiteConfig = typeof siteConfig;
