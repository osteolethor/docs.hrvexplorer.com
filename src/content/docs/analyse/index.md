---
title: Analyse
description: Sélectionner une fenêtre, filtrer les artefacts et calculer les métriques VFC.
sidebar:
  label: Vue d’ensemble
  order: 0
---

L'analyse transforme une série d'intervalles R-R bruts en une série **N-N** exploitable, puis calcule les métriques temporelles et fréquentielles. Tout se recalcule à chaque changement de fenêtre, de filtre ou de document.

## Parcours d'analyse

1. [Organisation de l'espace](/analyse/espace-de-travail/) — chronogramme, métriques et deux domaines.
2. [Chronogramme R-R](/analyse/chronogramme/) — série complète, artefacts, inspection.
3. [Marqueurs](/analyse/marqueurs/) — annoter un instant et l'exporter.
4. [Fenêtre d'analyse](/analyse/fenetre-analyse/) — restreindre les calculs à une portion stable.
5. [Correction des artefacts](/analyse/filtrage-artefacts/) — cinq intensités de filtrage.
6. [Métriques temporelles](/analyse/metriques-temporelles/) — Mean RR, Mean HR, SDNN, RMSSD, pNN50.

## Domaine fréquentiel

- [Spectre de Welch](/analyse/spectre-welch/) — densité spectrale et pics LF/HF.
- [Coupures spectrales](/analyse/coupures-spectrales/) — frontières des bandes et préréglages.
- [Plage spectrale](/analyse/plage-spectrale/) — puissance intégrée d'une bande libre.
- [Spectre respiratoire](/analyse/respiration-spectre/) — analyse respiratoire optionnelle.

## Distinguer R-R et N-N

Un intervalle **R-R** est une mesure brute, telle qu'enregistrée. Un intervalle **N-N** est un intervalle normal, conservé après retrait des battements ectopiques et des artefacts. Toutes les métriques publiées doivent être calculées sur la série N-N : c'est ce que fait HRV Explorer, et c'est pourquoi le nombre de battements corrigés est toujours affiché.

:::caution
Une correction trop agressive fabrique un signal artificiellement régulier et surestime la variabilité vagale. Comparez plusieurs intensités avant de retenir un réglage.
:::

:::note
Avec un préréglage de bandes non standard (respiration résonante, par exemple), la puissance HF sort des bornes Task Force 0,15–0,40 Hz : la jauge correspondante s'affiche « Non étalonné ».
:::
