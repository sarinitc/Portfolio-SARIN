import type { NavItem } from "@/types/portfolio";

/**
 * Navigation items that are valid today. Add section links as each
 * portfolio section is implemented.
 *
 * `id` is also used as the scroll-spy target for homepage sections.
 */
export const navigation: NavItem[] = [
  { id: "home", href: "/", labelKey: "home" },
  { id: "about", href: "/#about", labelKey: "about" },
  { id: "services", href: "/#services", labelKey: "services" },
  { id: "projects", href: "/projects", labelKey: "projects" },
  { id: "certificates", href: "/#certificates", labelKey: "certificates" },
  { id: "contact", href: "/#contact", labelKey: "contact" },
];
