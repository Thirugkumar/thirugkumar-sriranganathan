import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-accent">{project.role}</p>
          <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
          <p className="text-sm text-muted">{project.subtitle}</p>
        </div>
        <ArrowUpRight className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

      {project.demos?.length ? (
        <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
          <Sparkles className="size-3.5" /> Includes live interactive demos
        </p>
      ) : null}

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((t) => (
          <li key={t}>
            <Badge>{t}</Badge>
          </li>
        ))}
        {project.stack.length > 5 && (
          <li>
            <Badge>+{project.stack.length - 5}</Badge>
          </li>
        )}
      </ul>
    </Link>
  );
}
