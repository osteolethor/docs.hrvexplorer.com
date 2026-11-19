---
title: Espace d'analyse
description: Comprendre la disposition du chronogramme, des métriques et des deux domaines d'analyse.
sidebar:
  order: 1
---

L'espace d'analyse s'organise en deux étages.

## Étage supérieur

Le **chronogramme R-R** occupe toute la largeur. Juste en dessous, la ligne des **cinq métriques temporelles** apparaît dès qu'une session est chargée.

## Étage inférieur

Une colonne d'onglets verticaux, à gauche, sépare deux domaines :

| Onglet | Contenu |
| --- | --- |
| **Domaine temporel** | Bilan normatif : jauges à trois zones et profil démographique |
| **Domaine fréquentiel** | Spectre de Welch, coupures de bandes, cartes de puissance |

L'onglet actif est mis en évidence ; le domaine temporel est sélectionné par défaut.

## États d'attente

- **Aucune session** : la zone affiche une invitation à démarrer une acquisition.
- **Enregistrement en cours** : un message indique que l'acquisition est en cours et que le bilan sera calculé à la fin de la session.

## Repères visuels

- Titre du graphique : « Chronogramme des Intervalles R-R ».
- Axe horizontal : temps cumulé ; axe vertical : intervalle R-R en millisecondes.
- Légende : « Rythme normal / corrigé » et « Points & tracé filtrés (atténués) ».
- Spectre : unité `ms²/Hz`, repères « PEAK » sur les pics LF et HF, descriptions des bandes.

:::note
Sans session chargée, les onglets sont désactivés : aucune métrique n'est calculée à partir du simple flux temps réel.
:::
