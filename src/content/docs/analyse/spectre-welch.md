---
title: Spectre de Welch
description: Lire la densité spectrale de puissance et repérer les pics LF et HF.
sidebar:
  order: 7
---

Le spectre occupe l'onglet **Domaine fréquentiel**. Il représente la densité spectrale de puissance (DSP, en `ms²/Hz`) calculée par la méthode de Welch, avec fenêtrage de Hamming et ré-échantillonnage cubique à 4 Hz.

## Axes et bandes

- **Axe horizontal** : fréquence de 0,00 à 0,50 Hz, graduée tous les 0,10 Hz.
- **Axe vertical** : amplitude de la DSP, ajustée au maximum observé.
- Les aires colorées délimitent quatre bandes :

| Bande | Plage standard |
| --- | --- |
| VLF | 0,00 – 0,04 Hz |
| LF | 0,04 – 0,15 Hz |
| HF | 0,15 – 0,40 Hz |
| VHF | 0,40 – 0,50 Hz |

## Pics dominants

L'application marque automatiquement le maximum de la bande LF (point vert, « LF Peak X.XX Hz ») et celui de la bande HF (point bleu, « HF Peak X.XX Hz »). Les pics suivent les coupures de bandes si vous les modifiez.

## Enregistrements courts

Sous **256 secondes** (moins de 4 minutes), un badge signale une résolution spectrale réduite, avec une infobulle expliquant la difficulté à distinguer LF et VLF.

## Curseur d'inspection

Au survol, une ligne verticale, une pastille sur la courbe et une capsule indiquent la bande, la fréquence et la DSP au point visé.

:::note
Le spectre de la VRC et le spectre respiratoire sont deux panneaux distincts, avec leur propre segmentation. Ne confondez pas leurs mentions de durée.
:::
