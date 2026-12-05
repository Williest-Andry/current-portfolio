export const SECTIONS = [
  { id: "presentation", label: "Présentation" },
  { id: "experience", label: "Expérience" },
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Compétences" },
  { id: "formation", label: "Formation" },
  { id: "langues", label: "Langues" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
