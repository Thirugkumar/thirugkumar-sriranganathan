import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { demos } from "@/components/demos";
import { getProject, projects } from "@/content/projects";

/** Pre-render every project page at build time (fully static). */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <Container className="pt-28 pb-16 sm:pt-36 sm:pb-24">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
        <ArrowLeft className="size-4" /> All projects
      </Link>

      <Reveal>
        <p className="mt-10 font-mono text-sm text-accent">
          {project.category} · {project.role}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
        <p className="mt-2 text-lg text-muted">{project.subtitle}</p>
        <p className="mt-6 max-w-2xl leading-relaxed">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <h2 className="mt-16 text-xl font-semibold">What I built</h2>
        <ul className="mt-4 space-y-3">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-accent" />
              <span className="text-muted">{h}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      {project.demos?.map((id) => {
        const { title, description, Component } = demos[id];
        return (
          <Reveal key={id}>
            <section className="mt-16" aria-labelledby={`demo-${id}`}>
              <p className="font-mono text-xs text-accent">Live demo · sample data</p>
              <h2 id={`demo-${id}`} className="mt-1 text-xl font-semibold">{title}</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>
              <div className="mt-6">
                <Component />
              </div>
            </section>
          </Reveal>
        );
      })}

      {project.links?.length ? (
        <div className="mt-16 flex flex-wrap gap-3">
          {project.links.map((l) => (
            <ButtonLink key={l.href} href={l.href} variant="outline" target="_blank">
              {l.label}
            </ButtonLink>
          ))}
        </div>
      ) : null}
    </Container>
  );
}
