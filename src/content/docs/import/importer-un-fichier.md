---
title: Importer un fichier R-R
description: Charger une série d'intervalles R-R existante par le sélecteur, le glisser-déposer ou le système.
sidebar:
  order: 1
---

Trois chemins mènent au même résultat : un fichier R-R externe devient un document analysable, ajouté à la barre latérale.

## Par le sélecteur de fichier

- Bouton « Importer un fichier R-R… » dans la barre d'outils ou dans la barre latérale ;
- menu **Fichier › Ouvrir…** (`⌘O` sur macOS, `Ctrl+O` sur Windows).

Sur Android, l'import passe par le sélecteur de fichiers du système.

Le sélecteur est filtré sur les fichiers texte (`.txt`).

## Par glisser-déposer

Faites glisser un ou plusieurs fichiers sur n'importe quelle zone de la fenêtre. Une bordure bleue confirme la zone d'accroche ; au relâchement, tous les fichiers valides sont importés et **le dernier** est sélectionné.

## Depuis le système

Un fichier `.txt` associé à l'application peut être ouvert par double-clic, par « Ouvrir avec », ou en le déposant sur l'icône de l'application. Le fichier s'ouvre dans la fenêtre existante, sans lancer une seconde instance.

## Validation du contenu

Les lignes sont lues comme des nombres. Sont ignorées :

- les lignes non numériques (commentaires, en-têtes commençant par `#`) ;
- les valeurs inférieures ou égales à zéro.

Si aucun intervalle valide n'est trouvé, une alerte l'indique et rien n'est ajouté à la liste.

## Métadonnées

La date de création du fichier sur le disque est conservée : elle alimente l'infobulle de la ligne et le tri par date de création. Le document rejoint aussi le menu système des documents récents.

:::note
Le profil démographique et les facteurs de confusion enregistrés dans l'en-tête du fichier sont relus à l'import. Le format est décrit dans [Format d'un fichier R-R](/import/format-rr/).
:::
