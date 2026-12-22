# Procès-verbal de revue du Sprint 0

**Projet :** Board Game Hub — Plateforme de jeux de société  
**Sprint :** 0  
**Porteur / Product Owner :** Ahmed El Morabiti  
**Nature de la revue :** revue des livrables du dépôt; aucune réunion utilisateur
ou validation externe n'est revendiquée.

## Objectif

Poser le cadre produit, préparer le backlog et les artefacts UX, puis initialiser
une application Laravel vérifiable avant le développement métier.

## Livrables présentés

- Note de cadrage, stack technique et vision produit.
- Backlog produit initial, ordonné par valeur.
- Carte d'empathie, personas, parcours et UI Kit.
- Maquette HTML responsive et autonome.
- Application Laravel 13, configuration de développement et de test MySQL,
  route `/hello`, vue Blade et test PHPUnit.

## Vérification et décision

La maquette et les documents constituent les livrables du Sprint 0; les
personas, la demande produit et les règles de score sont identifiés comme
hypothèses à valider. La route `/hello` et son test sont vérifiés par
`php artisan test`. Les paramètres de connexion MySQL sont renseignés dans les
fichiers d'environnement, mais une authentification réelle devra être validée
avec les identifiants locaux avant migration ou tests métier.

**Décision :** livrables de Sprint 0 acceptés comme socle de cadrage et de
prototypage. Les développements fonctionnels commencent après validation des
règles métier et des retours de joueurs.

## Points à suivre

1. Faire relire le périmètre et le backlog par le Product Owner.
2. Organiser des entretiens courts avec des joueurs et tester la maquette.
3. Confirmer le nombre de jeux du MVP, l'accès sans compte et les règles de
   score/classement.
4. Vérifier les deux connexions MySQL sur l'environnement de développement.
