import { IconType } from "@/design-system/icons";

export interface NavItem {
  title: string;
  href: string;
  icon?: IconType;
  disabled?: boolean;
  external?: boolean;
}

export interface NavigationConfig {
  mainNav: NavItem[];
  sidebarNav: NavItem[];
  profileNav: NavItem[];
  footerNav: NavItem[];
}

export const navigationConfig: NavigationConfig = {
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Dashboard",
      href: "/dashboard",
    },
    {
      title: "Docs",
      href: "/docs",
      external: true,
    },
  ],
  sidebarNav: [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: "Dashboard",
    },
    {
      title: "Learn",
      href: "/learn",
      icon: "Learn",
    },
    {
      title: "AI Assistant",
      href: "/ai",
      icon: "AI",
    },
    {
      title: "Resources",
      href: "/resources",
      icon: "Resources",
    },
    {
      title: "Practice",
      href: "/practice",
      icon: "Practice",
    },
    {
      title: "Exams",
      href: "/exams",
      icon: "Exams",
    },
    {
      title: "Community",
      href: "/community",
      icon: "Community",
    },
  ],
  profileNav: [
    {
      title: "My Profile",
      href: "/profile",
      icon: "Profile",
    },
    {
      title: "Settings",
      href: "/settings",
      icon: "Settings",
    },
    {
      title: "Admin Panel",
      href: "/admin",
      icon: "Admin",
    },
  ],
  footerNav: [
    {
      title: "About",
      href: "/about",
    },
    {
      title: "Privacy Policy",
      href: "/privacy",
    },
    {
      title: "Terms of Service",
      href: "/terms",
    },
    {
      title: "GitHub Repository",
      href: "https://github.com/acados/acados",
      external: true,
    },
  ],
};
