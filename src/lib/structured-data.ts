import { education, languages, profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { skills } from "@/content/skills";
import type { Project } from "@/types";
import { site } from "./site";

/**
 * schema.org JSON-LD. Helps search engines (rich results) and answer engines
 * (ChatGPT, Perplexity, Google AI Overviews) understand who this site is about.
 */

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

export function homeJsonLd() {
  const current = experience[0];
  const degree = education[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        givenName: profile.shortName,
        familyName: profile.name.replace(profile.shortName, "").trim(),
        jobTitle: profile.role,
        description: site.description,
        url: site.url,
        image: `${site.url}/images/thirugkumar-sriranganathan.png`,
        email: `mailto:${profile.email}`,
        address: { "@type": "PostalAddress", addressCountry: "LK" },
        nationality: { "@type": "Country", name: "Sri Lanka" },
        worksFor: { "@type": "Organization", name: current.company },
        alumniOf: { "@type": "CollegeOrUniversity", name: degree.place },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: degree.title,
          recognizedBy: { "@type": "CollegeOrUniversity", name: degree.place },
        },
        knowsAbout: [...new Set(skills.flatMap((g) => g.skills.map((s) => s.name)))],
        knowsLanguage: languages.map((l) => l.name),
        sameAs: [...profile.socials, ...profile.personalSocials].map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
    ],
  };
}

export function projectJsonLd(project: Project) {
  const url = `${site.url}/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        alternativeHeadline: project.subtitle,
        description: project.summary,
        url,
        keywords: project.stack.join(", "),
        creator: { "@type": "Person", "@id": personId, name: profile.name },
        abstract: project.highlights.join(" "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/#work` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}

/** Renders a JSON-LD script tag. `<` is escaped so content can't close the tag. */
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
