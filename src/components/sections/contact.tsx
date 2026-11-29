import { Mail, Phone } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { socialIcons } from "@/components/ui/brand-icons";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="04 · Contact"
      title="Let's build something together"
      description="I'm open to frontend and full-stack roles. The fastest way to reach me is email."
    >
      <Reveal>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className={buttonClass("primary")}>
            <Mail className="size-4" /> {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className={buttonClass("outline")}>
            <Phone className="size-4" /> {profile.phone}
          </a>
          {profile.socials.map((s) => {
            const Icon = socialIcons[s.label];
            return (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className={buttonClass("outline")}>
                {Icon && <Icon className="size-4" />} {s.label}
              </a>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
