import Image from "next/image";
import { Download, Eye, Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { socialIcons } from "@/components/ui/brand-icons";
import { profile } from "@/content/profile";
import cvPreview from "@/assets/cv-preview.webp";

export function Contact() {
  return (
    <section id="contact" className="py-14 sm:py-16">
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_minmax(0,360px)] lg:gap-16">
        {/* Soft colour behind the glass, so the blur has something to catch. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-[5%] left-[5%] size-80 rounded-full glow-teal blur-[110px]" />
          <div className="absolute right-[5%] bottom-[5%] size-80 rounded-full glow-violet blur-[110px]" />
        </div>

        <Reveal>
          <p className="font-mono text-sm text-accent">05 · Contact</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build something together
          </h2>
          <p className="mt-4 max-w-xl font-mono text-sm leading-relaxed text-muted sm:text-[15px]">
            I&apos;m open to frontend and full-stack roles. The fastest way to reach me is email. You
            can also grab my CV for the full picture.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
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

        {/* CV preview card: first page of the real PDF. */}
        <Reveal delay={0.1} className="mx-auto w-full max-w-sm">
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-8 -z-10 rounded-full bg-accent/25 blur-3xl" />

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open my CV (PDF) in a new tab"
              className="group relative block rotate-2 overflow-hidden rounded-xl border border-border bg-white shadow-2xl shadow-black/30 transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Image
                src={cvPreview}
                alt="Preview of the first page of my CV"
                sizes="(min-width: 1024px) 360px, 384px"
                className="h-auto w-full"
              />
              {/* Fade the lower part so the card reads as a preview, not the full document. */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-5 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-zinc-900 shadow-lg backdrop-blur transition-transform group-hover:-translate-y-0.5">
                  <Eye className="size-4" /> View full CV
                </span>
              </span>
            </a>
          </div>

          <a
            href={profile.resumeUrl}
            download="Thirugkumar-Sriranganathan-CV.pdf"
            className={buttonClass("outline", "mt-8 w-full")}
          >
            <Download className="size-4" /> Download CV (PDF)
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
