# Challenge

[![Deploy to GitHub Pages](https://img.shields.io/github/actions/workflow/status/zakrievahmed129-lgtm/challenge/static.yml?branch=main&label=deploy&logo=githubactions&logoColor=white)](https://github.com/zakrievahmed129-lgtm/challenge/actions/workflows/static.yml)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-blue?logo=github)](https://zakrievahmed129-lgtm.github.io/challenge/)
[![Repo](https://img.shields.io/badge/repository-challenge-black?logo=github)](https://github.com/zakrievahmed129-lgtm/challenge)

Projet web statique centre sur un tableau de bord educatif interactif pour le "4eme Challenge - Apprenti Savant".

## Apercu

Ce projet propose une interface moderne avec :

- un tableau de bord de progression par matiere
- une experience gamifiee avec niveaux et XP
- des QCM interactifs
- une interface responsive en HTML, CSS et JavaScript

## Stack

- HTML5
- CSS3
- JavaScript vanilla
- GitHub Pages pour l'hebergement
- GitHub Actions pour le deploiement automatique

## Deploiement automatique

Le site est publie automatiquement sur GitHub Pages a chaque `push` sur la branche `main` grace au workflow :

- `.github/workflows/static.yml`

URL de production :

- [https://zakrievahmed129-lgtm.github.io/challenge/](https://zakrievahmed129-lgtm.github.io/challenge/)

## Structure

```text
.
|-- .github/workflows/static.yml
|-- css/animations.css
|-- index.html
|-- script.js
|-- style.css
|-- README.md
`-- .gitignore
```

## Lancement local

Comme il s'agit d'un site statique, il suffit d'ouvrir `index.html` dans un navigateur.

Pour un meilleur confort en local, tu peux aussi utiliser un serveur simple, par exemple avec VS Code Live Server.

## Repository

- Proprietaire GitHub : `zakrievahmed129-lgtm`
- Nom du depot : `challenge`

## Notes

- Pense a activer GitHub Pages avec la source `GitHub Actions` dans les parametres du depot si ce n'est pas deja fait.
- Le badge de workflow devient actif apres le premier push sur `main`.
