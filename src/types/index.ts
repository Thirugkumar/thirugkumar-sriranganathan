export type SocialLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  resumeUrl: string;
  socials: SocialLink[];
  stats: { value: string; label: string }[];
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  points: string[];
};

export type ProjectCategory = "Full-Stack" | "Frontend" | "Embedded";

/** Which interactive demo (if any) is shown on the project page. */
export type DemoId = "booking-calendar" | "currency-pricing";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  category: ProjectCategory;
  stack: string[];
  summary: string;
  highlights: string[];
  featured?: boolean;
  demos?: DemoId[];
  links?: SocialLink[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Education = {
  title: string;
  place: string;
  period: string;
  note?: string;
};
