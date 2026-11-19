---
title: Coupures spectrales
description: Ajuster les frontières des bandes VLF, LF, HF et VHF.
sidebar:
  order: 8
---

Trois coupures verticales séparent les bandes du spectre : VLF/LF, LF/HF et HF/VHF. Elles se règlent à la souris ou au centième de hertz.

## Déplacer une coupure

Approchez le curseur d'une ligne de coupure : il devient un curseur horizontal, la ligne s'épaissit et un badge affiche sa fréquence. Le glissement ajuste la frontière en respectant les bornes physiques et un écart minimal de 0,02 Hz entre coupures.

## Préréglages

| Préréglage | VLF/LF | LF/HF | HF/VHF |
| --- | --- | --- | --- |
| Standard (Task Force 1996) | 0,04 Hz | 0,15 Hz | 0,40 Hz |
| Respiration résonante / lente | 0,04 Hz | 0,11 Hz | 0,40 Hz |
| Pédiatrique / respiration rapide | 0,04 Hz | 0,20 Hz | 0,45 Hz |
| Personnalisé | libre | libre | libre |

Le bouton « Réinitialiser » restaure les valeurs Task Force ; il est désactivé si elles sont déjà actives. Trois pas-à-pas numériques permettent un réglage précis à 0,01 Hz.

## Cartes de puissance

Quatre cartes — VLF, LF, HF, VHF — affichent la pastille de couleur, la plage en hertz, la puissance absolue en `ms²` et une description physiologique synthétique. La **puissance totale** est rappelée en gras sous les cartes.

Chaque modification de coupure recalcule immédiatement les puissances de bande.

:::note
Avec un préréglage non standard, la puissance HF sort des bornes Task Force 0,15–0,40 Hz : la jauge normative correspondante s'affiche alors « Non étalonné ».
:::
