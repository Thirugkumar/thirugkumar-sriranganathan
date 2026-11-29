import type { Education, Profile } from "@/types";

export const profile: Profile = {
  name: "Thirugkumar Sriranganathan",
  shortName: "Thirugkumar",
  role: "Software Engineer",
  tagline: "Software Engineer building fast, accessible web apps with React, Next.js and TypeScript.",
  heroIntro:
    "I build the interfaces people actually use: fast, accessible web apps with React, Next.js and TypeScript, from first commit to production.",
  about: [
    "I'm a Software Engineer at Apptimus Tech with 3+ years of experience turning complex business workflows into fast, user-friendly web apps. I work mostly in React, Next.js and TypeScript, and I'm comfortable across the stack with Laravel, Node.js and MySQL.",
    "I've shipped features for multi-tenant SaaS platforms, financial systems and multi-portal B2B products: availability calendars, multi-step booking flows, multi-currency pricing, OCR-powered onboarding and admin dashboards.",
    "I care about clean, typed code and accessible interfaces. I use AI-assisted workflows to move faster, which has cut implementation time on repetitive UI work by 30%.",
  ],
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
  // Same number as `phone`, in wa.me format (country code, digits only).
  whatsappUrl: "https://wa.me/94765406196",
  /** Personal profiles: shown in the footer only, not in the Contact section. */
  personalSocials: [
    { label: "Instagram", href: "https://www.instagram.com/itz_thiru.nox" },
    { label: "Facebook", href: "https://www.facebook.com/share/1915LGjZzC/" },
  ],
  stats: [
    { value: "3+", label: "Years experience" },
    { value: "10+", label: "Projects shipped" },
    { value: "75%", label: "Faster UI delivery with AI" },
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
