---
title: Traitement du signal
description: De la série R-R brute aux métriques temporelles et spectrales.
sidebar:
  order: 2
---

HRV Explorer ne produit pas de score propriétaire : chaque étape de calcul suit une méthode publiée.

## Chaîne de traitement

1. Acquisition ou import des intervalles R-R.
2. Détection et correction des artefacts à seuils adaptatifs, en cinq intensités, pour obtenir la série N-N.
3. Calcul des métriques temporelles sur la fenêtre sélectionnée.
4. Estimation spectrale par la méthode de Welch.
5. Comparaison aux normes démographiques issues d'une table consolidée.

## Correction des artefacts

Cinq intensités manuelles sont proposées : Aucun, Faible, Moyen, Fort, Très fort. Le niveau choisit le seuil de correction appliqué aux battements aberrants ; il ne modifie pas la tendance physiologique.

Le niveau « automatique » inspiré de Lipponen & Tarvainen (2019) n'est **pas exposé** : seules les intensités manuelles sont proposées, afin de ne pas présenter comme conforme un algorithme qui ne l'est pas.

## Analyse spectrale

- Méthode de Welch, fenêtrage de Hamming.
- Ré-échantillonnage cubique à 4 Hz.
- Spectre tracé de 0 à 0,50 Hz.
- Pics LF et HF marqués automatiquement.
- Bandes par défaut : VLF 0,00–0,04, LF 0,04–0,15, HF 0,15–0,40, VHF 0,40–0,50 Hz.

Les coupures de bandes sont ajustables et des préréglages standardisés sont proposés. La puissance intégrée d'une plage libre utilise la même grille spectrale que les puissances de bande, avec interpolation aux bornes.

## Respiration

Lorsqu'une Polar H10 fournit les données brutes, la respiration est estimée par l'accéléromètre, avec repli sur la modulation d'amplitude de l'onde R. Le spectre respiratoire est ensuite mis en regard de la bande LF.

:::note
Un enregistrement de moins de quatre minutes donne une résolution spectrale réduite : l'interface le signale, et la distinction LF/VLF devient moins fiable.
:::
