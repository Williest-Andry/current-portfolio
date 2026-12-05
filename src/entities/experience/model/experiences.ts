import type { Experience } from "./types";

/** Ordre d'affichage : de la plus récente à la plus ancienne. */
export const experiences: Experience[] = [
  {
    id: "allforone-madadiaspora",
    role: "Développeur Frontend (stage)",
    company: "AllForOne",
    location: "Antananarivo",
    period: "15 juin – 15 octobre 2026",
    summary:
      "Intégration du nouveau front-office de Madadiaspora, plateforme qui relie la diaspora malagasy à Madagascar pour le développement socio-économique du pays. Intégration à partir des maquettes Figma de l'équipe design, connectée à l'API REST de l'équipe backend.",
    highlights: [
      {
        label: "Site vitrine",
        text: "globe 3D interactif (globe.gl), responsive du mobile au grand écran, chargement du globe fluidifié (préchargement de la texture, loader). 5 pages intégrées.",
      },
      {
        label: "Application web à 7 rubriques",
        text: "couche d'accès aux données centralisée (Axios, TanStack Query avec cache adapté), filtres, pagination, calendrier d'événements et interface robuste face aux données réelles (états de chargement, vide, erreur).",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Axios",
      "TanStack Query",
      "Zod",
      "React Hook Form",
      "GitLab",
    ],
    link: { label: "Voir AllForOne", href: "https://allforone.mg/fr" },
    status: "Livré en test chez le client, pas encore en production.",
  },
];
