---
title: Notifications de fin
description: Être averti de la sauvegarde d'un enregistrement et ouvrir le dossier produit.
sidebar:
  order: 7
---

Une notification système confirme la fin d'un enregistrement, même lorsque l'application est au premier plan.

## Notification de succès

- Titre : « Enregistrement R-R sauvegardé ».
- Corps : le nom du fichier généré, par exemple `RR_2026-10-10_15-30-00.txt`.
- Son : le son système par défaut.
- Affichage : bannière immédiate.

## Action au clic

Cliquer sur la notification ouvre le **dossier de destination** dans le Finder (macOS), l'Explorateur de fichiers (Windows) ou le gestionnaire de fichiers (Android). Le fichier texte lui-même n'est pas ouvert : c'est le dossier qui est révélé.

## Notifications d'échec

Deux cas déclenchent une alerte :

- « Échec de l'enregistrement » ;
- « Dossier d'enregistrement inaccessible », avec mention du repli vers « Téléchargements ».

Si les notifications système ne peuvent pas être enregistrées par le système d'exploitation, les alertes de l'application prennent le relais.

:::note
Si les notifications système sont désactivées pour l'application dans les réglages de l'appareil, les bannières n'apparaissent pas. Les alertes internes de l'application restent visibles.
:::
