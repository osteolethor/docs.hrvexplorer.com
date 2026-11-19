---
title: Comparaison indisponible
description: Comprendre une jauge grisée et le badge « Non étalonné ».
sidebar:
  order: 2
---

Une jauge peut rester affichée sans revendiquer de plage de référence. C'est le cas lorsque la comparaison n'est pas fiable.

## Quand cela arrive

- La **puissance HF** est calculée hors des bornes Task Force 0,15–0,40 Hz, par exemple avec un préréglage de bandes non standard.
- La durée de mesure est trop courte pour étalonner la métrique.

## Ce que vous voyez

- La barre reste dessinée, mais **grisée** (opacité réduite).
- Le curseur prend une couleur **neutre**, sans statut.
- Un **badge d'avertissement** apparaît près du titre de la métrique. Au survol, il affiche « Non étalonné » et la raison complète.
- Les libellés numériques — en-deçà, norme attendue, au-delà — sont **masqués** : aucune plage n'est revendiquée.

La jauge n'est donc pas remplacée par un message : la valeur mesurée reste positionnée sur la barre, mais sans étalonnage.

## Dans l'export

Le rapport PDF imprime la barre grisée et le badge « Non étalonné ». La raison n'y figure pas : l'export est non interactif et n'ouvre pas d'infobulle.

:::tip
Pour rétablir l'étalonnage de la puissance HF, revenez à des coupures compatibles Task Force (0,04 / 0,15 / 0,40 Hz) dans l'onglet Domaine fréquentiel.
:::
