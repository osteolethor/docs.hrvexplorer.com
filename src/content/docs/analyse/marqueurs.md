---
title: Marqueurs
description: Annoter un instant du chronogramme et retrouver les marqueurs dans le rapport.
sidebar:
  order: 3
---

Un marqueur est un repère temporel annoté, posé sur le chronogramme. Il documente un événement — lever, changement de position, incident — sans influencer les calculs.

## Poser un marqueur

Le bouton « Ajouter un marqueur » est actif en suivi direct avec ceinture connectée et pendant un enregistrement.

- **Pendant l'acquisition** : un clic dans la zone de tracé pose immédiatement un marqueur **sans libellé** à l'instant visé. Le libellé s'ajoute ensuite par double-clic.
- **Après une séance** : le bouton arme un mode placement ; un clic sur le chronogramme ouvre l'éditeur de création. Le marqueur n'existe qu'après validation par « Ajouter » ; « Annuler » n'en crée aucun.

Un geste à moins de 20 px d'un marqueur existant est ignoré, pour éviter les doublons.

## Lire et modifier

Le drapeau affiche le libellé libre, abrégé à 20 caractères, ou l'horodatage `mm:ss` tant qu'aucun texte n'est saisi.

- **Double-clic** sur un marqueur : édition du libellé. Les boutons sont « Modifier » / « Annuler ».
- **Double-clic ailleurs** : réinitialise la fenêtre d'analyse, comme avant.

## Déplacer

Sur le chronogramme de session, un appui long (environ 0,4 s) puis un glissement horizontal déplace le marqueur. Le drapeau grossit, la règle s'épaissit et l'horodatage suit le geste. La position n'est enregistrée qu'au relâchement.

Pendant l'acquisition, un marqueur ne se déplace pas : seule la pose au clic est disponible.

## Supprimer

Clic droit sur un marqueur : « Modifier le marqueur » ou « Supprimer le marqueur ». La suppression demande une confirmation et n'est proposée que par ce menu.

## Persistance

Les marqueurs sont conservés avec le document : dans l'en-tête du fichier R-R pour les enregistrements, et dans l'état de l'espace de travail. Ils restent attachés au bon battement même si la fenêtre d'analyse ou le filtre change.

## Rapport PDF

La feuille d'export propose « Inclure les marqueurs dans le rapport », activée par défaut et désactivée s'il n'y a aucun marqueur. Le PDF trace alors les règles pointillées, les étiquettes et un point de légende « Marqueurs ».
