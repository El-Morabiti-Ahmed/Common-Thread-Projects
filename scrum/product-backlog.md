# Product Backlog — Board Game Hub

Backlog initial ordonné par valeur; les estimations sont en points relatifs
(Fibonacci) et devront être affinées après les premiers retours utilisateurs.
Les critères décrivent le résultat attendu, pas la solution technique.

| ID | Priorité | Élément de backlog | Critères d'acceptation | Estimation |
| --- | --- | --- | --- | ---: |
| PB-01 | Must | Découvrir le catalogue de jeux | Les jeux actifs sont listés avec nom, description et catégorie; un état vide est compréhensible | 5 |
| PB-02 | Must | Filtrer les jeux par catégorie | Le joueur peut sélectionner une catégorie et ne voit que les jeux correspondants | 3 |
| PB-03 | Must | Créer un compte et se connecter | Un joueur peut s'inscrire, se connecter et recevoir des erreurs de validation compréhensibles | 5 |
| PB-04 | Must | Jouer à un premier jeu | Un joueur connecté peut démarrer, terminer et rejouer une partie sur mobile et ordinateur | 8 |
| PB-05 | Must | Enregistrer le résultat d'une partie | Le serveur vérifie le résultat et conserve joueur, jeu, issue et date dans une transaction | 5 |
| PB-06 | Must | Consulter son score et son rang | Le profil expose le total, le rang et les dernières parties; les règles sont expliquées | 5 |
| PB-07 | Should | Comparer les joueurs au classement | Le tableau est trié par score et reste lisible sur petit écran | 3 |
| PB-08 | Should | Administrer jeux et catégories | Un administrateur peut créer, modifier et désactiver jeux et catégories | 8 |
| PB-09 | Could | Consulter les règles et l'aide | Les règles de chaque jeu et les règles de score sont accessibles avant de jouer | 2 |
| PB-10 | Could | Améliorer l'accessibilité et la localisation | Les parcours principaux sont navigables au clavier et les textes sont disponibles en français | 5 |

## Sprint 0 — éléments terminés

- Cadrer la vision, les utilisateurs, le périmètre et les risques.
- Définir la stack, initialiser Laravel et séparer les configurations de bases.
- Produire empathie, personas, parcours, UI Kit et maquette responsive.
- Exposer `/hello` et vérifier le socle par un test PHPUnit.

## Définition de prêt

Un élément peut entrer en sprint lorsque sa valeur est comprise, ses critères
d'acceptation sont vérifiables, ses dépendances sont connues et les règles métier
nécessaires ont été validées ou explicitement notées comme hypothèses.
