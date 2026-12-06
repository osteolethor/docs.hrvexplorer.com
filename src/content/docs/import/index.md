---
title: Import & fichiers
description: Importer des intervalles R-R existants, organiser la liste des documents et retrouver les fichiers sources.
sidebar:
  label: Vue d’ensemble
  order: 0
---

Vous disposez déjà de séries R-R issues d'un autre logiciel, d'une montre ou d'un appareil de laboratoire ? HRV Explorer les importe, les analyse et les conserve dans une liste de documents, au même titre que ses propres enregistrements.

## Importer

Le format d'entrée est un fichier texte contenant **un intervalle R-R en millisecondes par ligne** ; les lignes d'en-tête commençant par `#` sont acceptées et relues.

- [Importer un fichier](/import/importer-un-fichier/) — sélecteur, glisser-déposer, ouverture depuis le système.
- [Format d'un fichier R-R](/import/format-rr/) — structure des données et des en-têtes.

## Organiser

- [Fichiers récents](/import/fichiers-recents/) — tri, infobulles, persistance de la liste.
- [Sélection multiple](/import/selection-multiple/) — plages, sélection additive, document actif.
- [Supprimer une référence](/import/supprimer-reference/) — retrait de la liste ou corbeille.
- [Afficher dans le Finder](/import/afficher-dans-le-finder/) — retrouver le fichier sur le disque.

## Fiabilité de la source

- [Relecture du fichier source](/import/relecture-fichier-source/) — ce qui est relu au lancement et ce qui est conservé.

## Ce qui reste sur votre appareil

Les fichiers importés ne sont ni copiés vers un service distant, ni indexés. Ils sont lus localement, et le résultat d'analyse reste attaché à votre appareil.

:::note
Un import ne modifie jamais le fichier d'origine : les corrections d'artefacts, les coupures spectrales et les réglages d'analyse vivent dans l'application, pas dans le fichier texte.
:::
