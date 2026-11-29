import { Container } from "./container";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Standard page section: anchor id, eyebrow, heading and animated reveal. */
export function Section({ eyebrow, title, description, className, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-20 sm:py-28", className)} {...props}>
      <Container>
        <Reveal>
          <p className="font-mono text-sm text-accent">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          {description && <p className="mt-4 max-w-2xl text-muted">{description}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}
