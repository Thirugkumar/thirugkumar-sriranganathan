import {
  siBootstrap,
  siCss,
  siFigma,
  siGit,
  siHtml5,
  siJavascript,
  siJira,
  siJson,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostman,
  siReact,
  siRedux,
  siTailwindcss,
  siTurborepo,
  siTypescript,
  siZod,
} from "simple-icons";
import {
  Accessibility,
  BrainCircuit,
  Bot,
  Cloud,
  Database,
  FlaskConical,
  ListChecks,
  PenTool,
  RefreshCw,
  ScanText,
  ShieldCheck,
  Sparkles,
  Webhook,
} from "lucide-react";
import type { SkillGroup } from "@/types";

/** Skills grouped by the problem they solve. Icons are optional. */
export const skills: SkillGroup[] = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "JavaScript", icon: siJavascript },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "Bootstrap", icon: siBootstrap },
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", icon: siCss },
    ],
  },
  {
    title: "Backend and Databases",
    skills: [
      { name: "Laravel", icon: siLaravel },
      { name: "Node.js", icon: siNodedotjs },
      { name: "MySQL", icon: siMysql },
      { name: "REST APIs", lucide: Webhook, color: "#38bdf8" },
      { name: "Database design", lucide: Database, color: "#f59e0b" },
    ],
  },
  {
    title: "State, Data and Validation",
    skills: [
      { name: "Redux Toolkit", icon: siRedux },
      { name: "RTK Query", icon: siRedux },
      { name: "Zod", icon: siZod },
      { name: "Multi-step forms", lucide: ListChecks, color: "#34d399" },
    ],
  },
  {
    title: "Tooling and Delivery",
    skills: [
      { name: "Git", icon: siGit },
      { name: "Turborepo", icon: siTurborepo },
      { name: "AWS S3", lucide: Cloud, color: "#FF9900" },
      { name: "Postman", icon: siPostman },
      { name: "Jira", icon: siJira },
      { name: "Agile / Scrum", lucide: RefreshCw, color: "#60a5fa" },
    ],
  },
  {
    title: "Design and Quality",
    skills: [
      { name: "Figma", icon: siFigma },
      { name: "UI/UX Design", lucide: PenTool, color: "#f472b6" },
      { name: "Accessibility", lucide: Accessibility, color: "#2dd4bf" },
      { name: "Unit Testing", lucide: FlaskConical, color: "#a3e635" },
      { name: "Smoke Testing", lucide: ShieldCheck, color: "#fb923c" },
    ],
  },
  {
    title: "AI and Automation",
    skills: [
      { name: "OpenAI API", lucide: Sparkles, color: "#10a37f" },
      { name: "LLM Integration", lucide: BrainCircuit, color: "#c084fc" },
      { name: "Agentic Coding", lucide: Bot, color: "#2dd4bf" },
      { name: "JSON-LD", icon: siJson },
      { name: "OCR & Document Extraction", lucide: ScanText, color: "#facc15" },
    ],
  },
];
