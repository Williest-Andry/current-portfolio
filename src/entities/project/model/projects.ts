import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "tapakila",
    title: "Tapakila",
    initials: "TK",
    image: "/images/projects/tapakila.jpg",
    summary:
      "Plateforme de réservation de billets d'événements (VIP, Standard, Early Bird) avec gestion des rôles et authentification JWT.",
    badges: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    about: [
      "Projet académique de groupe (2025) que j'ai entièrement refactorisé et étendu en solo : nouvelle architecture, nouvelle stack, nouveau code.",
      "J'ai refondu le backend (Node.js, Express, TypeScript, Prisma, PostgreSQL), conçu l'API REST avec un contrat OpenAPI, puis intégré le frontend avec Next.js 15 et Chakra UI v3, avec Zustand et TanStack Query pour la couche d'état.",
      "Décisions notables : architecture découplée (API et frontend déployables séparément), typage de bout en bout généré depuis le contrat OpenAPI, et authentification JWT avec refresh token automatique côté client via un intercepteur openapi-fetch.",
    ],
    technologies: [
      "Next.js 15",
      "TypeScript",
      "Chakra UI v3",
      "Zustand",
      "TanStack Query",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "OpenAPI 3",
      "openapi-fetch",
      "openapi-typescript",
      "Zod",
    ],
    links: [
      {
        kind: "demo",
        label: "Démo live",
        href: "https://tapakila-ui.vercel.app/",
      },
      {
        kind: "github",
        label: "GitHub API",
        href: "https://github.com/Williest-Andry/tapakila-api",
      },
      {
        kind: "github",
        label: "GitHub UI",
        href: "https://github.com/Williest-Andry/tapakila-ui",
      },
    ],
  },
  {
    id: "moneywise",
    title: "MoneyWise",
    initials: "MW",
    image: "/images/projects/moneywise.png",
    summary:
      "Application mobile de gestion financière personnelle : dépenses, objectifs avec notifications et portefeuilles multi-devises.",
    badges: ["React Native", "Expo", "TypeScript", "PostgreSQL"],
    about: [
      "Application mobile de gestion financière personnelle : suivi des dépenses quotidiennes, mensuelles et annuelles, objectifs financiers avec notifications, portefeuilles multi-devises et une fonctionnalité premium de gestion de budget de projets avec génération de PDF.",
      "Projet réalisé en groupe de 5 dans le cadre d'un examen académique. J'ai développé intégralement le module Objectifs (ajout, modification, suppression, affichage paginé, filtres par dates, notifications push qui redirigent vers l'objectif), la modification de portefeuille et l'affichage des projets avec filtres.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "PostgreSQL",
      "Google Auth",
      "Biométrie (empreinte)",
      "Notifications push",
      "Génération PDF",
    ],
    links: [
      {
        kind: "apk",
        label: "Télécharger l'APK",
        href: "https://drive.google.com/file/d/1GG8gQkYXyIyyoBsHDTXU6rX9dc7BlB4X/view?usp=drive_link",
      },
      {
        kind: "video",
        label: "Voir la démo",
        href: "https://drive.google.com/file/d/1tN60N91cRaIDys7yjPHTHvZVwI2aoBI_/view?usp=drive_link",
      },
      {
        kind: "github",
        label: "GitHub (copie publique)",
        href: "https://github.com/Williest-Andry/public-money-wise",
      },
    ],
  },
  {
    id: "football-leagues",
    title: "Gestion de ligues de football",
    initials: "FL",
    image: "/images/projects/football.png",
    summary:
      "APIs REST qui agrègent les statistiques des 5 grands championnats européens.",
    badges: ["Spring Boot", "PostgreSQL", "OpenAPI"],
    about: [
      "APIs REST Spring Boot / PostgreSQL / OpenAPI 3 qui agrègent les statistiques des 5 grands championnats européens : une API locale par championnat et une API centrale qui synchronise et calcule les statistiques globales.",
      "J'ai développé seul la partie locale : génération des matchs aller-retour, classements, statistiques avancées et endpoints analytiques filtrés.",
    ],
    technologies: ["Spring Boot", "PostgreSQL", "OpenAPI 3", "API REST"],
    links: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/Williest-Andry/football-championship-api",
      },
    ],
  },
  {
    id: "restaurant-management",
    title: "Gestion de restaurant",
    initials: "RS",
    image: "/images/projects/restaurant.png",
    summary:
      "APIs REST pour gérer ingrédients, plats et commandes, en deux niveaux : API centrale et API par point de vente.",
    badges: ["Spring Boot", "PostgreSQL", "OpenAPI"],
    about: [
      "APIs REST Spring Boot / PostgreSQL / OpenAPI 3 (ingrédients, plats, commandes avec transitions de statut), en deux niveaux : une API centrale et une API par point de vente.",
      "J'ai développé la partie point de vente, avec une architecture Controller / Service / Repository / Mapper et une gestion d'erreurs structurée (400, 404, 500).",
    ],
    technologies: [
      "Spring Boot",
      "PostgreSQL",
      "OpenAPI 3",
      "API REST",
      "Controller / Service / Repository / Mapper",
    ],
    links: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/Williest-Andry/sale-point-restaurant",
      },
    ],
  },
];
