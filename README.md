# Mon portfolio actuel

Je suis Williest Andry et ce dépôt montre le code source de mon portfolio actuel.

**Site :** [https://williest-andry.vercel.app](https://williest-andry.vercel.app)

## Sections

Présentation · Expérience professionnelle · Projets · Compétences · Formation · Langues

## Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS 4 et [shadcn/ui](https://ui.shadcn.com/)

## Lancer le projet localement

```bash
npm install
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

## Architecture

Le code suit [Feature-Sliced Design](https://feature-sliced.design/) avec des composants courts et réutilisables.

```
src/
├── app/        Routes Next.js, layout et styles globaux
├── views/      Assemblage de la page d'accueil
├── widgets/    Sections de la page (hero, projets, footer...)
├── entities/   Données et types (profil, projets, compétences...)
└── shared/     Composants UI, configuration et utilitaires
```
