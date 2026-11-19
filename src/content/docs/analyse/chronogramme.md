---
title: Chronogramme R-R
description: Lire la série complète, repérer les artefacts et inspecter un battement.
sidebar:
  order: 2
---

Le chronogramme affiche la série complète de l'enregistrement ou du fichier importé.

## Lecture du graphique

- **Axe horizontal** : temps cumulé de la session, en secondes ou au format `MM:SS` selon l'échelle.
- **Axe vertical** : durée de l'intervalle R-R en millisecondes.
- Les battements successifs sont reliés par une ligne continue.

## Battements anormaux

Les battements identifiés comme artefacts ou corrigés par le filtre portent une couleur distincte. Ils restent visibles : la correction ne masque pas l'endroit où le signal a décroché.

## Inspection au survol

Survolez le tracé pour lire les coordonnées précises d'un battement : temps cumulé et intervalle en millisecondes.

## Fenêtre d'analyse

Lorsqu'une [fenêtre d'analyse](/analyse/fenetre-analyse/) est active, les battements situés hors fenêtre passent en gris atténué ; la zone sélectionnée conserve ses couleurs. Le contexte reste lisible sans concurrencer la zone analysée.

:::note
Le chronogramme du mode direct est différent : il s'agit d'une fenêtre glissante de 45 secondes, décrite dans [Moniteur temps réel](/acquisition/moniteur-temps-reel/).
:::
