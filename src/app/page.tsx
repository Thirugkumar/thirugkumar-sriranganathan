import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { ExperienceSection } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <ExperienceSection />
      <Skills />
      <Contact />
    </>
  );
}
