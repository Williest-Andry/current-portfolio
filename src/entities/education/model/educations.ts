import type { Education } from "./types";

/** Ordre d'affichage : de la formation la plus récente à la plus ancienne. */
export const educations: Education[] = [
  {
    id: "licence-informatique-hei",
    degree: "Licence informatique",
    school: "Haute École d'Informatique",
    location: "Antananarivo",
    period: "Octobre 2023 – Novembre 2026",
    years: "2023 — 2026",
    track: { name: "Écosystèmes Logiciels", focus: "développement web" },
    milestones: [
      {
        id: "start",
        label: "Début de la licence",
        date: "Octobre 2023",
        state: "done",
      },
      {
        id: "defense",
        label: "Soutenance validée",
        date: "Novembre 2026",
        state: "done",
      },
      {
        id: "diploma",
        label: "Délivrance du diplôme",
        date: "En attente",
        state: "pending",
      },
    ],
    keyCourses: ["POO", "API REST", "Interface web", "Sécurité informatique"],
  },
];
