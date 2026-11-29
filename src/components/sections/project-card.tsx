import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const glassBadge = "glass-pill";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        // Glassmorphism: translucent fill + blur lets the background glow and logos show through.
        "glass group flex h-full flex-col rounded-2xl p-6",
        "transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-accent/10",
      )}
    >
      {/* Soft teal sheen that appears on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-accent/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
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
            <Badge className={glassBadge}>{t}</Badge>
          </li>
        ))}
        {project.stack.length > 5 && (
          <li>
            <Badge className={glassBadge}>+{project.stack.length - 5}</Badge>
          </li>
        )}
      </ul>
    </Link>
  );
}
