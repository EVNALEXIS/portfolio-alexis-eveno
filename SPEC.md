# Portfolio Alexis Eveno — Exigences

## Objectif
- **Cible principale : clients freelance**, cible secondaire : recruteurs (CDI).
- Le site est **lié depuis le CV** : les visiteurs me connaissent déjà (LinkedIn, réseau). Il sert de **carte de visite crédible**, pas à acquérir du trafic → SEO minimal (meta + Open Graph dans `index.html`).
- Le site est lui-même une **démo** : d'abord visuel / UX soigné, ensuite qualité d'ingénierie (repo propre, CI, accessibilité, perf).

## Offre / positionnement
- Mise en place de sites web + conseil.
- Ton orienté client : problèmes résolus, résultats (pas une liste de technos).

## Contenu (V1)
- **Langue : anglais** uniquement.
- **Une seule page** avec ancres, sans routing.
- Sections :
  1. **Présentation** (hero) : qui je suis, ce que je fais pour un client, CTA « Contact ».
  2. **Projets** : le portfolio lui-même (repo public) + expérience pro décrite en texte (même sous NDA). Données dans un tableau TS typé (`src/data/projects.ts`), sans CMS.
  3. **Contact** : `mailto:` + LinkedIn + GitHub. Pas de formulaire. Lien Cal.com éventuel plus tard.

## Stack
- **Vite + React 19 + TypeScript** (template existant).
- **Tailwind + shadcn/ui** (shadcn impose Tailwind).
- **Animations** : simples, transitions CSS/Tailwind + `tw-animate-css`. Pas de Motion sauf besoin précis. Respect de `prefers-reduced-motion`.
- **Thème** : suit le système par défaut + bouton de bascule clair/sombre (choix mémorisé en `localStorage`).

## Déploiement / CI
- **Vercel** connecté au repo GitHub : déploiement auto sur `main`, preview par PR.
- **GitHub Action** : `lint` + `build` (typecheck) sur chaque PR.

## Phasage
1. **Phase 1 (visuel/UX)** : setup Tailwind + shadcn, les 3 sections, thème système, déploiement Vercel.
2. **Phase 2 (qualité)** : GitHub Action, audit accessibilité + Lighthouse, lint plus strict.

## Points encore ouverts
- Nom de domaine (perso ou `*.vercel.app` au départ).
- Formulation exacte du hero (phrase d'offre en anglais).
- Liste et rédaction des expériences pro à mettre en avant.
- Photo / CV PDF téléchargeable : oui ou non.
- Lien Cal.com : plus tard, si besoin.
