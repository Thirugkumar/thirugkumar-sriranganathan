import type { SkillGroup } from "@/types";

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML", "CSS", "Zod"],
  },
  {
    title: "Backend & Database",
    skills: ["Laravel", "Node.js", "MySQL"],
  },
  {
    title: "State Management",
    skills: ["Redux Toolkit", "RTK Query"],
  },
  {
    title: "Tooling & Workflow",
    skills: ["Git", "Turborepo", "AWS S3", "Postman", "Agile / Scrum"],
  },
  {
    title: "Design & Testing",
    skills: ["Figma", "UI/UX Design", "Unit Testing", "Smoke Testing"],
  },
];

export const aiSkills = [
  {
    title: "LLM Integration",
    description: "OpenAI API integrations that turn unstructured input into structured, validated data.",
  },
  {
    title: "Document OCR",
    description: "Automated document extraction for driver onboarding and verification workflows.",
  },
  {
    title: "Agentic Coding",
    description: "AI-assisted development that cut UI implementation time by 30%.",
  },
  {
    title: "Structured Data",
    description: "JSON-LD and schema-driven output for SEO and machine-readable content.",
  },
];
