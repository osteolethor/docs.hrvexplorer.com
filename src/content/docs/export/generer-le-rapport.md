---
title: Générer le rapport
description: Composer, prévisualiser et enregistrer le rapport en PDF.
sidebar:
  order: 1
---

Le rapport est une page A4 unique, générée depuis la session analysée. Le bouton « Exporter le rapport… » de la barre d'outils — ou `⇧⌘E` sur macOS, `Ctrl+Maj+E` sur Windows — n'est actif que lorsqu'un rapport est disponible. Sur Android, le bouton de la barre d'outils reste le point d'entrée.

## Aperçu WYSIWYG

L'export ouvre une feuille modale qui montre la page A4 exacte, mise à l'échelle pour tenir dans la fenêtre. Trois champs se modifient directement dans l'aperçu :

1. **Désignation** — nom ou identifiant libre ;
2. **Date de la mesure** — sélecteur de date ;
3. **Commentaire** — texte multiligne, facultatif.

Chaque modification met l'aperçu à jour.

## Enregistrer

« Enregistrer sous PDF… » ouvre le dialogue de sauvegarde du système. Le nom proposé suit le modèle :

- `Rapport-HRV-{nom}-{AAAA-MM-JJ}.pdf` si un nom est renseigné ;
- `Rapport-HRV-{AAAA-MM-JJ}.pdf` sinon.

## Métadonnées transitoires

Le nom, la date et le commentaire ne sont **jamais persistés**. Ils servent à composer le document et ne figurent que dans le PDF produit.

:::note
Le PDF est vectoriel : texte et courbes restent nets à l'impression, sans pixellisation.
:::
