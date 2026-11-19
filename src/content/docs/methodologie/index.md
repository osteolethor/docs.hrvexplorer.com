---
title: Méthodologie
description: Traitement du signal, sources des normes et limites de l'outil.
sidebar:
  label: Vue d’ensemble
  order: 0
---

HRV Explorer revendique des calculs adossés aux consensus publiés, sans score propriétaire ni formule opaque. Cette section documente ce qui est fait, avec quelles références, et ce que l'outil ne prétend pas faire.

## Principes

- Les intervalles R-R bruts sont conservés ; la correction d'artefacts produit une série N-N distincte.
- Chaque métrique est calculée par le moteur partagé, sur la fenêtre active.
- Les normes proviennent d'une table consolidée multi-sources, interpolée vers les tranches d'âge de l'application.
- Aucune donnée de mesure n'est envoyée vers un service tiers.

## Pour aller plus loin

- [Traitement du signal](/methodologie/traitement-du-signal/) — chaîne de calcul, filtrage, spectre et respiration.
- [Normes démographiques](/methodologie/normes-demographiques/) — sources, interpolation et conditions de validité.

## Autres références

- **Task Force ESC/NASPE (1996)** — standards de mesure de la VFC et bornes des bandes spectrales.
- **Laborde et al. (2017)** — recommandations méthodologiques et liste de contrôle des facteurs de confusion.
- **Tarvainen et al. (2014)** — implémentation de référence de l'analyse spectrale.

## Limites assumées

L'outil ne remplace ni un électrocardiogramme, ni l'évaluation d'un professionnel. Il ne fournit pas de conclusion automatique et n'envoie aucune donnée vers un service tiers. Les normes publiées décrivent des populations en bonne condition : elles ne constituent pas des seuils d'alerte.

Un bilan VFC s'interprète en tendance, sur des mesures répétées dans des conditions comparables — pas sur une valeur isolée.
