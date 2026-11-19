---
title: Acquisition
description: Connecter une ceinture Bluetooth LE, enregistrer les intervalles R-R et suivre la qualité du signal.
sidebar:
  label: Vue d’ensemble
  order: 0
---

L'acquisition directe connecte HRV Explorer à une ceinture cardio Bluetooth LE et enregistre les intervalles R-R en temps réel, avec sauvegarde automatique de la session.

## Parcours d'acquisition

1. [Connecter une ceinture](/acquisition/ceinture-ble/) — appairage, état de connexion, batterie.
2. [Parcourir l'inspecteur](/acquisition/inspecteur-ceintures/) — découverte, signal, scan manuel.
3. [Désigner une ceinture favorite](/acquisition/ceinture-favorite/) — connexion automatique au lancement.
4. [Lire le moniteur temps réel](/acquisition/moniteur-temps-reel/) — fenêtre glissante de 45 secondes et BPM instantané.
5. [Enregistrer une session](/acquisition/enregistrement/) — décompte, sauvegarde, repli de dossier.
6. [Choisir une durée ou enregistrer sans fin](/acquisition/duree-et-mode-continu/).

## Contrôle qualité

- [Qualité du signal](/acquisition/qualite-du-signal/) — détection des artefacts et décrochages en direct.
- [Notifications de fin](/acquisition/notifications/) — confirmation de sauvegarde et ouverture du dossier.

## Respiration

Avec une Polar H10, la ceinture fournit aussi l'accéléromètre et l'ECG brut nécessaires à l'estimation de la [fréquence respiratoire](/acquisition/respiration/).

## Bonnes pratiques

Un signal propre vaut mieux qu'un filtrage agressif. Avant d'enregistrer, vérifiez que la ceinture est correctement humidifiée, que la sangle est serrée sans gêner la respiration, et que le sujet reste immobile pendant toute la fenêtre de mesure.

Si des artefacts apparaissent malgré tout, ils seront traités à l'étape d'analyse — jamais en amont, afin de conserver la trace du signal brut.

:::note
Le mode direct et le mode analyse ne se confondent pas : voir [Direct et analyse](/acquisition/direct-et-analyse/) pour comprendre quand les métriques sont calculées.
:::
