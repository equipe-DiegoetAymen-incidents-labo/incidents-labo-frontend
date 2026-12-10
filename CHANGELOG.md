# Changelog

Toutes les modifications notables de ce projet sont décrites dans ce fichier.

Le format s'inspire de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit le [versionnage sémantique](https://semver.org/lang/fr/).

## [1.0.0] - 2026-12-10

Première version livrable du frontend : l'application React est vérifiée par une CI, conteneurisée et publiée automatiquement.

### Corrigé

- Le message d'erreur renvoyé par l'API (champ `erreur`) s'affiche dans l'interface au lieu de « Erreur 400 » (#4).

### Ajouté

- Pipeline d'intégration continue avec GitHub Actions : vérification du code (lint) et compilation (#1).
- `Dockerfile` en deux étapes (Node pour compiler, nginx pour servir) et configuration nginx pour l'application monopage (#2).
- Publication de l'image sur GitHub Container Registry en amd64 et arm64, et création automatique d'une Release GitHub lors d'un tag `vX.Y.Z` (#5).
- Analyse de la qualité du code avec SonarQube Cloud et analyse des vulnérabilités de l'image avec Trivy (#3).
- Manifestes Kubernetes et chart Helm du frontend, avec un Ingress (#14).

[1.0.0]: https://github.com/equipe-DiegoetAymen-incidents-labo/incidents-labo-frontend/releases/tag/v1.0.0
