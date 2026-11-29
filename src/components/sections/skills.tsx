import { Bot, Braces, ScanText, Sparkles } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { aiSkills, skills } from "@/content/skills";

const aiIcons = [Sparkles, ScanText, Bot, Braces];

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 · Skills" title="Tools I work with">
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={(i % 2) * 0.05}>
            <h3 className="text-sm font-semibold">{group.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <li key={s}>
                  <Badge className="text-sm text-foreground">{s}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-16 rounded-3xl border border-accent/30 bg-accent-soft/40 p-6 sm:p-10">
          <p className="font-mono text-sm text-accent">AI & Automation</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">
            Building with AI, not just using it
          </h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {aiSkills.map((s, i) => {
              const Icon = aiIcons[i % aiIcons.length];
              return (
                <div key={s.title} className="flex gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-card text-accent">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="mt-1 text-sm text-muted">{s.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
