import { Section } from "@/components/ui/section";
import { TypingParagraphs } from "@/components/ui/typing-paragraphs";
import { profile } from "@/content/profile";

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="A bit about me">
      <TypingParagraphs
        paragraphs={profile.about}
        className="text-lg leading-relaxed text-muted"
        emphasizeFirst
      />
    </Section>
  );
}
