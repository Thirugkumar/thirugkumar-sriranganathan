export type SocialLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  /** Short paragraph under the hero headline. */
  heroIntro: string;
  /** Paragraphs for the About section. */
  about: string[];
  summary: string;
  location: string;
  email: string;
  phone: string;
  resumeUrl: string;
  socials: SocialLink[];
  whatsappUrl: string;
  personalSocials: SocialLink[];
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
export type DemoId = "booking-calendar" | "currency-pricing" | "job-tracker";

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

export type Skill = {
  name: string;
  /** Brand logo from simple-icons (shown in the brand colour). */
  icon?: import("simple-icons").SimpleIcon;
  /** Generic icon for skills without a brand logo, plus its colour. */
  lucide?: import("lucide-react").LucideIcon;
  color?: string;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export type Education = {
  title: string;
  place: string;
  period: string;
  note?: string;
};
