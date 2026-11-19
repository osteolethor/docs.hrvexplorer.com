---
title: Format d'un fichier R-R
description: Structure du fichier texte lu et écrit par HRV Explorer.
sidebar:
  order: 7
---

HRV Explorer lit et écrit un format texte simple, lisible par d'autres outils.

## Lignes de données

Un intervalle R-R en **millisecondes**, un par ligne :

```
842
851
838
```

- Les valeurs sont lues comme des nombres entiers ou décimaux.
- Les valeurs inférieures ou égales à zéro sont ignorées.
- Les lignes non numériques sont ignorées.

## Lignes d'en-tête

Les lignes commençant par `#` portent des métadonnées, au format `# Clé: Valeur` :

| Clé | Contenu |
| --- | --- |
| `# Date` | Date de l'enregistrement (ISO 8601) |
| `# Device` | Ceinture utilisée |
| `# DemographicAgeBracket`, `# DemographicAge`, `# DemographicSex` | Profil démographique |
| `# ConfoundingPriorRest`, `# ConfoundingCaffeineOrMeal`, `# ConfoundingAlcohol`, `# ConfoundingSmoking`, `# ConfoundingRecentTraining` | Facteurs de confusion |
| `# Respiration*` | Métriques et courbes du spectre respiratoire |
| `# Marker:` | Marqueur posé sur le chronogramme (`temps;;libellé`) |

Les lignes d'en-tête sont **ignorées à la lecture des intervalles** mais relues pour restaurer le profil, les facteurs de confusion, la respiration et les marqueurs.

## Écriture

Lors d'un enregistrement, les intervalles sont arrondis à l'entier le plus proche avant écriture. Si le profil ou les facteurs de confusion changent après coup, l'en-tête du fichier est réécrit sur le disque ; la date et l'appareil d'origine sont préservés.

Les fichiers **importés** ne sont jamais réécrits.

:::tip
Un fichier d'un autre logiciel peut être importé tel quel s'il contient un intervalle par ligne. Ajoutez un `#` devant les éventuelles lignes de commentaire exotiques pour garantir une lecture propre.
:::
