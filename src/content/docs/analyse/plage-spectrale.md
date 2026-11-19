---
title: Plage spectrale
description: Mesurer la puissance intégrée d'une bande de fréquences arbitraire.
sidebar:
  order: 9
---

En plus des quatre bandes standard, le spectre permet de sélectionner une **plage de fréquences libre** et d'en lire la puissance intégrée.

## Dessiner une plage

1. Faites glisser le curseur sur le spectre, à distance des coupures de bandes.
2. Pendant le geste, une capsule affiche la plage et la puissance calculée en direct, par exemple `0,08 – 0,14 Hz • 412 ms²`.
3. Au relâchement, la plage est appliquée : bande teintée et deux bords verticaux.

Une plage de moins de 0,005 Hz est ignorée ; elle ne détruit pas une sélection existante.

## Réajuster ou effacer

- Approchez un bord : le curseur devient un curseur de redimensionnement, le bord opposé reste fixe.
- Double-clic dans le graphique, ou bouton **Reset** : la sélection disparaît.

## Ligne de statut

Quand une plage est active, elle remplace le titre du panneau et affiche :

- la plage en hertz (`0,08 – 0,14 Hz`) ;
- la puissance intégrée en `ms²` ;
- le pourcentage de la puissance totale.

Le pourcentage est rapporté à la puissance de la bande 0,00–0,40 Hz. Une sélection qui déborde sur le VHF peut donc dépasser 100 % : la valeur reste la lecture directe, sans bornage silencieux.

## Persistance

La plage est conservée lors d'un changement de filtre, de fenêtre temporelle, de profil ou de coupures ; la puissance affichée est recalculée sur le nouveau rapport.

:::tip
Pour vérifier la cohérence de l'outil, sélectionnez exactement une bande standard : la puissance intégrée doit égaler la puissance de bande affichée à côté.
:::
