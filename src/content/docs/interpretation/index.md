---
title: Interprétation
description: Lire les jauges normatives, les cartes de métriques et les facteurs de confusion.
sidebar:
  label: Lire les résultats
  order: 0
---

HRV Explorer présente les résultats sous trois angles complémentaires : les valeurs mesurées, leur position par rapport aux normes démographiques, et le contexte déclaré de la mesure.

- [Jauges normatives](/interpretation/jauges-normatives/) — structure, zones et bornes.
- [Comparaison indisponible](/interpretation/comparaison-indisponible/) — jauges grisées et badge « Non étalonné ».
- [Profil démographique](/interpretation/profil-demographique/) — âge, sexe et cohortes.
- [Facteurs de confusion](/interpretation/facteurs-de-confusion/) — documenter les conditions de mesure.

## Les jauges normatives

Quatre métriques sont comparées à des intervalles de référence : **RMSSD**, **SDNN**, **fréquence cardiaque moyenne** et **puissance HF**. Chaque jauge affiche trois zones — inférieur, normal, supérieur — et la zone normale correspond exactement à l'**intervalle interquartile P25–P75** de la cohorte de référence.

Le repère est calculé pour la tranche d'âge et le sexe renseignés dans le profil démographique ; toute modification du profil recalcule immédiatement les bornes. Aucun percentile individuel n'est affiché : le statut est porté par la couleur de la barre et du curseur.

### Une table consolidée, pas une source unique

Les seuils ne proviennent pas d'une seule étude mais d'une **table consolidée multi-sources** :

| Métrique | Sources | Couverture |
| --- | --- | --- |
| RMSSD | Sammito & Böckelmann (2016) ; Voss et al. (2015) et Dantas et al. (2018) pour 60–74 ans | 20–74 ans, interpolé |
| SDNN | Sammito & Böckelmann (2016) ; Voss et al. (2015) pour 60–74 ans | 20–74 ans, interpolé |
| Puissance HF | Nunan et al. (2010) pour 20–34 ans ; Dantas et al. (2018) pour 35–74 ans | 20–74 ans |
| FC moyenne | Nunan et al. (2010) et Dantas et al. (2018), via `meanRR` | par sexe, sans distinction d'âge |

Deux nuances importantes :

- Les tranches publiées ne coïncident pas avec les sept tranches d'âge de l'application (`18-24` à `75+`). Les percentiles sont **interpolés linéairement** puis **bornés** aux extrémités, sans extrapolation.
- La puissance HF est publiée en `ln(ms²)` et **sans distinction de sexe** : elle est reconvertie par exponentiation et partagée entre les deux sexes. La FC moyenne est dérivée de `meanRR` publié (`FC = 60000 / meanRR`).

### Posture et fenêtre de mesure

Les valeurs de référence sont établies en **position allongée (décubitus)**, sur une fenêtre de **cinq minutes**. La posture ne se règle pas dans l'application : une mesure assise ou debout reste analysable, mais la comparaison aux normes n'est pleinement valide qu'en décubitus.

### Quand la comparaison n'est pas étalonnée

La puissance HF n'est comparable que si elle est calculée sur les bornes standards de la Task Force (0,15–0,40 Hz). Avec un préréglage de bandes différent, la jauge reste affichée mais **grisée**, avec le badge « Non étalonné » : aucune plage de référence n'est revendiquée. Le détail est décrit dans [Comparaison indisponible](/interpretation/comparaison-indisponible/).

## Les cartes de métriques

La ligne temporelle affiche cinq cartes purement textuelles : **Mean RR**, **Mean HR**, **SDNN**, **RMSSD** et **pNN50**. Aucune courbe de distribution ni percentile n'y figure : l'évaluation normative se lit uniquement dans les jauges du bilan et dans l'export.

## Les facteurs de confusion

Cinq cases à cocher, issues des recommandations de Laborde et al. (2017), documentent les conditions de mesure :

1. Repos préalable ≥ 5 min
2. Caféine ou repas < 2 h
3. Alcool < 24 h
4. Tabagisme habituel
5. Entraînement récent < 24 h

Ces cases sont **purement informatives** : elles n'influencent aucun calcul et ne sont pas transmises au moteur d'analyse. Elles sont reportées telles quelles sur le rapport PDF pour documenter le contexte du bilan.

:::note
Un bilan VFC s'interprète en tendance, sur des mesures répétées dans des conditions comparables — pas sur une valeur isolée.
:::
