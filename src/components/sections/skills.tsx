import type { SimpleIcon } from "simple-icons";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { skills } from "@/content/skills";

/** Very dark brand colours (e.g. Next.js black) would vanish in dark mode, so use the text colour instead. */
function iconColor(icon: SimpleIcon) {
  const n = parseInt(icon.hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.25 ? "currentColor" : `#${icon.hex}`;
}

export function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-16">
      <Container>
        <Reveal>
          <p className="font-mono text-sm text-accent">02 · Skills</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Right tool, right problem.
          </h2>
          <p className="mt-4 font-mono text-sm leading-relaxed text-muted sm:text-[15px]">
            The languages, frameworks and tools I use day to day, grouped by the problems they help me solve.
          </p>
        </Reveal>

        <ol className="relative mt-12 border-b border-border">
        {/* Soft colour behind the glass pills. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-[15%] right-[15%] size-80 rounded-full glow-teal blur-[110px]" />
          <div className="absolute bottom-[10%] left-[45%] size-72 rounded-full glow-violet blur-[110px]" />
        </div>

          {skills.map((group) => (
            <li key={group.title} className="border-t border-border">
              <Reveal delay={0.04}>
                <div className="grid gap-5 py-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10">
                  <h3 className="text-lg font-medium">{group.title}</h3>

                  <ul className="flex flex-wrap gap-3">
                    {group.skills.map((s) => (
                      <li
                        key={s.name}
                        className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[13px] text-muted transition-colors hover:border-accent hover:text-foreground"
                      >
                        {s.icon ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
                            <path d={s.icon.path} fill={iconColor(s.icon)} />
                          </svg>
                        ) : s.lucide ? (
                          <s.lucide aria-hidden="true" className="size-4 shrink-0" style={{ color: s.color }} />
                        ) : null}
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
