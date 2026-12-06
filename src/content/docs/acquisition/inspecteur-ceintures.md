---
title: Inspecteur des ceintures
description: Ouvrir le volet de découverte, relancer un scan et lire le signal.
sidebar:
  order: 2
---

L'inspecteur est un volet latéral dédié à la découverte des ceintures à proximité. Il affiche le signal et la batterie de chaque appareil détecté.

## Ouvrir et fermer le volet

- Bouton dédié dans la barre d'outils.
- Raccourci clavier : `⌥⌘I` sur macOS (équivalent Windows selon le menu).
- Sur Android, le bouton dédié de la barre d'outils ouvre l'inspecteur.
- Cliquer sur l'état de connexion ouvre aussi l'inspecteur lorsqu'aucune ceinture n'est connectée.

## Ouverture automatique

Si une ceinture inconnue est détectée et qu'aucune ceinture favorite n'est à portée, l'inspecteur s'ouvre de lui-même — une seule fois par session de recherche — pour signaler sa présence.

## Contenu de la liste

Pour chaque ceinture détectée :

- l'étoile de ceinture favorite ;
- le nom diffusé ;
- la puissance du signal en dBm ;
- le niveau de batterie lorsqu'il est disponible ;
- le bouton « Se connecter » ou la pastille de déconnexion.

Le bouton de réactualisation relance un scan ; il est désactivé pendant une recherche en cours ou si le Bluetooth est coupé.

## États vides

| Situation | Message |
| --- | --- |
| Bluetooth coupé | Invitation à l'activer |
| Recherche en cours | « Recherche de ceintures… » avec conseil d'humidifier les électrodes |
| Recherche terminée sans appareil | Icône cœur barré et bouton « Réessayer » |

:::note
Le signal affiché est le RSSI, une mesure de puissance radio. Il varie avec la distance et l'environnement, pas avec la qualité physiologique du signal cardiaque. Pour cette dernière, consultez le [qualité du signal](/acquisition/qualite-du-signal/).
:::
