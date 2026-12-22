---
marp: true
theme: default
size: 16:9
paginate: true
style: |
  section {
    font-family: "Aptos", "Segoe UI", sans-serif;
    background: #101820;
    color: #f5f7f8;
    padding: 42px 58px;
    font-size: 22px;
  }
  h1, h2, h3 {
    color: #f5f7f8;
  }
  h1 {
    font-size: 2.25em;
    letter-spacing: -0.04em;
    margin-bottom: 0.35em;
  }
  h2 {
    color: #70d6b3;
    font-size: 1.55em;
    margin: 0 0 0.65em;
  }
  h3 {
    color: #ff927e;
    font-size: 1.05em;
    margin: 0.25em 0;
  }
  p, li {
    line-height: 1.4;
  }
  ul, ol {
    margin-top: 0.35em;
  }
  strong {
    color: #ffb39f;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.78em;
  }
  section table th, section table td {
    background-color: #1b2833;
    color: #f5f7f8;
    border: 1px solid #344552;
    padding: 0.48em 0.62em;
    vertical-align: top;
  }
  section table th {
    background-color: #2c3b46;
    color: #70d6b3;
    text-align: left;
  }
  blockquote {
    border-left: 5px solid #ff765e;
    color: #f5f7f8;
    margin-left: 0;
    padding-left: 1em;
  }
  section.title-slide, section.closing-slide {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: radial-gradient(ellipse at 80% 12%, #35444e, transparent 42%), #101820;
  }
  section.title-slide h1 {
    font-size: 3.2em;
    margin: 0.1em 0;
  }
  section.title-slide h2 {
    color: #b5c2cb;
    font-weight: 400;
  }
  section.title-slide .mark {
    color: #70d6b3;
    font-size: 2.3em;
    letter-spacing: 0.25em;
    margin: 0.35em 0;
  }
  section.title-slide .kicker, section.closing-slide .kicker {
    color: #70d6b3;
    font-size: 0.8em;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  section.title-slide .author {
    color: #b5c2cb;
    font-size: 1em;
    margin-top: 1.2em;
  }
  section.closing-slide h1 {
    font-size: 3em;
  }
  section.closing-slide p {
    color: #b5c2cb;
  }
  section.compact {
    font-size: 19px;
  }
  .muted {
    color: #b5c2cb;
  }
  .accent {
    color: #70d6b3;
  }
  .callout {
    background: #1b2833;
    border: 1px solid #344552;
    border-left: 5px solid #ff765e;
    border-radius: 10px;
    padding: 0.7em 1em;
  }
  .small {
    color: #b5c2cb;
    font-size: 0.76em;
  }
---

<!-- _class: title-slide -->

<div class="kicker">Projet fil rouge · Sprint 0</div>

# Board Game Hub

## Plateforme de jeux de société

<div class="mark">🎲 · 🧩 · ♟️</div>

<div class="author">Ahmed El Morabiti</div>

---

## Remerciements

Je remercie l'équipe pédagogique pour le cadre du projet et les personnes qui
contribueront aux prochains tests utilisateurs.

> Les entretiens terrain restent à mener : les personas, besoins et règles
> présentés ici sont des hypothèses de cadrage, pas des résultats d'enquête.

---

## Plan de la présentation

1. Le besoin et la vision de Board Game Hub
2. Les utilisateurs, leurs attentes et le parcours proposé
3. Les méthodes de conception et le backlog
4. Le modèle métier et les choix techniques envisagés
5. Les livrables du Sprint 0 et les prochaines étapes

---

## Introduction — la vision produit

**Board Game Hub** rassemble dans une même plateforme :

- un catalogue de jeux consultable par catégorie ;
- un parcours simple pour démarrer une partie ;
- un historique des résultats et une progression lisible ;
- un classement fondé sur des règles compréhensibles.

<div class="callout">
  <strong>Promesse :</strong> choisir un jeu, jouer, voir son résultat et retrouver sa progression sans parcours compliqué.
</div>

---

## Contexte du projet

| Aujourd'hui — problème supposé | Réponse proposée |
| --- | --- |
| Le joueur ne sait pas rapidement quel jeu choisir | Catalogue clair et filtres par catégorie |
| Les règles ou l'accès au jeu sont difficiles à trouver | Fiche de jeu avec règles et action de démarrage |
| Les résultats sont difficiles à retrouver ou comparer | Historique, score et classement |
| L'expérience peut être peu pratique sur mobile | Maquette responsive, commandes et textes lisibles |

<div class="small">Ces difficultés constituent des hypothèses à confirmer auprès de joueurs.</div>

---

## Méthode de travail

Le Sprint 0 combine trois angles complémentaires :

- **Design Thinking** pour partir des besoins et rendre les hypothèses visibles.
- **Scrum** pour ordonner le travail par valeur et livrer par incréments.
- **2TUP** comme lecture des branches fonctionnelle et technique avant leur
  convergence vers un MVP.

<div class="callout">
  Le Sprint 0 cadre et prototype le produit ; il ne prétend pas livrer les
  fonctionnalités métier finales.
</div>

---

## Design Thinking — comprendre avant de construire

| Étape | Application à Board Game Hub |
| --- | --- |
| Empathie | Carte d'empathie et trois personas provisoires |
| Définition | Réduire les obstacles entre découverte, partie et progression |
| Idéation | Catalogue, filtres, fiche de règles, historique et classement |
| Prototype | Maquette HTML responsive de la page d'accueil |
| Test | À conduire avec des joueurs au prochain sprint |

---

## Carte d'empathie — le joueur

| Il dit | Il pense |
| --- | --- |
| « Je veux jouer rapidement. » | « Le classement doit être compréhensible et juste. » |
| « Je ne comprends pas toujours mon score. » | « Je veux trouver un jeu qui me convient. » |

| Il fait | Il ressent |
| --- | --- |
| Parcourt des catégories et compare des jeux sur mobile ou ordinateur | Envie de défi ; frustration si les règles ou les résultats manquent |

<div class="small">Synthèse d'hypothèses à valider par entretiens et tests.</div>

---

## Personas provisoires

| Persona | Objectif | Besoin produit |
| --- | --- | --- |
| **Lina**, joueuse occasionnelle | Commencer une partie rapidement, souvent sur téléphone | Catégories visibles, règles courtes et parcours simple |
| **Yassine**, joueur compétitif | Suivre ses performances et comprendre son rang | Historique fiable et score transparent |
| **Salma**, administratrice | Maintenir le catalogue et les catégories | Gestion claire des jeux actifs et des informations |

<div class="small">Ces profils sont des archétypes de travail, pas des personnes interrogées.</div>

---

## Définition du problème

> Comment permettre aux joueurs occasionnels comme aux joueurs réguliers de
> découvrir rapidement un jeu, de terminer une partie et de comprendre leur
> progression, sur ordinateur comme sur mobile ?

### Critères de réussite proposés

- Le joueur trouve un jeu et ses règles sans chercher longtemps.
- Le résultat d'une partie est compréhensible et conservable.
- Les points et le rang suivent des règles explicites.
- Les principaux parcours restent lisibles sur petit écran.

---

## Idéation — du besoin au MVP

**Parcours central proposé**

`Catalogue → Catégorie → Fiche et règles → Partie → Résultat → Profil / classement`

**Fonctionnalités prioritaires**

1. Consulter et filtrer le catalogue.
2. Créer un compte et accéder à un premier jeu.
3. Enregistrer le résultat côté serveur.
4. Consulter son score, son rang et son historique.

Les fonctions multijoueur, sociales et mobiles natives restent hors du MVP initial.

---

## Scrum — organiser le travail

- **Product Owner / porteur :** Ahmed El Morabiti.
- **Product Backlog :** éléments ordonnés par valeur, avec critères
  d'acceptation et estimations relatives.
- **Sprint 0 :** cadrage, vision, UX, maquette et définition du socle cible.
- **Prochains sprints :** incréments testables et retours réguliers.

### Exemples d'éléments prioritaires

| Priorité | Élément |
| --- | --- |
| Must | Catalogue, filtres et premier jeu jouable |
| Must | Enregistrement d'un résultat et mise à jour des points |
| Must | Profil, score et rang compréhensibles |
| Should | Classement général et administration du catalogue |

---

## 2TUP — convergence fonctionnelle et technique

| Branche fonctionnelle | Convergence vers le MVP | Branche technique |
| --- | --- | --- |
| Personas et besoins joueurs | Un parcours validable et priorisé | Architecture MVC cible |
| Cas d'utilisation et user flow | Critères d'acceptation | Modèle relationnel cible |
| Catalogue, partie, score | Incréments Scrum | Tests et règles métier côté serveur |

<div class="small">Le 2TUP sert ici de cadre de conception ; la réalisation reste à planifier dans les prochains sprints.</div>

---

## Branche fonctionnelle — cas d'utilisation

| Acteur | Actions principales |
| --- | --- |
| **Visiteur** | Découvrir le catalogue, filtrer les catégories, lire les règles |
| **Joueur** | Créer un compte, jouer, consulter son historique, son score et son rang |
| **Administrateur** | Gérer les jeux, leurs informations et les catégories |

**Règle de confiance :** le serveur valide le résultat et calcule les points ;
le navigateur ne décide pas du score.

---

## User flow — parcours principal

1. **Accueil :** le joueur parcourt le catalogue.
2. **Découverte :** il filtre par catégorie puis ouvre la fiche d'un jeu.
3. **Accès :** si nécessaire, il se connecte puis revient au jeu choisi.
4. **Partie :** il démarre et joue.
5. **Résultat :** le résultat est vérifié et enregistré.
6. **Progression :** son score et son rang sont mis à jour.
7. **Retour :** il consulte son profil ou le classement, puis choisit un autre jeu.

**États à prévoir :** catalogue vide, erreur de validation, partie interrompue,
résultat nul et échec d'enregistrement.

---

## Modèle métier conceptuel

| Entité | Informations principales |
| --- | --- |
| `Player` | Identifiant, pseudo, e-mail, points et rang |
| `GameCategory` | Identifiant, nom et description |
| `Game` | Identifiant, nom, description et catégorie |
| `GameSession` | Joueur, jeu, résultat, variation de points et date |

### Relations proposées

- Une catégorie regroupe plusieurs jeux ; un jeu peut être sans catégorie.
- Un joueur possède plusieurs résultats de parties.
- Un jeu apparaît dans plusieurs résultats de parties.

<div class="small">Modèle de cadrage, à confirmer et à traduire en migrations lors de la réalisation.</div>

---

## Règles de score — hypothèse à valider

- Victoire : **+2 points**.
- Défaite : **−1 point**.
- Le score ne descend pas sous zéro.
- Le rang dépend du total de points.

Avant de figer ces règles, il faut décider du traitement des égalités,
abandons, parties interrompues et éventuels matchs nuls.

---

## Stack technologique cible

| Couche | Choix envisagé | Rôle |
| --- | --- | --- |
| Serveur | PHP 8.3+ · Laravel 13 | Routage, logique métier et architecture MVC |
| Interface | Blade · HTML · Tailwind CSS | Pages sémantiques et responsive |
| Données | MySQL 8+ · InnoDB · `utf8mb4` | Joueurs, jeux, catégories et parties |
| Qualité | Composer · PHPUnit | Dépendances et tests automatisés |
| Travail d'équipe | Git | Historique et collaboration |

<div class="small">Choix de cadrage ; la maquette HTML charge Tailwind CSS via CDN. Cette diapositive ne prétend pas qu'une application complète est réalisée.</div>

---

## Architecture cible

`Navigateur responsive`
→ `Routes HTTP`
→ `Contrôleurs Laravel`
→ `Services métier : résultat et score`
→ `Modèles Eloquent`
→ `MySQL`

**Principes :**

- Le contrôleur orchestre la requête ; les règles de score sont centralisées.
- L'enregistrement d'une partie et la mise à jour du score sont atomiques.
- Les migrations décrivent le schéma ; les tests protègent les règles métier.

---

## Maquette et UI Kit

La maquette responsive présente :

- une navigation vers les jeux, le classement et la connexion ;
- une accroche avec un accès au catalogue ;
- des cartes de jeux avec catégorie et description ;
- un classement illustratif avec données fictives.

**Direction visuelle :** fond ardoise, accent corail pour les actions,
accent menthe pour la progression, typographie système et focus clavier visible.

<div class="small">La maquette utilise Tailwind CSS Browser CDN et nécessite une connexion Internet.</div>

---

## Réalisations du Sprint 0

### Livré

- Cadrage, vision produit et backlog initial.
- Carte d'empathie, personas et parcours utilisateur.
- UI Kit et maquette HTML responsive.
- Proposition de stack, d'architecture et de modèle métier.

### Pas encore livré

- Authentification et administration fonctionnelles.
- Jeux réellement jouables et résultats persistés.
- Calcul effectif des scores et classement connecté à la base.

---

## Risques, validation et prochaines étapes

| Risque / question | Prochaine action |
| --- | --- |
| Besoins joueurs non confirmés | Mener des entretiens et tester la maquette |
| Règles de score discutables | Valider les cas limites avec les joueurs |
| MVP trop large | Choisir un premier jeu et un parcours complet |
| Classement peu motivant | Tester la compréhension du rang et des points |

**Mesures à instrumenter :** passage catalogue → jeu, taux de parties terminées,
retour des joueurs à sept jours et compréhension du score.

---

## Conclusion

Board Game Hub vise à réunir **découverte, partie et progression** dans une
expérience de jeux de société simple et responsive.

Le Sprint 0 transforme cette vision en cadrage, parcours, backlog et maquette.
La prochaine étape est de confronter ces hypothèses aux joueurs, puis de livrer
un premier jeu jouable de bout en bout.

---

<!-- _class: closing-slide -->

<div class="kicker">Board Game Hub · Projet fil rouge</div>

# Merci !

## Questions et échanges

<div class="mark">🎲 · 🧩 · ♟️</div>

