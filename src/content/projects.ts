import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "travel-b2b-platform",
    title: "Travel & Tour Operations Platform",
    subtitle: "Multi-portal B2B system",
    role: "Full-Stack Developer",
    category: "Full-Stack",
    featured: true,
    demos: ["booking-calendar", "currency-pricing"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "Laravel", "MySQL", "Turborepo", "AWS S3"],
    summary:
      "Four connected portals (Hotelier, Travel Agent, Driver and Back Office) in a Turborepo monorepo, covering availability, pricing and bookings.",
    highlights: [
      "Availability calendars, stop sales, offers, reservations and multi-step booking flows.",
      "Multi-currency pricing with automated exchange rates and agent markups.",
      "Driver registration with Zod validation, document OCR, OTP verification and admin approval.",
    ],
  },
  {
    slug: "joboro-ai",
    title: "Joboro.ai",
    subtitle: "AI-powered recruitment platform",
    role: "Frontend Developer",
    category: "Frontend",
    featured: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    summary:
      "A hiring platform that connects employers with pre-vetted candidates through AI interviews, resume screening and predictive analytics.",
    highlights: [
      "Candidate dashboards and assessment flows.",
      "Employer-facing hiring management screens.",
      "Responsive, accessible UI components shared across the product.",
    ],
  },
  {
    slug: "moveo-admin",
    title: "Moveo Admin Platform",
    subtitle: "Ride, food order operations & admin dashboard",
    role: "Frontend Engineer",
    category: "Frontend",
    featured: true,
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Firebase", "Zod"],
    summary:
      "The operations console behind a ride and food delivery service: users, live activity, finance and safety.",
    highlights: [
      "User management, onboarding and live activity tracking.",
      "Financial modules and system configuration.",
      "SOS and safety management features.",
    ],
  },
  {
    slug: "financial-saas",
    title: "Financial SaaS Platform",
    subtitle: "Multi-tenant, multi-portal",
    role: "Frontend Engineer",
    category: "Frontend",
    featured: true,
    stack: ["Next.js", "TypeScript", "Redux RTK Query", "Tailwind CSS", "Laravel"],
    summary:
      "A multi-tenant financial platform with booking and management modules across several portals.",
    highlights: [
      "Responsive UI components and booking/management modules.",
      "API and state management workflows with RTK Query.",
      "AI-assisted development to speed up delivery.",
    ],
  },
  {
    slug: "jobseeky",
    title: "JobSeeky",
    subtitle: "Job application tracker",
    role: "Creator & Full-Stack Developer",
    category: "Full-Stack",
    featured: true,
    demos: ["job-tracker"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "SheetJS", "PDF.js", "Vercel"],
    summary:
      "A personal product I designed and built to run my own job search: applications, interviews and a daily target, synced between phone and laptop, on free tiers only.",
    highlights: [
      "Dashboard with a daily application target, streak, weekly and monthly counts, reply rate and interview rate.",
      "To-do lists for due follow-ups, applications with no reply after 14 days, upcoming interviews and closing deadlines.",
      "Import from a confirmation email saved as PDF: PDF.js reads the text and a rule-based parser fills in the job, company and dates for ITPro, TopJobs, LinkedIn and XpressJobs.",
      "Interview rounds with dates, results and questions asked, which can move the application to its next status.",
      "Excel import and export with SheetJS, so an existing spreadsheet moves in and a backup comes out.",
      "Supabase email login with row-level security, so each user only ever sees their own data. Installable as a PWA.",
    ],
  },
  {
    slug: "eldercare",
    title: "Eldercare Management System",
    subtitle: "Public-facing services platform",
    role: "Frontend Developer",
    category: "Frontend",
    featured: true,
    stack: ["Next.js", "Bootstrap", "JavaScript", "HTML", "CSS"],
    summary: "A responsive, SEO-friendly public site for an eldercare services provider.",
    highlights: [
      "Accessible, user-centred design.",
      "Service listings, provider profiles and appointment requests via backend APIs.",
    ],
  },
  {
    slug: "e-commerce",
    title: "E-Commerce Platform",
    subtitle: "Full-stack storefront",
    role: "Full-Stack Developer",
    category: "Full-Stack",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    summary: "Product listings, cart management and checkout built on reusable Tailwind components.",
    highlights: ["Product listings and cart management.", "Checkout flow with REST API integration."],
  },
  {
    slug: "wellness-care-management",
    title: "Wellness Care Management System",
    subtitle: "Booking & management system",
    role: "Full-Stack Developer",
    category: "Full-Stack",
    stack: ["Laravel", "Blade", "MySQL"],
    summary: "A wellness care management system with appointment booking, scheduling and an admin dashboard.",
    highlights: ["Appointment booking and scheduling.", "Service and staff modules.", "Admin dashboard for day-to-day operations."],
  },
  {
    slug: "irrigation-iot",
    title: "Automatic Irrigation System",
    subtitle: "IoT project",
    role: "Embedded Systems Developer",
    category: "Embedded",
    stack: ["C#", "Blynk", "Microcontroller"],
    summary: "An IoT irrigation system with remote monitoring and control from the Blynk mobile app.",
    highlights: ["Remote monitoring and control.", "Sensor-driven automated watering."],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
