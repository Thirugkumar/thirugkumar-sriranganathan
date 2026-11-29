/** Site-wide config. Update `url` once you have a domain. */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Thirugkumar Sriranganathan · Software Engineer",
  description:
    "Software Engineer building fast, accessible web apps with React, Next.js and TypeScript.",
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
