# Stack technique — Sprint 0

## Choix retenus

| Couche | Technologie | Motif |
| --- | --- | --- |
| Serveur | PHP 8.3+ et Laravel 13 | MVC, routage, validation, migrations et conventions solides |
| Rendu initial | Blade, HTML sémantique et CSS responsive | Pages accessibles sans dépendance front supplémentaire |
| Base relationnelle | MySQL 8+, moteur InnoDB, `utf8mb4` | Cohérent avec le modèle joueur/jeu/partie déjà défini |
| Dépendances PHP | Composer 2 | Installation reproductible via `composer.lock` |
| Tests | PHPUnit via `php artisan test` | Tests unitaires et fonctionnels intégrés à Laravel |
| Versionnement | Git | Historique des livrables et travail incrémental |

La maquette Sprint 0 est un HTML statique qui utilise Tailwind CSS Browser CDN
pour ses classes utilitaires. Aucun framework JavaScript applicatif ni kit de
composants tiers n'est requis à ce stade.

## Architecture cible

Laravel suit une architecture MVC : routes HTTP, contrôleurs, vues Blade et
modèles Eloquent. Les schémas seront créés par migrations. Le domaine pressenti
comprend `Player`, `Game`, `GameCategory` et `GameSession`; le classement est
calculé à partir des scores selon des règles validées par le Product Owner.

## Environnements

- Développement : base `boardgame_hub`.
- Tests : base séparée `boardgame_hub_test`, configurée dans `.env.testing`.
- Les identifiants restent locaux et ne sont pas publiés. Les fichiers
  d'exemple contiennent des valeurs de développement à adapter.
- Les tests qui n'utilisent pas la persistance, comme celui de `/hello`, ne
  nécessitent pas de connexion MySQL. Les tests métier et migrations, eux,
  exigeront un serveur accessible et des identifiants valides.

## Qualité et exécution

```powershell
cd src
composer install
php artisan test
php artisan serve
```

Chaque fonctionnalité métier devra être couverte par des tests ciblés; les
migrations devront être exécutées sur des bases distinctes avant la revue.
