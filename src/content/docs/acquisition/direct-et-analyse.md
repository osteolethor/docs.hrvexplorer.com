---
title: Direct et analyse
description: Comprendre le passage du flux temps réel à l'espace d'analyse.
sidebar:
  order: 10
---

L'application fonctionne selon deux modes, et le passage de l'un à l'autre est automatique.

## Mode direct

Actif tant qu'aucune session n'est sélectionnée.

- Le moniteur glissant de 45 secondes et le badge BPM instantané sont affichés.
- Les onglets d'analyse invitent à lancer un enregistrement.
- Le sélecteur de filtre d'artefacts est grisé.
- Les cartes de métriques affichent des tirets d'attente.

## Mode analyse

Actif dès qu'un document est sélectionné dans la barre latérale ou qu'un enregistrement se termine.

- Le chronogramme affiche la série complète, avec son horodatage réel.
- Les cinq cartes de métriques affichent les valeurs calculées.
- Les onglets d'analyse deviennent interactifs : spectre, jauges normatives, rapport.
- Le sélecteur de filtre d'artefacts devient actif et recalcule l'analyse à chaque changement.

## Revenir au direct

En mode analyse, le bouton d'enregistrement laisse place à « Nouvelle acquisition ». Un clic désélectionne le document et réinitialise l'espace vers le moniteur direct, sans déconnecter la ceinture.

:::tip
L'enregistrement d'une session importe et analyse automatiquement le fichier produit : vous n'avez pas à le sélectionner manuellement.
:::
