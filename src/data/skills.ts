import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: {
      en: "Backend APIs",
      km: "Backend APIs",
    },
    subtitle: {
      en: "Spring Boot · REST · Security",
      km: "Spring Boot · REST · Security",
    },
    technologies: ["Java, Spring Boot", "Spring Security, JWT", "MyBatis, JPA", "Maven, Thymeleaf", "REST API"],
    capabilities: [
      {
        en: "Build REST APIs with Spring Boot.",
        km: "បង្កើត REST API ដោយ Spring Boot។",
      },
      {
        en: "Validate requests and handle API errors.",
        km: "ផ្ទៀងផ្ទាត់សំណើ និងដោះស្រាយកំហុស API។",
      },
      {
        en: "Secure endpoints with JWT and role-based access.",
        km: "ការពារ Endpoint ដោយ JWT និងសិទ្ធិតាមតួនាទី។",
      },
      {
        en: "Verify users with email OTPs.",
        km: "ផ្ទៀងផ្ទាត់អ្នកប្រើដោយ OTP តាមអ៊ីមែល។",
      },
      {
        en: "Query PostgreSQL and cache data with Redis.",
        km: "ស្វែងរកទិន្នន័យក្នុង PostgreSQL និងរក្សា Cache ក្នុង Redis។",
      },
      {
        en: "Document and test endpoints with Swagger.",
        km: "ចងក្រងឯកសារ និងសាកល្បង Endpoint ដោយ Swagger។",
      },
    ],
  },
  {
    id: "frontend",
    title: {
      en: "Web Applications",
      km: "កម្មវិធីវេប",
    },
    subtitle: {
      en: "Next.js · React · TypeScript",
      km: "Next.js · React · TypeScript",
    },
    technologies: ["React, Next.js", "TypeScript, JavaScript", "HTML, CSS, Tailwind CSS", "JSON", "UI/UX"],
    capabilities: [
      {
        en: "Build responsive apps with React and Next.js.",
        km: "បង្កើតកម្មវិធីវេបដែលសមនឹងទំហំអេក្រង់ដោយ React និង Next.js។",
      },
      {
        en: "Style reusable components with Tailwind CSS.",
        km: "រចនាសមាសភាគដែលអាចប្រើឡើងវិញដោយ Tailwind CSS។",
      },
      {
        en: "Connect interfaces to REST APIs.",
        km: "ភ្ជាប់ចំណុចប្រទាក់អ្នកប្រើទៅ REST API។",
      },
      {
        en: "Handle loading and error states.",
        km: "បង្ហាញស្ថានភាពផ្ទុក និងសារកំហុស។",
      },
      {
        en: "Support Khmer and English with next-intl.",
        km: "គាំទ្រភាសាខ្មែរ និងអង់គ្លេសដោយ next-intl។",
      },
      {
        en: "Optimize images and fonts for faster loads.",
        km: "បង្កើនល្បឿនផ្ទុករូបភាព និងពុម្ពអក្សរ។",
      },
    ],
  },
  {
    id: "database",
    title: {
      en: "Database",
      km: "មូលដ្ឋានទិន្នន័យ",
    },
    subtitle: {
      en: "PostgreSQL · SQL · Redis",
      km: "PostgreSQL · SQL · Redis",
    },
    technologies: ["PostgreSQL, SQL", "Redis", "Data Modeling", "Indexing, Migrations"],
    capabilities: [
      {
        en: "Model normalized relational schemas for users, transactions, and content.",
        km: "រចនាស្គីម៉ាទំនាក់ទំនងដែលមាន Normalization សម្រាប់អ្នកប្រើ ប្រតិបត្តិការ និងមាតិកា។",
      },
      {
        en: "Write SQL queries, joins, indexes, and migrations for reliable reads and writes.",
        km: "សរសេរ SQL Query, Join, Index និង Migration សម្រាប់ការអាន និងសរសេរដែលអាចទុកចិត្តបាន។",
      },
      {
        en: "Design indexes and read query plans to keep common lookups fast.",
        km: "រចនា Index និងអាន Query Plan ដើម្បីរក្សាការស្វែងរកធម្មតាឱ្យលឿន។",
      },
      {
        en: "Version schema changes with safe, repeatable migrations.",
        km: "គ្រប់គ្រងការផ្លាស់ប្តូរ Schema ដោយ Migration ដែលមានសុវត្ថិភាព និងអាចធ្វើម្តងទៀតបាន។",
      },
      {
        en: "Use Redis for caching and short-lived data where speed matters.",
        km: "ប្រើ Redis សម្រាប់ Cache និងទិន្នន័យរយៈពេលខ្លី នៅពេលត្រូវការល្បឿន។",
      },
      {
        en: "Keep data integrity with constraints, transactions, and consistent naming.",
        km: "រក្សាភាពត្រឹមត្រូវនៃទិន្នន័យដោយ Constraint, Transaction និងការដាក់ឈ្មោះជាប់លាប់។",
      },
    ],
  },
  {
    id: "tools",
    title: {
      en: "Tools & DevOps",
      km: "ឧបករណ៍ និង DevOps",
    },
    subtitle: {
      en: "Git · Docker · Linux",
      km: "Git · Docker · Linux",
    },
    technologies: ["Git, GitHub, GitLab", "Docker, Linux", "Nginx, PM2", "Swagger", "Cursor, Claude Code, Codex"],
    capabilities: [
      {
        en: "Manage code with Git, GitHub, and GitLab using focused branches and clear commits.",
        km: "គ្រប់គ្រងកូដដោយ Git, GitHub និង GitLab ជាមួយ Branch ផ្តោតលើការងារ និង Commit ច្បាស់លាស់។",
      },
      {
        en: "Containerize applications with Docker for consistent local and production environments.",
        km: "វេចខ្ចប់កម្មវិធីដោយ Docker សម្រាប់បរិស្ថាន Local និង Production ដែលជាប់លាប់។",
      },
      {
        en: "Deploy and run services on Linux with Nginx and PM2.",
        km: "ដាក់ពង្រាយ និងដំណើរការសេវាកម្មលើ Linux ដោយ Nginx និង PM2។",
      },
      {
        en: "Document APIs with Swagger/OpenAPI and keep project documentation readable.",
        km: "រៀបចំឯកសារ API ដោយ Swagger/OpenAPI និងរក្សាឯកសារគម្រោងឱ្យងាយអាន។",
      },
      {
        en: "Use AI coding tools such as Cursor, Claude Code, and Codex to speed up implementation and review.",
        km: "ប្រើឧបករណ៍ AI ដូចជា Cursor, Claude Code និង Codex ដើម្បីបង្កើនល្បឿនការអនុវត្ត និងការពិនិត្យ។",
      },
      {
        en: "Monitor deployed services and troubleshoot issues using logs and process managers.",
        km: "តាមដានសេវាកម្មដែលបានដាក់ពង្រាយ និងដោះស្រាយបញ្ហាដោយប្រើ Log និង Process Manager។",
      },
    ],
  },
];
