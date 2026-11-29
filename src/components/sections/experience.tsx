import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/content/experience";
import { education } from "@/content/profile";

export function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="02 · Experience" title="Where I've worked">
      <ol className="relative space-y-10 border-l border-border pl-6 sm:pl-8">
        {experience.map((job, i) => (
          <li key={job.role + job.start}>
            <Reveal delay={i * 0.05}>
              <span
                aria-hidden="true"
                className="absolute -left-[5px] mt-2 size-2.5 rounded-full border-2 border-background bg-accent"
              />
              <p className="font-mono text-xs text-muted">
                {job.start} — {job.end}
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {job.role} <span className="text-accent">· {job.company}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <h3 className="mt-16 text-lg font-semibold">Education</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {education.map((e) => (
            <div key={e.title} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-mono text-xs text-muted">{e.period}</p>
              <p className="mt-2 font-medium">{e.title}</p>
              <p className="text-sm text-muted">{e.place}</p>
              {e.note && <p className="mt-2 text-xs font-medium text-accent">{e.note}</p>}
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
