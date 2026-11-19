---
title: Profil démographique
description: Renseigner l'âge et le sexe pour caler les normes de référence.
sidebar:
  order: 3
---

Le panneau Profil démographique, dans la colonne droite du bilan, détermine la cohorte à laquelle la mesure est comparée.

## Réglages

- **Âge** : sept tranches — `18-24`, `25-34`, `35-44`, `45-54`, `55-64`, `65-74`, `75+`.
- **Sexe** : Féminin ou Masculin.

Toute modification réactualise immédiatement les bornes et les statuts des quatre jauges.

## Choix des cohortes

Les tranches publiées ne coïncident pas avec celles de l'application : les percentiles sont interpolés entre les tranches sources, puis bornés aux extrémités, sans extrapolation. Le détail des sources figure dans [Interprétation](/interpretation/#une-table-consolidée-pas-une-source-unique).

## Enregistrement

Le profil est écrit dans l'en-tête du fichier R-R lors de l'enregistrement et relu à l'import. Un document importé sans en-tête démographique utilise le profil courant de l'application.

:::caution
Le profil ne change pas la mesure : il change la référence. Une erreur d'âge ou de sexe ne fausse pas les métriques, mais déplace les bornes des jauges.
:::

:::note
L'application n'expose aucun éditeur de seuils personnalisés : les bornes proviennent exclusivement de la table consolidée.
:::
