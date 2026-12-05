export type ProjectLinkKind = "demo" | "github" | "apk" | "video";

export type ProjectLink = {
  kind: ProjectLinkKind;
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  initials: string;
  /** Chemin dans /public, ex. "/images/projects/tapakila.jpg" */
  image: string;
  /** Description courte affichée sur la carte et en tête du panneau. */
  summary: string;
  /** Stack principal affiché en badges sur la carte (3 à 4 max). */
  badges: string[];
  /** Paragraphes de la rubrique « À propos ». */
  about: string[];
  /** Stack complète affichée dans le panneau. */
  technologies: string[];
  /** Le premier lien alimente le bouton « Ouvrir le projet ». */
  links: ProjectLink[];
};
