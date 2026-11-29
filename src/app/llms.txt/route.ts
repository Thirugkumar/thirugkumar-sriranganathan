import { profile, education, languages } from "@/content/profile";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { site } from "@/lib/site";

/**
 * /llms.txt: a plain-text summary for AI assistants and answer engines
 * (see llmstxt.org). Built from the same content files as the site, so it
 * never goes out of date. Generated at build time.
 */
export function GET() {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${site.description}`,
    "",
    "## About",
    ...profile.about,
    "",
    "## Quick facts",
    `- Role: ${profile.role} at ${experience[0].company}`,
    `- Location: ${profile.location}`,
    `- Experience: ${profile.stats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join("; ")}`,
    `- Education: ${education[0].title}, ${education[0].place} (${education[0].period})`,
    `- Languages: ${languages.map((l) => `${l.name} (${l.level})`).join(", ")}`,
    `- Email: ${profile.email}`,
    ...[...profile.socials].map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## Skills",
    ...skills.map((g) => `- ${g.title}: ${g.skills.map((s) => s.name).join(", ")}`),
    "",
    "## Experience",
    ...experience.map((e) => `- ${e.role}, ${e.company} (${e.start} – ${e.end}): ${e.points.join(" ")}`),
    "",
    "## Projects",
    ...projects.map(
      (p) =>
        `- [${p.title}](${site.url}/projects/${p.slug}): ${p.subtitle}. ${p.summary} Role: ${p.role}. Stack: ${p.stack.join(", ")}.`,
    ),
    "",
    "## Links",
    `- Website: ${site.url}`,
    `- CV (PDF): ${site.url}${profile.resumeUrl}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
