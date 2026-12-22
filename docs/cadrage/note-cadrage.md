# Note de cadrage — Board Game Hub

**Projet :** Plateforme de jeux de société  
**Porteur :** Ahmed El Morabiti  
**Version :** Sprint 0

## Contexte et problème

Les joueurs occasionnels et compétitifs disposent rarement d'un endroit simple
pour retrouver des jeux de société accessibles en ligne, choisir une catégorie,
conserver le résultat de leurs parties et suivre leur progression. Le projet
vise une plateforme web responsive qui réunit ces usages.

Les besoins décrits ici sont des hypothèses de cadrage. Les entretiens et tests
utilisateurs restent à mener avant de figer les priorités métier.

## Objectifs

- Permettre à un visiteur de découvrir les jeux par catégorie.
- Permettre à un joueur inscrit de lancer une partie et de consulter son
  historique de scores.
- Calculer les points et le classement côté serveur à partir des résultats
  enregistrés.
- Offrir une expérience lisible sur mobile, tablette et ordinateur.
- Poser un socle maintenable, testable et extensible.

## Périmètre du produit cible

**Inclus dans la vision :**

- Catalogue de jeux et catégories.
- Comptes joueurs et profils.
- Parcours de jeu, enregistrement des résultats et historique.
- Scores, rangs et classement général.
- Administration des jeux et des catégories.

**Hors périmètre du Sprint 0 :**

- Authentification, jeux réellement jouables et opérations CRUD métier.
- Multijoueur en temps réel, paiement, application native et notifications.
- Validation des règles de score par un panel d'utilisateurs.

Le Sprint 0 livre le cadrage, les artefacts UX, une maquette HTML et le point
d'entrée technique Laravel `/hello`.

## Parties prenantes et hypothèses

| Partie prenante | Responsabilité / attente |
| --- | --- |
| Ahmed El Morabiti, porteur et Product Owner | Prioriser le backlog et valider les livrables |
| Joueurs | Découvrir des jeux, jouer et suivre leurs scores |
| Administrateur | Maintenir le catalogue et les catégories |
| Équipe de réalisation | Concevoir, développer et tester le produit |

Le vocabulaire de domaine existant comprend les entités `player`, `game`,
`game_category` et `game_session`. Les règles historiques de points (+2 en cas
de victoire, -1 en cas de défaite, plancher à zéro) sont une base de discussion,
pas une décision produit définitive.

## Indicateurs de réussite

- Le cadrage, la vision, le backlog, les documents UX et la maquette sont
  disponibles dans le dépôt.
- `/hello` répond avec un statut HTTP 200 et son test PHPUnit passe.
- Les connexions de développement et de test utilisent des bases distinctes.
- Les prochains sprints peuvent tester auprès de joueurs les hypothèses de
  navigation, de compréhension du score et de classement.

## Risques et réponses

| Risque | Réponse prévue |
| --- | --- |
| Besoins joueurs non validés | Organiser des entretiens et faire tester la maquette |
| Règles de score perçues comme injustes | Valider les règles avec des joueurs avant implémentation |
| Confusion entre base de test et base de développement | Utiliser des noms distincts et vérifier `.env.testing` |
| Portée trop large pour le MVP | Prioriser le catalogue, une partie, le score et le classement |

## Décisions à confirmer

Nombre et type de jeux du MVP, mode solo ou multijoueur, règles de score,
visibilité du classement, données du profil et rôles d'administration.
