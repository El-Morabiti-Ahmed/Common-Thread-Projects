# Board Game Hub — Plateforme de jeux de société

Projet Fil Rouge d'Ahmed El Morabiti : une plateforme web pour découvrir des
jeux de société, jouer, suivre ses scores et comparer son classement.

## Objectif du Sprint 0

Le Sprint 0 pose le cadre produit et technique, les premiers parcours et la
maquette responsive de la plateforme.

## Livrables

- [Cadrage](docs/cadrage/note-cadrage.md) et [choix techniques](docs/cadrage/stack-technique.md)
- [Vision produit](docs/produit/vision-produit.md) et [Product Backlog](scrum/product-backlog.md)
- [Empathie](docs/analyse/empathie.md), [personas](docs/analyse/personas.md),
  [parcours utilisateur](docs/conception/user-flow.md), [UI Kit](docs/conception/ui-kit.md)
  et [maquette responsive](docs/conception/maquettes/index.html)
- [Procès-verbal de revue](sprints/pv-review-0.md) et
  [rétrospective](sprints/retrospective-0.md)

## Aperçu de la maquette

Ouvrir [la maquette HTML](docs/conception/maquettes/index.html) dans un
navigateur. Une connexion Internet est nécessaire pour charger Tailwind CSS via
son CDN.

## Concepts métier

Le modèle produit envisagé s'articule autour des joueurs (`player`), des jeux
(`game`), des catégories (`game_category`) et des résultats de parties
(`game_session`). Les règles de score proposées sont +2 points pour une
victoire et -1 pour une défaite, sans score négatif; elles restent à confirmer
avec les utilisateurs.
