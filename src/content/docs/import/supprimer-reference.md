---
title: Supprimer une référence
description: Retirer un document de la liste ou déplacer son fichier vers la corbeille.
sidebar:
  order: 4
---

Deux actions distinctes, chacune précédée d'un avertissement. Elles portent sur toute la sélection courante.

## `⌫` — retirer de la liste

La ou les références disparaissent de la barre latérale. **Le fichier reste intact sur le disque** et peut être réimporté plus tard.

Le message d'avertissement nomme le fichier pour une sélection unique et indique seulement le nombre au-delà.

## `⌥⌫` — placer dans la corbeille

Le ou les fichiers sont déplacés vers la corbeille du système, puis leurs références sont retirées. L'opération est réversible depuis le Finder (macOS) ou la Corbeille (Windows, `Maj+Suppr`).

## Cas particuliers

- **Démonstrations** : `⌫` les retire de la liste ; `⌥⌫` ne fait que retirer la référence, le fichier fourni avec l'application n'étant jamais déplacé. L'alerte le précise.
- **Fichier déjà absent ou sans copie sur le disque** : la référence est retirée, l'alerte le signale.
- **Échec du déplacement vers la corbeille** : la ligne reste dans la liste, les autres fichiers de la sélection sont traités, et une alerte liste les échecs.
- **Démonstrations retirées** : elles ne réapparaissent pas au lancement suivant. Une transition licence complète → mode gratuit les réinsère.

## Autres points d'entrée

La croix au survol et le menu contextuel (« Retirer de la liste… », « Placer dans la corbeille… ») passent par le même avertissement.

:::caution
La suppression au clavier n'est active que lorsque la liste a le focus. Un `⌫` dans un champ texte efface du texte, sans toucher aux documents.
:::
