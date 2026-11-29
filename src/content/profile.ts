import type { Education, Profile } from "@/types";

export const profile: Profile = {
  name: "Thirugkumar Sriranganathan",
  shortName: "Thirugkumar",
  role: "Software Engineer",
  tagline:
    "I build fast, accessible and scalable web apps with React, Next.js and TypeScript.",
  summary:
    "Software Engineer with 3+ years of experience building user-focused web applications across frontend and full-stack domains. I've shipped features for multi-tenant SaaS platforms, financial systems and multi-portal B2B products, and I use AI-assisted workflows to ship faster, cleaner code.",
  location: "Sri Lanka",
  email: "thirugkumar14@gmail.com",
  phone: "+94 76 540 6196",
  resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/Thirugkumar" },
    { label: "LinkedIn", href: "https://linkedin.com/in/thirugkumar" },
  ],
  stats: [
    { value: "3+", label: "Years experience" },
    { value: "10+", label: "Projects shipped" },
    { value: "30%", label: "Faster UI delivery with AI" },
  ],
};

export const education: Education[] = [
  {
    title: "Bachelor of ICT (Hons) – Software Systems",
    place: "University of Kelaniya",
    period: "Graduated Oct 2024",
  },
  {
    title: "Diploma in English",
    place: "E-CITY College of English, Jaffna",
    period: "2019 – 2020",
  },
  {
    title: "Engineering Technology (A/Levels)",
    place: "Kn/Kilinochchi M.M.V",
    period: "2016 – 2018",
    note: "District 2nd Rank",
  },
];

export const languages = [
  { name: "Tamil", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "Sinhala", level: "Elementary" },
];
