# LabDesk — Frontend

[![Frontend CI](https://github.com/equipe-DiegoetAymen-incidents-labo/incidents-labo-frontend/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/equipe-DiegoetAymen-incidents-labo/incidents-labo-frontend/actions/workflows/ci.yml)

## Présentation

LabDesk est une application web de gestion et de suivi des incidents informatiques dans les laboratoires du Cégep Marie-Victorin.

L'interface permet aux étudiants et aux techniciens de consulter les locaux et les postes informatiques, de signaler des incidents et de suivre leur résolution.

Ce projet a été réalisé dans le cadre du cours 420-515 — Maintenance de logiciel.

## Technologies utilisées

- React 19
- JavaScript
- Vite
- React Router
- CSS
- Oxlint
- GitHub Actions
- SonarQube Cloud
- Trivy
- Docker
- Nginx
- Kubernetes et Helm

## Fonctionnalités

- Consultation des locaux et des postes informatiques.
- Consultation de l'état des postes.
- Signalement de nouveaux incidents.
- Consultation des détails d'un incident.
- Filtrage des incidents par local, priorité, statut et période.
- Modification du statut d'un incident.
- Consultation de l'historique des changements de statut.
- Ajout et consultation des commentaires de suivi.
- Export CSV des incidents selon les filtres actifs.

## Identité visuelle

L'interface de départ a été retravaillée afin de créer une identité propre à LabDesk.

Les principales modifications comprennent :

- Un nouveau nom et un nouveau logo.
- Une navigation latérale.
- Une nouvelle présentation des locaux, postes et incidents.
- Des cartes et des badges pour les statuts et les priorités.
- Des messages adaptés aux listes vides.
- Une palette de couleurs centralisée dans les variables CSS.

## Installation et démarrage

### Prérequis

- Git
- Node.js 22
- npm
- Backend LabDesk en cours d'exécution

### Cloner le dépôt

```bash
git clone https://github.com/equipe-DiegoetAymen-incidents-labo/incidents-labo-frontend.git
cd incidents-labo-frontend
```

### Installer les dépendances

```bash
npm ci
```

### Démarrer le frontend

```bash
npm run dev
```

L'application est accessible à l'adresse http://localhost:5173.

Le backend doit également être démarré sur le port 8080.

En développement, le proxy configuré dans `vite.config.js` redirige automatiquement les requêtes `/api` vers le backend.

## Structure du projet

| Fichier ou dossier | Responsabilité |
|---|---|
| `src/api/` | Client HTTP et communication avec le backend |
| `src/pages/` | Pages de l'application |
| `src/components/` | Composants réutilisables |
| `src/App.jsx` | Configuration des routes |
| `src/index.css` | Styles globaux et variables CSS |
| `public/` | Ressources statiques et favicon |
| `vite.config.js` | Configuration de Vite et du proxy |
| `Dockerfile` | Construction de l'image Docker |
| `nginx.conf` | Configuration du serveur web |
| `.dockerignore` | Exclusion des fichiers inutiles lors du build Docker |
| `.github/workflows/` | Pipeline CI/CD |
| `sonar-project.properties` | Configuration de SonarQube Cloud |
| `helm/` | Chart Helm |
| `k8s/` | Manifestes Kubernetes |

## Pages de l'application

| Route | Page | Description |
|---|---|---|
| `/` | Locaux | Consultation des locaux |
| `/locaux/:localId/postes` | Postes | Consultation des postes d'un local |
| `/incidents` | Incidents | Liste, filtrage et export CSV |
| `/incidents/nouveau` | Signalement | Formulaire de création d'un incident |
| `/incidents/:id` | Détail | Informations, statut, historique et commentaires |

## Communication avec le backend

Les appels HTTP sont centralisés dans le fichier `src/api/client.js`.

Le frontend utilise l'API REST du backend avec la fonction `fetch`. Les données affichées proviennent directement de l'API.

L'adresse de base utilisée est `/api`, ce qui permet d'utiliser la même application en développement et en production sans coder en dur l'adresse du backend.

Les messages d'erreur retournés par l'API sont récupérés et affichés dans l'interface.

## Vérification et compilation

### Analyse statique du code

```bash
npm run lint
```

Oxlint permet de détecter les erreurs et certaines mauvaises pratiques dans le code JavaScript et React.

### Compilation pour la production

```bash
npm run build
```

Les fichiers statiques générés sont disponibles dans le dossier `dist/`.

### Prévisualisation de la compilation

```bash
npm run preview
```

### Vérifications fonctionnelles

Les fonctionnalités ont été vérifiées manuellement, notamment le filtrage des incidents, l'ajout de commentaires et l'export CSV.

Le frontend ne dispose pas actuellement d'une suite de tests automatisés.

## CI/CD

Le pipeline GitHub Actions est défini dans `.github/workflows/ci.yml`.

Il est déclenché lors des push sur `main` et `develop`, des Pull Requests vers ces branches, de la publication d'un tag de version ou d'un lancement manuel.

Le pipeline comprend quatre jobs :

| Job | Responsabilité |
|---|---|
| `lint-and-build` | Installation des dépendances, lint, compilation et analyse SonarQube Cloud sur develop |
| `trivy-scan` | Construction et analyse des vulnérabilités de l'image Docker |
| `publish-image` | Construction et publication de l'image sur GHCR |
| `release` | Création automatique d'une release GitHub lors d'un tag de version |

La publication de l'image dépend de la réussite des jobs `lint-and-build` et `trivy-scan`.

### SonarQube Cloud

SonarQube Cloud permet d'analyser la qualité, la maintenabilité et la sécurité du code source.

L'analyse est exécutée lors des push sur la branche `develop`.

Le Quality Gate est configuré pour ne pas bloquer le pipeline. L'analyse du code reste active.

### Trivy

Trivy analyse les vulnérabilités des paquets système et des bibliothèques présents dans l'image Docker.

Le pipeline échoue lorsqu'une vulnérabilité critique disposant d'un correctif est détectée.

### Publication des images

Les images Docker sont publiées sur GitHub Container Registry (GHCR) pour les architectures AMD64 et ARM64.

Les images sont identifiées par différents tags :

- `latest` : dernière image publiée avec ce tag.
- SHA du commit : image associée à un commit précis.
- Tag de version : image associée à une version officielle, par exemple `v1.1.0`.

## Docker

Le Dockerfile utilise une construction multi-étapes :

1. Node.js installe les dépendances et compile l'application React.
2. Nginx récupère les fichiers compilés et les sert sur le port 80.

Cette approche permet de réduire la taille de l'image finale en séparant la compilation de l'exécution.

La configuration Nginx permet également de gérer les routes de React Router lors de l'actualisation d'une page.

### Construire l'image

```bash
docker build -t incidents-labo-frontend .
```

### Exécuter le conteneur

```bash
docker run --rm -p 8081:80 incidents-labo-frontend
```

L'interface est accessible à l'adresse http://localhost:8081.

L'exécution isolée de ce conteneur permet de vérifier l'interface statique. Pour accéder aux données, le routage des requêtes `/api` vers le backend doit être configuré.

### Récupérer l'image publiée

```bash
docker pull ghcr.io/equipe-diegoetaymen-incidents-labo/incidents-labo-frontend:v1.1.0
```

## Déploiement Kubernetes

Les manifestes Kubernetes sont disponibles dans le dossier `k8s/`.

Le chart Helm est disponible dans :

```text
helm/incidents-labo-frontend/
```

En production, l'Ingress assure le routage des requêtes :

| Chemin | Destination |
|---|---|
| `/` | Frontend React servi par Nginx |
| `/api` | Backend Spring Boot |

Le frontend utilise un service Kubernetes de type ClusterIP sur le port 80.

Le déploiement utilise Kubernetes, notamment Azure Kubernetes Service (AKS), et Helm pour la gestion des ressources.

## Gestion des versions

Le projet utilise GitFlow et le versionnage sémantique.

Les principales branches utilisées sont `main`, `develop`, `feature/*`, `fix/*` et `release/*`.

| Version | Description |
|---|---|
| v1.0.0 | CI/CD, conteneurisation et stabilisation |
| v1.1.0 | Nouvelle identité visuelle et nouvelles fonctionnalités |

Les modifications détaillées sont disponibles dans le fichier [CHANGELOG.md](CHANGELOG.md).

## Dépôts du projet

- [Frontend](https://github.com/equipe-DiegoetAymen-incidents-labo/incidents-labo-frontend)
- [Backend](https://github.com/equipe-DiegoetAymen-incidents-labo/incidents-labo-backend)

## Équipe

- Aymen Kermezli
- Diego

Cégep Marie-Victorin — Techniques de l'informatique — Maintenance de logiciel (420-515).