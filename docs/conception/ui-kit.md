# UI Kit — Board Game Hub

## Direction visuelle

Une ambiance de club ludique : fond sombre, surfaces en ardoise, accent corail
pour les actions et accent menthe pour les résultats positifs. Le contraste et
la lisibilité priment sur les effets décoratifs.

## Tokens

| Token | Valeur | Usage |
| --- | --- | --- |
| Fond | `#101820` | Arrière-plan |
| Surface | `#1B2833` | Cartes et navigation |
| Texte principal | `#F5F7F8` | Titres et contenu |
| Texte secondaire | `#B5C2CB` | Aide et métadonnées |
| Accent corail | `#FF765E` | Action principale et liens |
| Accent menthe | `#70D6B3` | Progression positive |
| Bordure | `#344552` | Séparateurs et contours |

## Typographie et grille

- Police système sans dépendance externe : `Inter`, puis `system-ui`, puis
  sans-serif.
- Corps de texte à partir de 16 px; interligne confortable (environ 1,5).
- Échelle d'espacement basée sur 4 px : 4, 8, 12, 16, 24, 32 et 48 px.
- Conteneur centré avec largeur maximale proche de 1120 px et marges fluides.
- Grille de cartes : 3 colonnes sur grand écran, 2 sur tablette, 1 sur mobile.

## Composants

- Navigation avec logo texte et liens « Jeux », « Classement », « Connexion ».
- Bouton primaire corail, bouton secondaire à contour.
- Carte de jeu avec catégorie, titre, description et action.
- Badge de catégorie et ligne de classement avec rang et score.
- États vides et messages d'erreur avec texte explicite, pas uniquement une
  couleur ou une icône.

## Accessibilité

- HTML sémantique, ordre de titres logique et liens descriptifs.
- Contrastes suffisants, focus clavier visible et zones tactiles confortables.
- Texte alternatif pour toute image informative; décorations masquées aux
  lecteurs d'écran.
- Ne jamais distinguer victoire et défaite par la couleur seule.

## Responsive

- Mobile : navigation compacte, une colonne et commandes utilisables au toucher.
- Tablette : grille à deux colonnes.
- Bureau : grille à trois colonnes, contenu centré et espace généreux.
- La maquette HTML applique ces règles avec Tailwind CSS via son CDN de navigateur;
un accès internet est nécessaire pour générer les classes utilitaires.
