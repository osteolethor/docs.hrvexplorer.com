---
title: Moniteur temps réel
description: Suivre les intervalles R-R et le rythme cardiaque instantané pendant l'acquisition.
sidebar:
  order: 4
---

Le moniteur direct affiche les intervalles R-R transmis par la ceinture sur une fenêtre glissante de **45 secondes**, avec le rythme cardiaque instantané.

## Le chronogramme glissant

- Chaque battement est un point, relié en ligne brisée.
- L'axe horizontal n'affiche pas d'horodatage : la fenêtre conserve en continu les 45 dernières secondes.
- L'axe vertical s'ajuste automatiquement aux valeurs observées, avec une marge de respiration de 20 % (minimum 15 ms). Sans données, il se cale sur 600–900 ms.

## Le badge BPM

En haut à droite du graphique, la valeur instantanée est calculée à chaque battement : `60 000 / dernier intervalle`. L'icône ECG pulse au rythme observé. Sans battement reçu, le badge affiche « — bpm ».

## Pendant l'attente

Tant qu'aucun intervalle n'est reçu, un message « En attente de données… » s'affiche au centre du graphique.

:::note
Le moniteur direct ne calcule pas de métriques : il montre le flux. L'analyse commence lorsqu'une session est enregistrée ou qu'un fichier est sélectionné — voir [Direct et analyse](/acquisition/direct-et-analyse/).
:::
