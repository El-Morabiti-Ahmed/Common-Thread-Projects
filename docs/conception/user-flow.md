# User flow — Découvrir, jouer et progresser

## Parcours principal

```mermaid
flowchart TD
    A[Accueil / catalogue] --> B{Choisir une catégorie ?}
    B -->|Oui| C[Catalogue filtré]
    B -->|Non| D[Catalogue complet]
    C --> E[Fiche du jeu et règles]
    D --> E
    E --> F{Session ouverte ?}
    F -->|Non| G[Connexion ou inscription]
    G --> H[Retour à la fiche du jeu]
    F -->|Oui| I[Démarrer une partie]
    H --> I
    I --> J[Jouer]
    J --> K[Résultat calculé côté serveur]
    K --> L[Score et rang mis à jour]
    L --> M[Historique ou classement]
    M --> A
```

## États et règles UX

- Le catalogue indique les jeux actifs et propose un état explicite lorsqu'une
  catégorie ne contient aucun jeu.
- La fiche affiche les règles et les prérequis avant le démarrage.
- Une connexion nécessaire conserve le jeu demandé pour revenir au bon endroit.
- Une seule partie terminée produit un résultat enregistré; le serveur décide
  des points attribués.
- En cas d'échec d'enregistrement, le joueur reçoit un message et peut réessayer
  sans créer de doublon.

## Parcours alternatifs à concevoir

- Erreur de connexion ou formulaire invalide.
- Jeu désactivé entre la consultation et le démarrage.
- Résultat nul, abandon ou interruption réseau.
- Joueur sans historique et classement vide.

Les modalités de score, de reprise après erreur et de jeu sans compte restent à
valider avant le développement du parcours métier.
