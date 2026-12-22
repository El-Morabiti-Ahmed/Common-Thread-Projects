# Rétrospective du Sprint 0

**Projet :** Board Game Hub — Plateforme de jeux de société

## Bilan

Le périmètre Sprint 0 est défini et le dépôt contient des livrables produit,
UX et un premier socle Laravel. La maquette traduit les concepts de jeux,
catégories et classement en une page responsive; le point d'entrée `/hello`
permet de vérifier l'installation sans dépendance à la base.

## Ce qui a bien fonctionné

- Le modèle métier existant (`player`, `game`, `game_category`,
  `game_session`) a servi de référence concrète au backlog.
- La séparation prévue entre base de développement et base de test est
  documentée.
- Le test de la route reste isolé de la persistance, ce qui facilite la
  validation du socle.

## Difficultés et limites

- Les besoins utilisateurs et les règles de score ne sont pas encore confirmés
  par des entretiens.
- Le serveur MySQL est joignable, mais les identifiants locaux `root` sans
  mot de passe sont refusés; la connexion réelle n'est donc pas validée.
- Les données de la maquette et les personas sont fictifs / hypothétiques.

## Actions d'amélioration

| Action | Responsable | Échéance |
| --- | --- | --- |
| Obtenir ou configurer des identifiants MySQL locaux, créer les deux bases et tester une migration | Ahmed El Morabiti | Début du Sprint 1 |
| Réaliser au moins trois entretiens exploratoires avec des joueurs | Product Owner | Sprint 1 |
| Faire tester le catalogue et le parcours sur mobile; relever les obstacles | Product Owner | Sprint 1 |
| Valider les règles de points et le comportement des égalités / abandons | Product Owner et joueurs | Avant PB-05 |

## Engagement pour le prochain sprint

Prioriser un premier parcours utilisateur testable, préciser les critères
d'acceptation à partir des retours terrain et exécuter les migrations Laravel
sur les bases de développement et de test séparées.
