import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "./project-card";
import { featuredProjects, otherProjects } from "@/content/projects";

export function Work() {
  return (
    <Section
      id="work"
      eyebrow="03 · Selected work"
      title="Products I've helped build"
      description="Client work is under NDA, so selected projects include rebuilt interactive demos with sample data. Try them."
    >
      <div className="relative grid gap-6 md:grid-cols-2">
        {/* Soft colour behind the glass cards, so the blur has something to catch. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-[10%] left-[15%] size-72 rounded-full glow-teal blur-[100px]" />
          <div className="absolute right-[10%] bottom-[5%] size-80 rounded-full glow-violet blur-[110px]" />
        </div>
        {featuredProjects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.08}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="mt-16 text-lg font-semibold">Other projects</h3>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {otherProjects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-medium transition-colors group-hover:text-accent">{p.title}</span>
                <span className="text-sm text-muted">{p.stack.slice(0, 3).join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
