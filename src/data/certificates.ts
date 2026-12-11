import type { Certificate } from "@/types/portfolio";

export const certificates: Certificate[] = [
  {
    id: "coding-challenge",
    title: {
      en: "Coding Challenge 2026 · Top 3 Team Award",
      km: "Coding Challenge 2026 · ពានរង្វាន់ក្រុមកំពូលទាំង ៣",
    },
    issuer: "Korea Software HRD Center",
    issuedAt: "2026-05-12",
    image: "/certificates/coding-challenge.jpg",
    skills: [
      { en: "Technical implementation", km: "ការអនុវត្តបច្ចេកទេស" },
      { en: "Teamwork", km: "ការងារជាក្រុម" },
      { en: "Problem-solving", km: "ការដោះស្រាយបញ្ហា" },
    ],
  },
  {
    id: "software-training",
    title: {
      en: "Software Experts Training Program · 14th Basic Course",
      km: "កម្មវិធីបណ្តុះបណ្តាលអ្នកជំនាញសូហ្វវែរ · វគ្គមូលដ្ឋានទី ១៤",
    },
    issuer: "Korea Software HRD Center",
    issuedAt: "2026-07-09",
    image: "/certificates/software-training.jpg",
    skills: [
      { en: "810 hours", km: "៨១០ ម៉ោង" },
      { en: "Lab practice", km: "ការអនុវត្តក្នុងមន្ទីរពិសោធន៍" },
      { en: "Project work", km: "ការអនុវត្តគម្រោង" },
    ],
  },
  {
    id: "coding-challenge-participation",
    title: {
      en: "Coding Challenge 2026 · Certificate of Participation",
      km: "Coding Challenge 2026 · វិញ្ញាបនបត្រនៃការចូលរួម",
    },
    issuer: "Korea Software HRD Center",
    issuedAt: "2026-05-12",
    image: "/certificates/coding-challenge-participation.jpg",
    skills: [
      { en: "HRD Community Platform", km: "HRD Community Platform" },
      { en: "Full-stack development", km: "ការអភិវឌ្ឍ Full-stack" },
      { en: "36-hour challenge", km: "ការប្រកួតរយៈពេល ៣៦ ម៉ោង" },
    ],
  },
];
