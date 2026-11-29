import { ArrowRight, Download, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
      />

      <Container className="pt-36 pb-20 sm:pt-48 sm:pb-28">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Open to new opportunities
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Hi, I&apos;m {profile.shortName}.{" "}
            <span className="text-muted">{profile.tagline}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4" /> {profile.role} · {profile.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#work">
              See my work <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href={profile.resumeUrl} variant="outline" target="_blank" prefetch={false}>
              <Download className="size-4" /> Download CV
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-8">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-muted sm:text-sm">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
