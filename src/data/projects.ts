import type { Project } from "@/types/portfolio";

/**
 * Real project work from the CV. Add new projects here as they are completed.
 * The projects page, detail routes, and sitemap pick them up automatically.
 */
export const projects: Project[] = [
  {
    slug: "apilens",
    title: {
      en: "APILens — API Management Platform",
      km: "APILens — វេទិកាគ្រប់គ្រង API",
    },
    summary: {
      en: "A collaborative API management platform for documenting projects, tracking activity, and managing teams.",
      km: "វេទិកាគ្រប់គ្រង API សហការសម្រាប់ចងក្រងគម្រោង តាមដានសកម្មភាព និងគ្រប់គ្រងក្រុម។",
    },
    description: {
      en: "Developed the project, API documentation, activity log, team member, and profile interfaces with Next.js, TypeScript, and Tailwind CSS. Integrated the frontend with Spring Boot REST APIs and collaborated with the development team using Git/GitHub. The project received the 3rd Place Top Team Award at Korea Software HRD Center.",
      km: "បង្កើតចំណុចប្រទាក់គម្រោង ឯកសារ API កំណត់ហេតុសកម្មភាព សមាជិកក្រុម និងប្រវត្តិរូបដោយ Next.js, TypeScript និង Tailwind CSS។ ភ្ជាប់ Frontend ជាមួយ Spring Boot REST API និងសហការជាមួយក្រុមអភិវឌ្ឍន៍ដោយ Git/GitHub។ គម្រោងនេះទទួលបានពានរង្វាន់ក្រុមឆ្នើមលេខ ៣ នៅ Korea Software HRD Center។",
    },
    year: 2026,
    role: {
      en: "Frontend Developer · Team Project",
      km: "អ្នកអភិវឌ្ឍន៍ Frontend · គម្រោងក្រុម",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Spring Boot", "Git/GitHub"],
    links: [],
    featured: true,
  },
  {
    slug: "habit-tracker-api",
    title: {
      en: "Habit Tracker REST API",
      km: "REST API តាមដានទម្លាប់",
    },
    summary: {
      en: "A secure REST API for creating habits, tracking progress, and verifying users with email OTP.",
      km: "REST API ដែលមានសុវត្ថិភាពសម្រាប់បង្កើតទម្លាប់ តាមដានវឌ្ឍនភាព និងផ្ទៀងផ្ទាត់អ្នកប្រើដោយ OTP តាមអ៊ីមែល។",
    },
    description: {
      en: "Built user authentication and habit management APIs with CRUD operations and user-habit relationships. Implemented JWT authorization, email OTP verification, centralized exception handling, and a PostgreSQL schema running in Docker. Documented and tested endpoints with Swagger.",
      km: "បង្កើត API សម្រាប់ការផ្ទៀងផ្ទាត់អ្នកប្រើ និងការគ្រប់គ្រងទម្លាប់ ជាមួយ CRUD និងទំនាក់ទំនងអ្នកប្រើ-ទម្លាប់។ អនុវត្ត JWT, OTP តាមអ៊ីមែល ការគ្រប់គ្រងកំហុសកណ្តាល និង Schema PostgreSQL ក្នុង Docker។ ចងក្រង និងសាកល្បង Endpoint ដោយ Swagger។",
    },
    year: 2026,
    role: {
      en: "Backend Developer",
      km: "អ្នកអភិវឌ្ឍន៍ Backend",
    },
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MyBatis",
      "PostgreSQL",
      "Docker",
      "Swagger",
    ],
    links: [],
    featured: true,
  },
  {
    slug: "spring-boot-ticket-api",
    title: {
      en: "Spring Boot Ticket API",
      km: "Spring Boot Ticket API",
    },
    summary: {
      en: "A ticket management API with search, filtering, validation, and clean error responses.",
      km: "API គ្រប់គ្រងសំបុត្រជាមួយការស្វែងរក ការចម្រាញ់ ការផ្ទៀងផ្ទាត់ និងការឆ្លើយតបកំហុសច្បាស់លាស់។",
    },
    description: {
      en: "Built CRUD, search, and filter endpoints for ticket data with a reusable ApiResponse<T> contract. Added duplicate-ticket validation and global exception handling, then tested and documented the API with Swagger and Postman.",
      km: "បង្កើត Endpoint CRUD, ស្វែងរក និងចម្រាញ់សម្រាប់ទិន្នន័យសំបុត្រ ជាមួយ ApiResponse<T> ដែលអាចប្រើឡើងវិញ។ បន្ថែមការផ្ទៀងផ្ទាត់សំបុត្រស្ទួន និងការគ្រប់គ្រងកំហុសសកល បន្ទាប់មកសាកល្បង និងចងក្រង API ដោយ Swagger និង Postman។",
    },
    year: 2026,
    role: {
      en: "Backend Developer",
      km: "អ្នកអភិវឌ្ឍន៍ Backend",
    },
    stack: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Swagger", "Docker"],
    links: [],
    featured: true,
  },
  {
    slug: "student-course-instructor-api",
    title: {
      en: "Student, Course & Instructor REST API",
      km: "REST API និស្សិត វគ្គសិក្សា និងគ្រូបង្រៀន",
    },
    summary: {
      en: "A relational REST API connecting students, courses, and instructors with MyBatis.",
      km: "REST API ទំនាក់ទំនងដែលភ្ជាប់និស្សិត វគ្គសិក្សា និងគ្រូបង្រៀនដោយ MyBatis។",
    },
    description: {
      en: "Created REST endpoints and MyBatis SQL mappers for students, courses, and instructors. Handled foreign-key relationships, nested API responses, and application-level exception handling.",
      km: "បង្កើត REST Endpoint និង MyBatis SQL Mapper សម្រាប់និស្សិត វគ្គសិក្សា និងគ្រូបង្រៀន។ គ្រប់គ្រងទំនាក់ទំនង Foreign Key, API Response បែប Nested និងការគ្រប់គ្រងកំហុសកម្រិតកម្មវិធី។",
    },
    year: 2025,
    role: {
      en: "Backend Developer",
      km: "អ្នកអភិវឌ្ឍន៍ Backend",
    },
    stack: ["Java", "Spring Boot", "MyBatis", "PostgreSQL", "REST API"],
    links: [],
    featured: false,
  },
  {
    slug: "stock-management-system",
    title: {
      en: "Stock Management System",
      km: "ប្រព័ន្ធគ្រប់គ្រងស្តុក",
    },
    summary: {
      en: "A Java system for product CRUD, search, pagination, transactions, and database backups.",
      km: "ប្រព័ន្ធ Java សម្រាប់ CRUD ផលិតផល ស្វែងរក បែងចែកទំព័រ ប្រតិបត្តិការ និងការបម្រុងទុកទិន្នន័យ។",
    },
    description: {
      en: "Developed product CRUD, search, pagination, and transaction features with Java, JDBC, PostgreSQL, and Maven. Added product backup and restore functionality for safer data management.",
      km: "បង្កើតមុខងារ CRUD ផលិតផល ស្វែងរក បែងចែកទំព័រ និងប្រតិបត្តិការដោយ Java, JDBC, PostgreSQL និង Maven។ បន្ថែមមុខងារបម្រុងទុក និងស្តារទិន្នន័យផលិតផលឡើងវិញ។",
    },
    year: 2025,
    role: {
      en: "Java Developer",
      km: "អ្នកអភិវឌ្ឍន៍ Java",
    },
    stack: ["Java", "JDBC", "PostgreSQL", "Maven"],
    links: [],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
