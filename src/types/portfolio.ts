import type { Locale } from "@/i18n/routing";

export type LocalizedText = Record<Locale, string>;

export type NavItem = {
  id: string;
  href: string;
  labelKey: string;
};

export type Profile = {
  name: string;
  role: string;
  focus: string;
  location: string;
  avatar?: string;
  email?: string;
  phone?: string;
  cvUrl?: string;
  contactHref?: string;
  bio?: LocalizedText;
};

export type ServiceIcon = "server" | "layout" | "api" | "security" | "database" | "deployment";

export type Service = {
  id: string;
  icon: ServiceIcon;
  technologies: string[];
};

export type AboutStat = {
  id: string;
  value: string;
  labelKey: "yearsLearning" | "projects" | "award";
};

export type SkillCategory = "backend" | "frontend" | "database" | "tools" | "other";

export type Skill = {
  id: string;
  name: string;
  category: SkillCategory;
  level?: number;
  icon?: string;
};

export type SkillGroup = {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  technologies: string[];
  capabilities: LocalizedText[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  description?: LocalizedText;
  year: number;
  role?: LocalizedText;
  stack: string[];
  links: ProjectLink[];
  image?: {
    src: string;
    alt: LocalizedText;
  };
  featured?: boolean;
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: LocalizedText;
  field?: LocalizedText;
  startYear: number;
  endYear?: number;
  description?: LocalizedText;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: LocalizedText;
  startDate: string;
  endDate?: string;
  description?: LocalizedText;
  stack?: string[];
};

export type Achievement = {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  year?: number;
};

export type Certificate = {
  id: string;
  title: LocalizedText;
  issuer: string;
  issuedAt?: string;
  image?: string;
  credentialUrl?: string;
  skills: LocalizedText[];
};

export type SocialIcon = "github" | "linkedin" | "telegram" | "facebook" | "instagram" | "email";

export type SocialLink = {
  id: string;
  href: string;
  icon: SocialIcon;
  /** Optional fallback label. The UI prefers the translated `Social.*` label. */
  label?: string;
};
