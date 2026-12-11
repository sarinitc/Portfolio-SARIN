import type { Service } from "@/types/portfolio";

/**
 * Service content lives in `messages/*.json`. This file keeps the
 * non-translatable structure and technology lists centralized.
 */
export const services: Service[] = [
  {
    id: "backend",
    icon: "server",
    technologies: ["Java", "Spring Boot", "JPA", "MyBatis", "Maven", "Git"],
  },
  {
    id: "api",
    icon: "api",
    technologies: ["REST", "JSON", "HTTP", "JWT", "Swagger"],
  },
  {
    id: "web",
    icon: "layout",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
  {
    id: "database",
    icon: "database",
    technologies: ["PostgreSQL", "SQL", "Redis", "Data Modeling"],
  },
  {
    id: "security",
    icon: "security",
    technologies: ["Spring Security", "JWT", "Authentication", "Authorization"],
  },
  {
    id: "deployment",
    icon: "deployment",
    technologies: ["Docker", "Linux", "Nginx", "PM2", "Git"],
  },
];
