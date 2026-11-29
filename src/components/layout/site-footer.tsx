import { cacheLife } from "next/cache";
import { ArrowUp, Mail } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { Wordmark } from "@/components/ui/wordmark";
import { socialIcons } from "@/components/ui/brand-icons";
import { profile } from "@/content/profile";

/**
 * Current year for the copyright line. `new Date()` isn't allowed in a static
 * prerender, so it's computed inside a cached function that refreshes daily.
 */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const iconLink =
  "grid size-9 place-items-center rounded-full transition-colors hover:bg-accent-soft hover:text-accent";

export function SiteFooter() {
  const social = (label: string) =>
    [...profile.socials, ...profile.personalSocials].find((s) => s.label === label)?.href ?? "#";

  // Display order: LinkedIn, GitHub, Email, WhatsApp, Instagram, Facebook.
  const links = [
    { label: "LinkedIn", href: social("LinkedIn"), Icon: socialIcons.LinkedIn, external: true },
    { label: "GitHub", href: social("GitHub"), Icon: socialIcons.GitHub, external: true },
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
    { label: "WhatsApp", href: profile.whatsappUrl, Icon: socialIcons.WhatsApp, external: true },
    { label: "Instagram", href: social("Instagram"), Icon: socialIcons.Instagram, external: true },
    { label: "Facebook", href: social("Facebook"), Icon: socialIcons.Facebook, external: true },
  ];

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <Link href="/" aria-label={`${profile.name}, home`} className="group flex items-center gap-2.5 text-foreground">
            <LogoMark className="size-7 transition-transform duration-300 group-hover:-rotate-6" />
            <Wordmark className="h-[15px] w-auto" />
          </Link>
          <p className="text-center sm:text-left">
            © <CopyrightYear /> {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1">
          {links.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              className={iconLink}
              {...(external && { target: "_blank", rel: "noreferrer" })}
            >
              {Icon ? <Icon className="size-4" /> : label}
            </a>
          ))}
          <span aria-hidden="true" className="mx-2 h-4 w-px bg-border" />
          <a href="#main" aria-label="Back to top" title="Back to top" className={iconLink}>
            <ArrowUp className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
