---
title: Fenêtre d'analyse
description: Restreindre les calculs à une portion stable du chronogramme.
sidebar:
  order: 4
---

Par défaut, l'analyse porte sur la série complète. Glisser sur le chronogramme dessine une **fenêtre temporelle** : tous les calculs — temporel, spectral, normatif, contrôle qualité — sont alors recalculés sur la sous-série couverte.

## Dessiner une fenêtre

1. Cliquez dans la zone de tracé et faites glisser horizontalement.
2. Pendant le geste, un badge centré affiche la **durée** sélectionnée, les bornes `mm:ss – mm:ss` et le nombre de battements.
3. Au relâchement, la fenêtre est appliquée : teinte pleine hauteur et deux bords verticaux.

Une sélection couvrant moins de deux battements est ignorée : elle ne détruit pas une fenêtre déjà posée.

## Réajuster les bords

Approchez le curseur d'un bord (moins de 10 px) : il devient un curseur de redimensionnement. Le glissement déplace ce bord, l'autre reste fixe.

## Revenir à la série complète

- Double-clic sur le chronogramme ;
- bouton **Reset** dans la ligne de statut au-dessus du graphique.

La ligne de statut rappelle la plage, le nombre de battements et la durée de la fenêtre active.

## Ce qui se recalcule

Les cinq cartes temporelles, le spectre, les jauges normatives et le contrôle qualité suivent la fenêtre. Le chronogramme, lui, conserve la série complète en contexte atténué.

:::tip
Pour un bilan comparable aux normes, visez une fenêtre de **cinq minutes** dans une portion stable, sans artefact majeur ni transition posturale.
:::
