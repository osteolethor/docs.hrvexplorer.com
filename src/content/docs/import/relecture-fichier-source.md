---
title: Relecture du fichier source
description: Comprendre ce qui est relu depuis le disque à la première ouverture après un relancement.
sidebar:
  order: 6
---

Le fichier R-R reste la référence. À la première ouverture d'un document après un relancement, l'application le relit depuis le disque et réapplique ce qu'il contient.

## Ce qui est relu

- la **série d'intervalles** ;
- les **métadonnées d'en-tête** : respiration, profil démographique, facteurs de confusion.

## Ce qui est conservé depuis l'état persisté

- le **niveau de filtre d'artefacts** ;
- les **coupures spectrales** ;
- l'identité du document : nom, origine, dates de tri, chemin d'accès.

Ces réglages ne figurent pas dans l'en-tête du fichier : le fichier ne fait foi que pour ce qu'il porte explicitement. Un en-tête absent ne remplace donc pas une valeur persistée.

## Fichier introuvable ou illisible

Si le fichier a été déplacé, supprimé ou ne contient plus d'intervalle valide, le document est **retiré de la liste** et une alerte « Fichier introuvable » l'indique.

## Portée

La relecture a lieu **une seule fois par document et par lancement**. Un fichier importé ou enregistré pendant la session courante n'est pas relu : son contenu vient déjà du disque.

:::note
La fenêtre d'analyse sélectionnée n'est pas persistée. Si la relecture modifie les intervalles, l'analyse repart de la série complète.
:::
