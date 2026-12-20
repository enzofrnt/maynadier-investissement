# Maynadier Investissement

Le site vitrine du cabinet, en React, TypeScript et Tailwind CSS.

## Démarrer

Installer Bun 1.5.0, puis :

```powershell
bun install --frozen-lockfile
bun run dev
```

Le site s'ouvre sur http://localhost:5173 et se met à jour à chaque modification.

## Commandes

| Commande          | Effet                                                                       |
| ----------------- | --------------------------------------------------------------------------- |
| `bun run dev`     | Serveur de développement                                                    |
| `bun run check`   | Formatage, lint, types et tests : à lancer avant chaque commit              |
| `bun run format`  | Remet le code en forme                                                      |
| `bun run build`   | Construit le site dans `dist`, avec chaque page déjà écrite en HTML complet |
| `bun run preview` | Montre le site construit                                                    |

## Où se trouve quoi

| Je veux changer                           | J'ouvre                                           |
| ----------------------------------------- | ------------------------------------------------- |
| Une couleur ou une police                 | `src/index.css`                                   |
| Le téléphone, l'e-mail, Calendly, le menu | `src/config/site.ts`                              |
| Les quatre profils de l'accueil           | `src/pages/home/profiles.ts`                      |
| Une fiche d'un des cinq piliers           | `src/pages/solutions/pillars.ts`                  |
| Les vidéos, le lexique, les étapes        | `src/pages/solutions/content.ts`                  |
| Une publication LinkedIn                  | `src/pages/news/posts.ts`                         |
| Un lien ou un logo de partenaire          | `src/pages/access/links.ts`                       |
| Le barème des successions                 | `src/pages/simulators/inheritance/inheritance.ts` |
| Le barème de l'impôt                      | `src/pages/simulators/income-tax/incomeTax.ts`    |
| Une photo ou un logo                      | `public/`                                         |

## Organisation

- `src/components` : les briques communes (bloc, bouton, photo, onglets, fiches à déplier).
- `src/pages` : un dossier par page. Les textes longs sont dans des fichiers `.ts`, à part de l'affichage.
- `src/pages/simulators` : un dossier par simulateur. Le calcul est séparé de l'affichage et testé.
- `src/lib` : formats de nombres et petits outils React.
- `scripts/prerender.ts` : écrit les pages en HTML à la construction, pour les moteurs de recherche.

Les textes français contiennent des espaces insécables avant `: ; ? ! %` et dans les nombres. Il faut les garder.

Rendu des publications LinkedIn avec des exemples : `/a-la-page?apercu`.

## À régler avant la mise en ligne

- Faire valider les textes par l'ANACOFI-CIF et le réseau.
- Confirmer la participation du cabinet au programme FinzzAct, et l'accord de Finzzle pour l'image.
- Vérifier la section « Le cadre, par écrit » avec les documents réels du cabinet.
- Compléter les crochets de la page Mentions légales : hébergeur, médiateurs, crédits photo.
- Remplacer ou héberger les photos Unsplash, l'image FinzzAct et la police.
- Revoir les deux barèmes chaque année, en janvier.

L'hébergeur reçoit seulement le contenu du dossier `dist`.

## Droits

Le code et les contenus originaux sont publiés à titre consultatif, tous droits réservés. Voir le fichier [LICENSE](LICENSE). Les éléments tiers conservent leurs propres licences.
