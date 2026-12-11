import type { ExperienceItem } from "@/types/portfolio";

export const experience: ExperienceItem[] = [
  {
    id: "kshrd-trainee",
    company: "Korea Software HRD Center",
    role: {
      en: "Full-Stack Development Trainee",
      km: "អ្នកហាត់ការអភិវឌ្ឍន៍ Full-Stack",
    },
    startDate: "2026-02",
    endDate: "2026-07",
    description: {
      en: "Completed an 810-hour full-stack program from February to July 2026, covering Java (J2SE, OOP, J2EE, Maven, MVC), web development (HTML, CSS, JavaScript, Tailwind CSS, JSON, Next.js), Spring Boot, MyBatis, RESTful web services, Spring Security, JWT, Thymeleaf, PostgreSQL, data modeling, Linux, Docker, Git/GitHub, UI/UX, and AI coding tools. Built and documented several projects, including the top-team award-winning APILens API platform.",
      km: "បានបញ្ចប់កម្មវិធី Full-Stack រយៈពេល ៨១០ ម៉ោង ចាប់ពីខែកុម្ភៈ ដល់ខែកក្កដា ឆ្នាំ ២០២៦ ដោយរៀន Java (J2SE, OOP, J2EE, Maven, MVC), ការអភិវឌ្ឍន៍វេប (HTML, CSS, JavaScript, Tailwind CSS, JSON, Next.js), Spring Boot, MyBatis, RESTful Web Service, Spring Security, JWT, Thymeleaf, PostgreSQL, Data Modeling, Linux, Docker, Git/GitHub, UI/UX និងឧបករណ៍ AI Coding។ បានបង្កើត និងចងក្រងគម្រោងជាច្រើន រួមទាំងវេទិកា API APILens ដែលទទួលបានពានរង្វាន់ក្រុមឆ្នើម។",
    },
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MyBatis",
      "Thymeleaf",
      "Next.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Docker",
      "Linux",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "independent-projects",
    company: "Independent & Academic Projects",
    role: {
      en: "Full-Stack / Backend Developer",
      km: "អ្នកអភិវឌ្ឍន៍ Full-Stack / Backend",
    },
    startDate: "2025-01",
    description: {
      en: "Designed and built REST APIs for habit tracking, ticketing, e-commerce, and student-course management. Worked across Java/Spring Boot, PostgreSQL, Redis, Docker, Next.js, and TypeScript, with a focus on clean API contracts and reliable data handling.",
      km: "រចនា និងបង្កើត REST API សម្រាប់ការតាមដានទម្លាប់ សំបុត្រ ពាណិជ្ជកម្មអេឡិចត្រូនិក និងការគ្រប់គ្រងនិស្សិត-វគ្គសិក្សា។ ធ្វើការលើ Java/Spring Boot, PostgreSQL, Redis, Docker, Next.js និង TypeScript ដោយផ្តោតលើ API Contract ស្អាត និងការគ្រប់គ្រងទិន្នន័យដែលអាចទុកចិត្តបាន។",
    },
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Docker", "Next.js", "TypeScript"],
  },
];
