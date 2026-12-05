import { SITE } from "@/shared/config";
import { profile } from "../model/profile";

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.role,
    description: SITE.description,
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "MG",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Haute École d'Informatique",
    },
    knowsLanguage: ["fr", "en", "mg"],
    knowsAbout: ["Next.js", "TypeScript", "React", "Node.js"],
    // Profils externes : uniquement les liens GitHub et LinkedIn
    sameAs: profile.links
      .filter((link) => link.external)
      .map((link) => link.href),
  };
}
