import type { AboutStat } from "@/types/portfolio";

export const featuredTechnologies = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "PostgreSQL",
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Docker",
  "Git",
] as const;

export const aboutStats: AboutStat[] = [
  { id: "years-learning", value: "3+", labelKey: "yearsLearning" },
  { id: "projects", value: "6", labelKey: "projects" },
  { id: "award", value: "1", labelKey: "award" },
];
