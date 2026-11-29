/**
 * Site-wide config.
 * The public URL comes from NEXT_PUBLIC_SITE_URL (set this to your custom domain),
 * then Vercel's production URL, then localhost for development.
 */
const url =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  url: url.replace(/\/$/, ""),
  name: "Thirugkumar Sriranganathan",
  title: "Thirugkumar Sriranganathan · Software Engineer (React, Next.js, TypeScript)",
  description:
    "Thirugkumar Sriranganathan is a Software Engineer in Sri Lanka with 3+ years of experience building fast, accessible web apps with React, Next.js and TypeScript, plus Laravel, Node.js and MySQL on the backend.",
  locale: "en_US",
  keywords: [
    "Thirugkumar Sriranganathan",
    "Thirugkumar",
    "Software Engineer",
    "Frontend Developer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Tailwind CSS",
    "Laravel",
    "Node.js",
    "Sri Lanka",
    "Jaffna",
    "Portfolio",
  ],
  nav: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
  ],
  /** Header call-to-action (goes to the Contact section). */
  cta: { label: "Let's Connect", href: "/#contact" },
} as const;
