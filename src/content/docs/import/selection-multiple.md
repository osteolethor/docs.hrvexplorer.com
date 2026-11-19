---
title: Sélection multiple
description: Sélectionner plusieurs documents dans la barre latérale et choisir celui qui reste affiché.
sidebar:
  order: 3
---

La barre latérale se comporte comme une liste de fichiers : plusieurs documents peuvent être sélectionnés en même temps.

## Gestes de sélection

| Action | Effet |
| --- | --- |
| Clic simple | Sélectionne une seule ligne et l'affiche |
| `⇧`-clic | Sélectionne la plage entre l'ancre et la ligne cliquée |
| `⌘`-clic | Ajoute la ligne, ou la retire si elle était déjà sélectionnée |
| `⌘A` | Sélectionne toutes les lignes affichées |

Sous Windows, les équivalents sont `Maj`-clic, `Ctrl`-clic et `Ctrl+A`.

L'**ancre** est la dernière ligne cliquée sans `⇧`. Elle est mémorisée par document : changer le critère de tri ne la perd pas.

## Quel document s'affiche

Quand plusieurs lignes sont sélectionnées, la vue principale montre le **dernier fichier cliqué à la souris** — ni le premier de la sélection, ni le dernier dans l'ordre de tri. C'est ce document actif qui est restauré au lancement suivant.

## Désélectionner

Un `⌘`-clic sur la seule ligne sélectionnée vide la sélection et ramène l'application au mode direct, comme un clic sur une zone vide.

## Menu contextuel

Un clic droit sur une ligne **hors sélection** agit sur cette seule ligne. Sur une ligne **déjà sélectionnée**, il agit sur toute la sélection.

:::note
La sélection multiple n'est pas persistée : seul le document actif l'est. Au redémarrage, une seule ligne est sélectionnée.
:::
