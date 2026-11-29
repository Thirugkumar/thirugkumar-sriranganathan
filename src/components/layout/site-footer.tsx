import { Container } from "@/components/ui/container";
import { socialIcons } from "@/components/ui/brand-icons";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          Built by {profile.name} with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex gap-2">
          {profile.socials.map((s) => {
            const Icon = socialIcons[s.label];
            return (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid size-9 place-items-center rounded-full transition-colors hover:text-accent"
              >
                {Icon ? <Icon className="size-4" /> : s.label}
              </a>
            );
          })}
        </div>
      </Container>
    </footer>
  );
}
