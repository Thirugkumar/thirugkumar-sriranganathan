import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Work } from "@/components/sections/work";
import { ExperienceSection } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { IntroReveal } from "@/components/intro/intro-provider";
import { homeJsonLd, jsonLdScript } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      {/* Structured data for search and answer engines. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(homeJsonLd())} />
      <Hero />
      {/* Hidden during the intro, then rises in behind the hero. */}
      <IntroReveal>
        <About />
        <Skills />
        <Work />
        <ExperienceSection />
        <Contact />
      </IntroReveal>
    </>
  );
}
