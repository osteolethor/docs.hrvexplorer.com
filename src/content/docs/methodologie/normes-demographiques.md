---
title: Normes démographiques
description: Origine des seuils, interpolation et conditions de validité.
sidebar:
  order: 3
---

Les jauges normatives ne reposent pas sur une étude unique. La table de référence consolide plusieurs publications.

## Sources

- **Sammito & Böckelmann (2016)** — valeurs de référence RMSSD et SDNN pour 20–59 ans.
- **Voss et al. (2015)** — influence de l'âge et du sexe ; contribution aux tranches 60–74 ans.
- **Dantas et al. (2018), cohorte ELSA-Brasil** — puissance HF et tranche 60–74 ans.
- **Nunan et al. (2010)** — revue systématique des valeurs normales ; puissance HF des 20–34 ans et `meanRR`.

## Construction des seuils

Les tranches publiées ne coïncident pas avec les sept tranches d'âge de l'application (`18-24` à `75+`). Les percentiles sont **interpolés linéairement**, puis **bornés** aux extrémités, sans extrapolation.

Deux conversions sont nécessaires :

- la puissance HF, publiée en `ln(ms²)`, est reconvertie par exponentiation et partagée entre les deux sexes ;
- la fréquence cardiaque moyenne est dérivée de `meanRR` publié (`FC = 60000 / meanRR`).

Le détail métrique par métrique figure dans [Interprétation](/interpretation/#une-table-consolidée-pas-une-source-unique).

## Conditions de validité

- **Posture** : les valeurs de référence sont établies en décubitus.
- **Durée** : fenêtre de cinq minutes.
- **Population** : adultes en bonne condition ; il ne s'agit pas de seuils d'alerte.
- **Bandes** : la puissance HF n'est étalonnée que sur les bornes Task Force 0,15–0,40 Hz.

:::caution
Une mesure assise ou debout reste analysable, mais la comparaison aux jauges n'est pleinement valide qu'en décubitus, sur une fenêtre de cinq minutes.
:::
